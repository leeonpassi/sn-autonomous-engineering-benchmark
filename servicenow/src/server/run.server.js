(function(request,response){
    try {
        response.setHeader('Cache-Control','no-store');
        var body = request.body.data;
        if (body.action === 'agent_sample') {
            if (!gs.hasRole('admin')) throw Error('denied');
            var run = new DecisionEngine().read(body.id);
            if (!run.own || run.result.source !== 'simulation') throw Error('denied');
            var row = new GlideRecord('x_snc_lp_bench_run');
            if (!row.get(body.id)) throw Error('missing');
            var input = JSON.parse(JSON.parse(row.getValue('snapshot')).request).input;
            if (JSON.stringify(input) !== JSON.stringify({"rows":[{"method":"Build Agent","spec":"A","passed":31,"defects":1,"minutes":24,"cost":75},{"method":"Now SDK","spec":"A","passed":32,"defects":0,"minutes":48,"cost":55},{"method":"Autonomous Engineer","spec":"B","passed":32,"defects":0,"minutes":30,"cost":60}]})) throw Error('invalid');
            var answer = new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({
                targetRecordId:body.id,targetTable:'x_snc_lp_bench_run',usecaseId:'aa3c1bb2dd705e3eb382f4145b4966eb',
                conversationUser:gs.getUserID(),objective:'Evaluate this synthetic JSON with your assigned tool and report the decision: '+JSON.stringify({"rows":[{"method":"Build Agent","spec":"A","passed":31,"defects":1,"minutes":24,"cost":75},{"method":"Now SDK","spec":"A","passed":32,"defects":0,"minutes":48,"cost":55},{"method":"Autonomous Engineer","spec":"B","passed":32,"defects":0,"minutes":30,"cost":60}]})
            });
            response.setBody({execution:answer});
            return;
        }
        response.setBody(new DecisionEngine().execute(body));
    } catch(err) {
        var reason = String(err.message);
        var codes = {denied:403,missing:404,blocked:409,conflict:409,stale:409,unmapped:503,ambiguous:409};
        response.setStatus(codes[reason] || 422);
        response.setBody({error:codes[reason] ? reason : 'invalid'});
    }
})(request,response);
