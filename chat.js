import { createClient } from '@supabase/supabase-js';
const db=createClient('https://kholbrxokuzjtcksqqle.supabase.co','sb_publishable__nVvRswk6_1cFZ3zOMDfkQ_3yy712ua');
const messages=document.getElementById('chatMessages'),form=document.getElementById('chatForm'),input=document.getElementById('messageInput');

db.auth.getSession().then(({data,error})=>{
  const session=data?.session;
  if(error||!session){
    location.replace('./login.html');
    return;
  }
  document.getElementById('userEmail').textContent=session.user.email||'حسابك';
}).catch(()=>{
  location.replace('./login.html');
});

document.getElementById('logoutBtn').addEventListener('click',async()=>{
  await db.auth.signOut();
  location.replace('./login.html');
});
function addMessage(text,who){document.getElementById('welcome')?.remove();const row=document.createElement('div');row.className='message '+who;const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent=who==='user'?'أنت':'TD';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;row.append(avatar,bubble);messages.append(row);messages.scrollTop=messages.scrollHeight;}
function choosePrompt(text){input.value=text;input.focus();}
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>choosePrompt(b.dataset.prompt)));
document.getElementById('newChatBtn').addEventListener('click',()=>{messages.innerHTML='<div class="welcome" id="welcome"><div class="welcome-logo">TD</div><h1>أهلًا بك في eldraway TD</h1><p>مساعدك الدراسي للمناهج المصرية والأزهرية.</p></div>';input.value='';});
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value.trim();if(!value)return;addMessage(value,'user');input.value='';addMessage('استلمت سؤالك. واجهة المحادثة تعمل، لكن محرك الذكاء الاصطناعي ومصادر المناهج لم يتم ربطهما بعد؛ لذلك لن أختلق إجابة دراسية.','assistant');});
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
