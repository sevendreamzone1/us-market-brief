import {spawnSync} from 'node:child_process';
const credentials=spawnSync('git',['credential','fill'],{input:'protocol=https\nhost=github.com\n\n',encoding:'utf8',env:{...process.env,GCM_INTERACTIVE:'never',GIT_TERMINAL_PROMPT:'0'},windowsHide:true});
if(credentials.status!==0){console.error('GitHub authentication is unavailable in the local credential manager.');process.exit(1);}
const fields=Object.fromEntries(credentials.stdout.trim().split(/\r?\n/).map(line=>{const i=line.indexOf('=');return [line.slice(0,i),line.slice(i+1)];}));
if(!fields.password){console.error('No GitHub credential available.');process.exit(1);}
const mode=process.argv[2]||'check';
const repo='sevendreamzone1/us-market-brief';
async function api(path,method='GET',body){const r=await fetch('https://api.github.com'+path,{method,headers:{Authorization:'Bearer '+fields.password,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});let j={};try{j=await r.json();}catch{}return {status:r.status,data:j};}
try{
 if(mode==='check'){const r=await api('/user');console.log(JSON.stringify({status:r.status,login:r.data.login,message:r.data.message}));const p=await api('/repos/'+repo);console.log(JSON.stringify({repository:repo,status:p.status,exists:p.status===200}));}
 else if(mode==='create'){let r=await api('/repos/'+repo);if(r.status===404)r=await api('/user/repos','POST',{name:'us-market-brief',description:'U.S. news and TQQQ, TECL, HIMS, ORCL dashboard with automatically refreshed data.',private:false,auto_init:false,homepage:'https://sevendreamzone1.github.io/us-market-brief/'});if(![200,201].includes(r.status))throw Error('Repository creation returned '+r.status+': '+r.data.message);if(r.data.owner?.login!=='sevendreamzone1')throw Error('Unexpected repository owner');console.log(JSON.stringify({status:r.status,url:r.data.html_url,empty:r.data.size===0,private:r.data.private}));}
 else if(mode==='pages'){let r=await api('/repos/'+repo+'/pages');if(r.status===404)r=await api('/repos/'+repo+'/pages','POST',{build_type:'workflow'});else if(r.status===200&&r.data.build_type!=='workflow')r=await api('/repos/'+repo+'/pages','PUT',{build_type:'workflow'});if(![200,201,204].includes(r.status))throw Error('Pages setup returned '+r.status+': '+r.data.message);console.log(JSON.stringify({status:r.status,url:r.data.html_url,build_type:r.data.build_type}));}
 else if(mode==='runs'){const r=await api('/repos/'+repo+'/actions/runs?per_page=3');console.log(JSON.stringify({status:r.status,runs:r.data.workflow_runs?.map(x=>({id:x.id,name:x.name,status:x.status,conclusion:x.conclusion,url:x.html_url,sha:x.head_sha}))}));}
 else if(mode==='dispatch'){const r=await api('/repos/'+repo+'/actions/workflows/pages.yml/dispatches','POST',{ref:'main'});console.log(JSON.stringify({status:r.status,message:r.data.message}));}
 else if(mode==='pages-status'){const r=await api('/repos/'+repo+'/pages');console.log(JSON.stringify({status:r.status,url:r.data.html_url,build_type:r.data.build_type,siteStatus:r.data.status,message:r.data.message}));}
 else throw Error('Unknown operation');
}catch(e){console.error(String(e.message).replaceAll(fields.password,'[redacted]'));process.exit(1);}
