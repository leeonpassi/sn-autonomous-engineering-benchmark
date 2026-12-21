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
 const score=summarize(checks);
 const eligible=score.passed===score.total;
 return {decision:eligible?'COMPARABLE':'INCOMPLETE',eligible,evidence:{checks,score}};
}

function summarize(checks){
 const failedIds=checks.filter(r=>!r.passed).map(r=>r.id);
 const total=checks.length,passed=total-failedIds.length;
 return {total,passed,failedIds,percent:Math.round(passed/total*100)};
}
export {policy,fields,evaluate};
