(function(request,response){
    response.setHeader('Cache-Control','no-store');
    function fail(code,message){response.setStatus(code);response.setBody({message:message})}
    if(!gs.hasRole('x_snc_wf_bench.operator'))return fail(403,'Operator access required.');
    var data=request.body.data || {}, owner=gs.getUserName();
    function requireValue(condition,message){if(!condition)throw {validation:message}}
    function source(table,field,value){
        var gr=new GlideRecordSecure(table);
        requireValue(gr.isValid() && gr.isValidField(field),'Required source unavailable.');
        gr.addQuery(field,value);gr.setLimit(2);gr.query();
        requireValue(gr.next(),'No readable matching record.');
        return gr;
    }
    function published(kb){
        kb.addQuery('workflow_state','published');kb.addQuery('active',true);
        var date=kb.addNullQuery('valid_to');date.addOrCondition('valid_to','>=',new GlideDateTime().getDate().getValue());
    }
    function decision(reference,outcome,facts,next){
        return {reference:String(reference).slice(0,120),outcome:outcome,facts:facts,next:next};
    }
    function evaluate(v){
        function list(raw){
            var rows;
            try{rows=JSON.parse(raw)}catch(ignore){requireValue(false,'Supply a valid JSON array.')}
            requireValue(Array.isArray(rows)&&rows.length>0&&rows.length<=100&&rows.every(function(x){return x&&typeof x==='object'&&!Array.isArray(x)}),'Provide 1–100 object rows.');
            return rows;
        }
        function identifier(x){return typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,79}$/.test(x)}
        function metric(x){return typeof x==='number'&&isFinite(x)&&x>=0&&x<86400000}
        var runs=list(v[1]),groups={},first=runs[0];
        requireValue(identifier(v[0]),'Enter a task identifier.');
        runs.forEach(function(r){
            requireValue(r.task===v[0]&&identifier(r.method)&&identifier(r.runner)&&identifier(r.runtime)&&identifier(r.phase)&&identifier(r.trial)&&metric(r.ms)&&r.ms>0&&typeof r.ok==='boolean','Check the measurement schema.');
            requireValue(r.runner===first.runner&&r.runtime===first.runtime&&r.phase===first.phase,'Use a single runner, runtime and phase.');
            var group=groups['m:'+r.method]||(groups['m:'+r.method]=[]);
            requireValue(!group.some(function(x){return x.trial===r.trial}),'Duplicate method and trial.');
            group.push(r);
        });
        var names=Object.keys(groups);
        requireValue(names.length>=2,'Supply at least two methods.');
        function trials(g){return g.map(function(x){return x.trial}).sort().join(',')}
        var facts=names.map(function(n){
            var g=groups[n];
            requireValue(trials(g)===trials(groups[names[0]]),'Methods need the same trial IDs.');
            var ordered=g.map(function(x){return x.ms}).sort(function(a,b){return a-b});
            var mid=Math.floor(g.length/2);
            var median=(ordered[mid]+ordered[g.length-1-mid])/2;
            return n.slice(2)+' · median '+median+' ms · '+g.filter(function(x){return x.ok}).length+'/'+g.length+' passed';
        });
        return decision(v[0],runs.every(function(r){return r.ok})?'Matched results':'Failed trials',[first.runner+' / '+first.runtime+' / '+first.phase].concat(facts),'Review workload equivalence and failed trials before selecting a method.');

    }
    function read(gr){
        return {id:gr.getUniqueValue(),created:gr.getDisplayValue('sys_created_on'),state:gr.getValue('disposition'),
            reason:gr.getValue('rationale')||'',result:JSON.parse(gr.getValue('evidence'))};
    }
    try {
        var record=new GlideRecord('x_snc_wf_bench_case');
        if(data.action==='history'){
            record.addQuery('sys_created_by',owner);record.orderByDesc('sys_created_on');record.setLimit(20);record.query();
            var recent=[];while(record.next())recent.push(read(record));
            return response.setBody({items:recent});
        }
        if(data.action==='start'){
            requireValue(Array.isArray(data.fields)&&data.fields.length===2,'Complete the form.');
            var values=data.fields.map(function(x){
                requireValue(typeof x==='string'&&x.trim().length>0&&x.length<=12000,'Each input must contain 1 to 12000 characters.');
                return x.trim();
            });
            var result=evaluate(values),json=JSON.stringify(result);
            requireValue(json.length<15000,'Narrow the selection.');
            record.initialize();record.setValue('subject',result.reference);record.setValue('evidence',json);
            record.setValue('disposition','Pending');
            var id=record.insert();
            if(!id||!record.get(id))return fail(500,'Unable to save assessment.');
        }else if(data.action==='read'||data.action==='review'){
            if(!/^[a-f0-9]{32}$/.test(data.id)||!record.get(data.id)||record.getValue('sys_created_by')!==owner)return fail(404,'Record unavailable.');
            if(data.action==='review'){
                if(record.getValue('disposition')!=='Pending')return fail(409,'Already reviewed.');
                requireValue(['Acknowledged','Escalated'].indexOf(data.state)!==-1,'Choose a disposition.');
                requireValue(typeof data.reason==='string'&&data.reason.trim().length>2&&data.reason.length<=1000,'Add a review note.');
                var update=new GlideRecord('x_snc_wf_bench_case');
                update.addQuery('sys_id',data.id);update.addQuery('sys_created_by',owner);update.addQuery('disposition','Pending');
                update.setValue('disposition',data.state);update.setValue('rationale',data.reason.trim());update.updateMultiple();
                if(!record.get(data.id)||record.getValue('disposition')!==data.state||record.getValue('rationale')!==data.reason.trim())return fail(409,'Reload the decision.');
            }
        }else return fail(400,'Unknown operation.');
        response.setBody(read(record));
    } catch(e){if(e.validation)return fail(422,e.validation);return fail(500,'Check source access and application configuration.')}
})(request,response);
