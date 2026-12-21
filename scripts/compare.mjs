// Repeatable behavioral benchmark of the Studio and SDK scoring implementations.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {evaluate} from '../policy.mjs';
import assert from 'node:assert/strict';
const ctx={Class:{create:()=>function(){}}};
runInNewContext(readFileSync('servicenow/src/server/scorecard.server.js','utf8'),ctx);
const card=new ctx.PartnerScorecard();
const good=JSON.parse(readFileSync('passing.json'));
const rows=[];
for(let mask=0;mask<32;mask++){
 const trial=structuredClone(good);
 if(mask&1)trial.rows.pop();
 if(mask&2)trial.rows[0].spec='B';
 if(mask&4)trial.rows[0].passed=31;
 if(mask&8)trial.rows[0].defects=1;
 if(mask&16)trial.rows[0].minutes=0;
 const {evidence,eligible}=evaluate(trial);
 const expected=Array.from({length:5},(_,i)=>['methods','spec','suite','defects','metrics'][i]).filter((_,i)=>mask&(1<<i));
 const observed=JSON.parse(JSON.stringify(card.score(evidence.checks)));
 assert.deepEqual(observed,evidence.score);
 assert.deepEqual(observed.failedIds,expected);
 assert.equal(eligible,mask===0);
 rows.push({mask,expected,observed});
}
console.log(JSON.stringify({comparison:'Studio scorecard vs JS policy, local runtime',trials:rows.length,rows},null,2));
