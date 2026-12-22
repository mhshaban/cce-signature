/* CCE Signature visual preview: no production services or real data. */
(() => {
'use strict';
const memory=()=>{const data=new Map();return Object.freeze({getItem:k=>data.has(String(k))?data.get(String(k)):null,setItem:(k,v)=>data.set(String(k),String(v)),removeItem:k=>data.delete(String(k)),clear:()=>data.clear(),key:i=>[...data.keys()][i]??null,get length(){return data.size;}});};
window.CCEPreviewStorage=Object.freeze({local:memory(),session:memory()});
const date=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return d.toISOString().slice(0,10)};
const horses=[
{id:1,horse_name:'Royal Champion',owner:'Demo Owner A',stable_no:'01',status:'Available',breed:'Thoroughbred',sex:'Stallion',birth_date:date(-2922),farrier_date:date(-18),deworm_date:date(-42),vaccine_date:date(-78)},
{id:2,horse_name:'Noor',owner:'Demo Owner B',stable_no:'02',status:'Available',breed:'Arabian',farrier_date:date(-25),deworm_date:date(-80),vaccine_date:date(-25)},
{id:3,horse_name:'Majd',owner:'Demo Owner A',stable_no:'03',status:'Available',breed:'Warmblood',farrier_date:date(-35)},
{id:4,horse_name:'Reem',owner:'Demo Owner C',stable_no:'04',status:'Out',breed:'Arabian'}];
const data={horses,
income:[
{id:1,date:date(-12),due_date:date(-12),customer_name:'Demo Owner A',horse_name:'Royal Champion',activity:'Livery',amount_bd:250,paid_bd:250,status:'Paid',notes:'Sample livery'},
{id:2,date:date(-6),due_date:date(-6),customer_name:'Demo Rider B',horse_name:'Noor',activity:'Hack',amount_bd:35,paid_bd:35,status:'Paid'},
{id:3,date:date(-2),due_date:date(5),customer_name:'Demo Rider C',horse_name:'Majd',activity:'Lesson',amount_bd:80,paid_bd:40,status:'Pending',notes:'Sample lesson'},
{id:4,date:date(-1),due_date:date(1),customer_name:'Demo Rider D',horse_name:'Noor',activity:'Hack',amount_bd:35,paid_bd:0,status:'Pending',notes:'BOOKING REQUEST – Preview only'}],
expenses:[
{id:1,date:date(-10),due_date:date(-10),supplier:'Demo Supplier A',category:'Hay',amount_bd:85,paid_bd:85,status:'Paid',notes:'Sample feed'},
{id:2,date:date(-4),due_date:date(3),supplier:'Demo Supplier B',category:'Farrier',amount_bd:45,paid_bd:0,status:'Pending'},
{id:3,date:date(-2),due_date:date(-2),supplier:'Demo Supplier C',category:'Maintenance',amount_bd:65,paid_bd:65,status:'Paid'}],
instructors:[{id:1,name:'Demo Trainer',active:true}],
schedule:[
{id:1,date:date(),start_time:'16:00',end_time:'17:00',activity:'Lesson',customer_name:'Demo Rider C',horse_name:'Majd',instructor_id:1,instructor:'Demo Trainer',status:'Scheduled'},
{id:2,date:date(1),start_time:'09:00',end_time:'10:00',activity:'Hack',customer_name:'Demo Rider D',horse_name:'Noor',instructor_id:1,status:'Scheduled'}],
horse_health_profiles:[{id:1,horse_id:1,health_status:'Healthy'},{id:2,horse_id:2,health_status:'Healthy'}],
horse_health_events:[
{id:1,horse_id:1,event_scope:'vaccination',event_type:'Vaccination',title:'Demo annual vaccination',event_date:date(-78),due_date:date(102),status:'Completed',priority:'Normal',severity:'None',veterinarian:'Demo Veterinarian',notes:'Illustrative vaccination record'},
{id:2,horse_id:1,event_scope:'care',event_type:'Farrier',title:'Routine shoeing',event_date:date(-18),due_date:date(-18),status:'Completed',priority:'Normal',severity:'None',assigned_to:'Demo Farrier',notes:'Illustrative care record'},
{id:3,horse_id:1,event_scope:'care',event_type:'Farrier',title:'Next shoeing',event_date:date(12),due_date:date(12),status:'Pending',priority:'Normal',severity:'None',assigned_to:'Demo Farrier',notes:'Illustrative reminder'},
{id:4,horse_id:1,event_scope:'medical',event_type:'Veterinary Visit',title:'Routine checkup',event_date:date(-7),status:'Completed',priority:'Normal',severity:'None',veterinarian:'Demo Veterinarian',notes:'Illustrative medical record'}
],
show_office_competitions:[{id:1,competition_name:'CCE Sample Show',competition_date:date(12),venue:'Demo Arena',status:'Draft',notes:'Illustrative competition'}]};
const profile={id:'preview-admin',username:'demo',full_name:'Preview Administrator',email:'demo@example.invalid',is_active:true};
const role={id:'preview-role',code:'super_admin',name_en:'Preview administrator'};
const access={profile,role,portal:'dashboard',permissions:['*']};
const json=(body,status=200,headers={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json',...headers}});
const denied=()=>json({message:'Preview only — changes and submissions are disabled. / نسخة تجريبية — الحفظ والإرسال متوقفان.'},403);
function queryRows(rows,query){let out=rows.slice();for(const [k,v] of query){if(['select','limit','offset','order','or','and'].includes(k))continue;const i=v.indexOf('.');if(i<0)continue;const op=v.slice(0,i),value=v.slice(i+1);if(op==='eq')out=out.filter(r=>String(r[k])===value);else if(op==='gt')out=out.filter(r=>Number(r[k])>Number(value));else if(op==='gte')out=out.filter(r=>String(r[k])>=value);else if(op==='lt')out=out.filter(r=>String(r[k])<value);else if(op==='lte')out=out.filter(r=>String(r[k])<=value);else if(op==='neq')out=out.filter(r=>String(r[k])!==value);}
const order=query.get('order');if(order){out.sort((a,b)=>{for(const token of order.split(',')){const [field,dir]=token.split('.');let n=typeof a[field]==='number'&&typeof b[field]==='number'?a[field]-b[field]:String(a[field]??'').localeCompare(String(b[field]??''));if(n)return dir==='desc'?-n:n;}return 0;});}return out;}
window.fetch=async(input,options={})=>{
const u=new URL(typeof input==='string'?input:input.url,location.href);
if(u.hostname!=='cce-preview.invalid')return denied();
const method=String(options.method||input.method||'GET').toUpperCase(),path=u.pathname;let body={};try{body=JSON.parse(options.body||'{}')}catch{}
if(path==='/auth/v1/logout')return json({});
if(path==='/functions/v1/admin-users'&&body.action==='bootstrap')return json({users:[{id:profile.id,email:profile.email,profile,role}],roles:[role],permissions:[]});
if(path.startsWith('/rest/v1/rpc/')){
const rpc=path.split('/').pop();
if(rpc==='cce_my_access')return json(access);
if(rpc==='cce_public_ride_capacity')return json([{total_horses:3,reserved_horses:1,available_horses:2}]);
if(rpc==='cce_public_available_horses'||rpc==='cce_movement_horses'||rpc==='cce_member_owner_horses')return json(horses.filter(h=>h.status==='Available'));
if(rpc==='cce_show_office_class_competitions')return json(data.show_office_competitions);
if(rpc==='cce_paddock_schedule')return json({date:body.p_date||date(),slots:[],lessons:[]});
if(rpc==='cce_feed_summary')return json({month:body.p_month||date().slice(0,7)+'-01',stable_monthly_bags:21,accounts:[]});
if(rpc==='cce_member_instructor_schedule')return json(data.schedule);
return denied();}
if(path.startsWith('/rest/v1/')&&['GET','HEAD'].includes(method)){
const rows=queryRows(data[path.split('/').pop()]||[],u.searchParams),start=Number(u.searchParams.get('offset')||0),limit=Number(u.searchParams.get('limit')||1000);
if(method==='HEAD')return new Response(null,{status:200,headers:{'content-range':'0-0/'+rows.length}});
return json(rows.slice(start,start+limit));}
return denied();};
const open=window.open.bind(window);
window.open=(url,...args)=>{if(/wa\.me|whatsapp|tel:|mailto:/i.test(String(url||''))){alert('Preview only — contact and payment actions are disabled.');return null;}return open(url,...args);};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&/wa\.me|whatsapp|tel:|mailto:/i.test(a.href)){e.preventDefault();alert('Preview only — contact and payment actions are disabled.');}},true);
})();
