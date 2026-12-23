(function(request,response){
 response.setHeader('Cache-Control','no-store');
 function fail(code,message){response.setStatus(code);response.setBody({message:message})}
 if(!gs.hasRole('x_snc_ai_bench.operator'))return fail(403,'Operator role required');
 var data=request.body.data||{},owner=gs.getUserName(),row=new GlideRecord('x_snc_ai_bench_case');
 function sources(){
 function display(r,f){return r.isValidField(f)?String(r.getDisplayValue(f)||'—').slice(0,150):'—'}
 function safe(r,f){return String(r.getValue(f)||'').replace(/<[^>]+>/g,' ').replace(/https?:\S+|\S+@\S+|\d{7,}/gi,'[removed]').replace(/\s+/g,' ').slice(0,160)}
 function ref(table,id){var g=new GlideRecordSecure(table);return id&&g.get(id)?g:null}
 var rows=[],g=new GlideRecordSecure('sn_aia_execution_plan');
 g.addQuery('state','completed');g.addNotNullQuery('usecase');g.orderByDesc('end_time');
 g.orderByDesc('sys_updated_on');g.setLimit(12);g.query();
 while(g.next()){
   var x={id:g.getUniqueValue(),label:display(g,'number'),when:display(g,'sys_updated_on'),status:display(g,'state'),facts:[]};
   function add(name,val){x.facts.push({name:name,value:String(val||'—')})}
   x.label='Run '+x.id.slice(-6);x.title=display(g,'usecase');x.status=display(g,'status');
 add('Execution time (ms)',display(g,'execution_time_ms'));add('Mode',display(g,'execution_mode'));add('Model evidence',g.getValue('gen_ai_usage_log')?'Recorded':'Missing');
 var peer=new GlideRecordSecure('sn_aia_execution_plan');peer.addQuery('usecase',g.getValue('usecase'));peer.addQuery('state','completed');peer.addQuery('end_time','<=',g.getValue('end_time'));peer.orderByDesc('end_time');peer.setLimit(10);peer.query();
 var count=0;while(peer.next()){count++;add('Run '+count,display(peer,'status')+' · '+display(peer,'execution_time_ms')+' ms');}
   rows.push(x);
 }
 return rows;

 }
 if(data.action==='list')return response.setBody({items:sources()});
 if(data.action==='start'){
   var source=sources().filter(function(x){return x.id===data.id})[0];
   if(!source)return fail(404,'Refresh the worklist.');
   delete source.id;
   row.initialize();row.setValue('subject',source.label);row.setValue('evidence',JSON.stringify(source));row.setValue('disposition','Requested');
   var id=row.insert();
   if(!id)return fail(500,'Unable to create review');
   var result=new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({targetRecordId:id,targetTable:'x_snc_ai_bench_case',usecaseId:'7001fdb9e8665e6aa084813182142d34',conversationUser:gs.getUserID(),objective:'Inspect and brief the operator about review identifier '+id+'.'});
   if(!result||result.status==='error')return fail(503,'Agent could not start.');
   return response.setBody({id:id,status:result.status});
 }
 if(!/^[a-f0-9]{32}$/.test(data.id)||!row.get(data.id)||row.getValue('sys_created_by')!==owner)return fail(404,'Review unavailable');
 if(data.action==='accept'){
   if(row.getValue('disposition')!=='Ready')return fail(409,'Briefing unavailable');
   row.setValue('disposition','Accepted');row.update();
 }
 response.setBody({state:row.getValue('disposition'),briefing:row.getValue('rationale')||''});
})(request,response);
