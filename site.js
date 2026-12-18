document.body.classList.remove('no-js');
// entrances
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach((el,i)=>{const sib=[...el.parentElement.querySelectorAll(':scope>.rv')];el.style.transitionDelay=(sib.indexOf(el)*75)+'ms';io.observe(el)});

if(document.getElementById('pick')){
// live: open status in UK time + day picker + WhatsApp message
const OPEN={0:true,1:false,2:true,3:false,4:true,5:true,6:true}; // Sun..Sat
const NAMES=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function ukNow(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());const g=t=>p.find(x=>x.type===t).value;return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),h:+g('hour')%24,m:+g('minute')}}
function nextOpen(d){for(let k=1;k<8;k++){const n=(d+k)%7;if(OPEN[n])return n}}
const now=ukNow(),st=document.getElementById('status');
const isOpen=OPEN[now.d]&&now.h>=10&&now.h<18;
if(isOpen){const left=18*60-(now.h*60+now.m);st.innerHTML=`<b>Open now</b> in Rochdale, until 6pm (${Math.floor(left/60)}h ${left%60}m left). Tuesday and Thursday to Sunday, 10am to 6pm.`}
else{const n=(OPEN[now.d]&&now.h<10)?now.d:nextOpen(now.d);st.innerHTML=`<b>Closed right now.</b> Next open ${n===now.d?'today':NAMES[n]} at 10am. Message any time and Biggy will reply.`}
const days=document.getElementById('days');const order=[];for(let k=0;k<7;k++)order.push((now.d+k)%7);
order.forEach((d,i)=>{const lab=document.createElement('label');const label=i===0?'Today':i===1?'Tomorrow':NAMES[d];lab.innerHTML=`<input type="radio" name="day" value="${i===0?'today':i===1?'tomorrow':'on '+NAMES[d]}" ${OPEN[d]?'':'disabled'}><span>${label}${OPEN[d]?'':' (closed)'}</span>`;days.appendChild(lab)});
const firstOpen=days.querySelector('input:not([disabled])');if(firstOpen)firstOpen.checked=true;
const form=document.getElementById('pick'),msg=document.getElementById('msg'),txt=document.getElementById('text');
function upd(){const s=form.querySelector('input[name=svc]:checked').value;const d=form.querySelector('input[name=day]:checked');const t=`Hi Biggy, can I book ${s}${d?' '+d.value:''}? What times have you got?`;msg.textContent=t;txt.value=t;const hb=document.getElementById('heroBook');if(hb)hb.href='https://wa.me/447593022515?text='+encodeURIComponent(t)}
form.addEventListener('change',upd);upd();
form.addEventListener('submit',e=>{e.preventDefault();location.href='https://wa.me/447593022515?text='+encodeURIComponent(txt.value)});

}
// background loops: load and play only while on screen, never for reduced motion
(()=>{const vids=[...document.querySelectorAll('.vhero-video')];if(!vids.length)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){vids.forEach(v=>v.pause());return}
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&getComputedStyle(v).display!=='none'){if(v.preload==='none')v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.1});
vids.forEach(v=>vio.observe(v));})();
