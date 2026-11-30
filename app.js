import { url, anonKey } from './config.js';
let client=null; if(url&&anonKey){try{const {createClient}=await import('https://esm.sh/@supabase/supabase-js@2');client=createClient(url,anonKey)}catch(e){console.error('Cloud setup failed',e)}}
const $=id=>document.getElementById(id);
const key="supabase-sales-tracker";
const fields=[["name","Opportunity","text"],["account","Account","text"],["acv","Annual contract value ($)","number",0],["stage","Stage",["Discovery","Evaluation","Negotiation","Closed won","Closed lost"]],["probability","Win probability (%)","number",0,100]];
let user=null,rows=[],busy=false;
function local(){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return []}}
function message(s){$('status').textContent=s}
function render(){const target=$('entries');target.replaceChildren();for(const row of rows){const el=document.createElement('article');for(const [k,label] of fields){const p=document.createElement('div');p.textContent=label+': '+(row.data[k]??'');el.append(p)}const b=document.createElement('button');b.textContent='Delete';b.onclick=()=>remove(row.id);el.append(b);target.append(el)}$('summary').textContent=summary(rows)}
function summary(rows){const open=rows.filter(r=>!r.data.stage.startsWith("Closed"));return "Pipeline: $"+open.reduce((s,r)=>s+Number(r.data.acv),0).toLocaleString()+" · Weighted open: $"+open.reduce((s,r)=>s+Number(r.data.acv)*Number(r.data.probability)/100,0).toLocaleString();}
async function load(){const current=user;if(current){const {data,error}=await client.from('entries').select('id,data').order('created_at',{ascending:false});if(user?.id!==current.id)return;if(error){rows=[];message(error.message)}else rows=data;}else rows=local();render()}
async function action(fn){if(busy)return;busy=true;try{await fn()}catch(e){message(e.message)}finally{busy=false}}
$('entry').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));action(async()=>{if(user){const {error}=await client.from('entries').insert({user_id:user.id,data});if(error)throw error;}else{const r=local();r.unshift({id:crypto.randomUUID(),data});localStorage.setItem(key,JSON.stringify(r));}e.target.reset();await load()})};
function remove(id){action(async()=>{if(user){const {error}=await client.from('entries').delete().eq('id',id);if(error)throw error;}else localStorage.setItem(key,JSON.stringify(local().filter(r=>r.id!==id)));await load()})}
for(const [id,method] of [['signup','signUp'],['signin','signInWithPassword']]){$(id).onclick=()=>action(async()=>{if(!client)throw Error('Set config.js first');const {data,error}=await client.auth[method]({email:$('email').value,password:$('password').value});if(error)throw error;message(data.session?'Signed in':'Check your email to confirm your account');$('password').value='';})}
$('signout').onclick=()=>action(async()=>{if(client){const {error}=await client.auth.signOut();if(error)throw error}});
if(client){client.auth.onAuthStateChange((_event,session)=>{user=session?.user??null;rows=[];render();message(user?'Cloud mode: '+user.email:'Local mode');setTimeout(load,0);});}else load();
