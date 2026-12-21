var DecisionEngine = Class.create();
DecisionEngine.prototype = {
    evaluate: function(input, time) {
        if (!gs.hasRole('x_snc_lp_bench.requester')) throw Error('denied');
const policy='bench-v1';
const fields={"method":["Method",["Build Agent","Now SDK","Autonomous Engineer"]],"spec":["Spec",["A","B"]],"passed":["Tests passed",32],"defects":["Defects",100],"minutes":["Minutes",1440],"cost":["Cost units",100000]};
function evaluate(input){
 if(!input || !Array.isArray(input.rows)||Object.keys(input).length!==1) throw Error('batch');
 const rows=input.rows, keys=Object.keys(fields);
 if(!rows.length||rows.length>fields[keys[0]][1].length)throw Error('size');
 const ids=[];
 rows.forEach(r=>{
   if(!r||typeof r!=='object'||Object.keys(r).length!==keys.length)throw Error('row');
   keys.forEach(k=>{
     const limit=fields[k][1],v=r[k];
     if(Array.isArray(limit)?limit.indexOf(v)<0:!(typeof v==='number'&&v>=0&&v<=limit&&Math.floor(v)===v))throw Error('field');
   });
   if(ids.indexOf(r[keys[0]])!==-1)throw Error('duplicate');
   ids.push(r[keys[0]]);
 });
 const checks=[{id:'methods',passed:rows.length===3},
{id:'spec',passed:rows.every(r=>r.spec===rows[0].spec)},
{id:'suite',passed:rows.every(r=>r.passed===32)},
{id:'defects',passed:rows.every(r=>r.defects===0)},
{id:'metrics',passed:rows.every(r=>r.minutes>0&&r.cost>0)}];
 const score=new PartnerScorecard().score(checks);
 const eligible=score.passed===score.total;
 return {decision:eligible?'COMPARABLE':'INCOMPLETE',eligible,evidence:{checks,score}};
}
        var result = evaluate(input, time);
        result.policy = policy;
        result.source = 'simulation';
        return result;
    },

    // Only a steward-configured projection is queried, never a caller-provided table.
    fabric: function(key) {
        var table = gs.getProperty('x_snc_lp_bench.fabric_table', '');
        if (!/^[a-z][a-z0-9_]{1,79}$/.test(table)) throw Error('unmapped');
        var row = new GlideRecordSecure(table);
        if (!row.isValid()) throw Error('unmapped');
        ['subject_id','evidence_key','payload_json','observed_at'].forEach(function(field){
            if (!row.isValidField(field)) throw Error('unmapped');
        });
        row.addQuery('subject_id',gs.getUserID());
        row.addQuery('evidence_key',key);
        row.setLimit(2);
        row.query();
        if (!row.next() || row.getValue('subject_id') !== gs.getUserID() ||
            row.getValue('evidence_key') !== key) throw Error('missing');
        var payload = row.getValue('payload_json');
        var stamp = row.getValue('observed_at');
        if (!stamp || !payload || payload.length > 15000 || row.next()) throw Error('ambiguous');
        var observed = new GlideDateTime(stamp);
        var age = new GlideDateTime().getNumericValue() - observed.getNumericValue();
        if (!observed.isValid() || !(age >= 0 && age <= 86400000)) throw Error('stale');
        return {input:JSON.parse(payload), observed:stamp};
    },

    read: function(id) {
        var run = new GlideRecord('x_snc_lp_bench_run');
        if (!/^[a-f0-9]{32}$/.test(id) || !run.get(id)) throw Error('missing');
        var own = run.getValue('owner_id') === gs.getUserID();
        if (!(own && gs.hasRole('x_snc_lp_bench.requester')) && !gs.hasRole('x_snc_lp_bench.reviewer')) throw Error('missing');
        var review = new GlideRecord('x_snc_lp_bench_review');
        var verdict = review.get('run_id',id) ? review.getValue('verdict') : 'pending';
        return {id:id, own:own, result:JSON.parse(run.getValue('result_json')),verdict:verdict};
    },

    execute: function(body) {
        var uid = gs.getUserID();
        if (body.action === 'read') return this.read(body.id);
        if (body.action === 'review') {
            if (!gs.hasRole('x_snc_lp_bench.reviewer')) throw Error('denied');
            var stored = this.read(body.id);
            if (stored.own || stored.verdict !== 'pending') throw Error('blocked');
            if (body.verdict !== 'reject' && !(body.verdict === 'accept' &&
                stored.result.eligible && stored.result.source === 'fabric' &&
                stored.result.policy === 'bench-v1' &&
                Date.now() < stored.result.expires)) throw Error('blocked');
            var review = new GlideRecord('x_snc_lp_bench_review');
            review.initialize();
            review.setValue('run_id',body.id);
            review.setValue('reviewer_id',uid);
            review.setValue('verdict',body.verdict);
            if (!review.insert()) throw Error('conflict');
            return this.read(body.id);
        }
        if (body.action !== 'submit' || !gs.hasRole('x_snc_lp_bench.requester')) throw Error('denied');
        if (typeof body.key !== 'string' || !/^[a-zA-Z0-9_-]{1,60}$/.test(body.key)) throw Error('invalid');
        var run = new GlideRecord('x_snc_lp_bench_run');
        var key = uid + ':' + body.key;
        if(Object.keys(body).sort().join(',') !== (body.source==='fabric'?'action,key,source':'action,input,key,source'))throw Error('invalid');
        var raw = JSON.stringify(body);
        if (raw.length > 15500) throw Error('invalid');
        if (run.get('key_id',key)) {
            if (JSON.parse(run.getValue('snapshot')).request !== raw) throw Error('conflict');
            return this.read(run.getUniqueValue());
        }
        var fromFabric = body.source === 'fabric';
        if (fromFabric && true) throw Error('unmapped');
        if (!fromFabric && body.source !== 'simulation') throw Error('invalid');
        var data = fromFabric ? this.fabric(body.key) : {input:body.input};
        var now = Date.now();
        var output = this.evaluate(data.input,now);
        // Fixture lookups cannot authorize a real promotion.
        if (fromFabric) output.eligible = false;
        output.expires = now + 900000;
        if (fromFabric) {
            output.source = 'fabric';
            output.observed = data.observed;
            output.expires = Math.min(output.expires,Number(new GlideDateTime(data.observed).getNumericValue())+86400000);
        }
        var snapshot = JSON.stringify({request:raw, projection:fromFabric ? data : null});
        if (snapshot.length > 16000 || JSON.stringify(output).length > 8000) throw Error('invalid');
        run.initialize();
        run.setValue('owner_id',uid);
        run.setValue('key_id',key);
        run.setValue('snapshot',snapshot);
        run.setValue('result_json',JSON.stringify(output));
        var id = run.insert();
        if (!id) throw Error('conflict');
        return this.read(String(id));
    },
    type:'DecisionEngine'
};
