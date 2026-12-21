import {spawnSync} from 'node:child_process';
const runs=[];
for(let i=0;i<3;i++){
 const proc=spawnSync(process.execPath,['scripts/measure.mjs'],{encoding:'utf8',maxBuffer:16*1024*1024});
 if(proc.error) throw proc.error;
 const result=JSON.parse(proc.stdout.trim().split('\n').at(-1));
 runs.push({...result,trial:i+1});
 if(!result.passed) process.exitCode=1;
}
console.log(JSON.stringify({runs},null,2));
