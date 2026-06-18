/* ── Stackly News — main.js ── */

/* ── Splash ── */
(function(){
  const splash=document.getElementById('splash');
  if(!splash)return;
  const nav=performance.getEntriesByType('navigation')[0];
  if(nav&&nav.type==='back_forward'){splash.style.display='none';return;}
  setTimeout(()=>{splash.classList.add('hide');setTimeout(()=>splash.remove(),600);},1800);
})();

/* ── Logo click → home ── */
(function(){
  document.querySelectorAll('[data-logo-click]').forEach(el=>{
    el.addEventListener('click',function(e){
      e.preventDefault();
      const ex=document.getElementById('splash');if(ex)ex.remove();
      const sp=document.createElement('div');sp.id='splash';
      sp.innerHTML=`<img src="logo.png" alt="Stackly" style="height:52px;display:block"><div class="splash-bar-wrap"><div class="splash-bar"></div></div><div class="splash-label">LOADING STACKLY...</div>`;
      document.body.appendChild(sp);
      setTimeout(()=>{window.location.href='index.html';},1500);
    });
  });
})();

/* ── Navbar scroll ── */
(function(){
  const nb=document.getElementById('navbar');if(!nb)return;
  window.addEventListener('scroll',()=>nb.classList.toggle('scrolled',window.scrollY>40),{passive:true});
})();

/* ── Hamburger — FULL SCREEN on mobile ── */
(function(){
  const hb=document.getElementById('hamburger');
  const mm=document.getElementById('mobile-menu');
  if(!hb||!mm)return;
  function openMenu(){hb.classList.add('open');mm.classList.add('open');document.body.style.overflow='hidden';}
  function closeMenu(){hb.classList.remove('open');mm.classList.remove('open');document.body.style.overflow='';}
  hb.addEventListener('click',()=>{mm.classList.contains('open')?closeMenu():openMenu();});
  mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  // close on overlay click
  mm.addEventListener('click',e=>{if(e.target===mm)closeMenu();});
})();

/* ── Active nav ── */
(function(){
  const page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a,.mobile-menu a').forEach(a=>{
    if(a.getAttribute('href')===page)a.classList.add('active');
  });
})();

/* ── Popup ── */
function showPopup(icon,title,desc){
  let ov=document.getElementById('popup-overlay');
  if(!ov){
    ov=document.createElement('div');ov.id='popup-overlay';
    ov.innerHTML=`<div class="popup-box"><div class="popup-icon"></div><div class="popup-title"></div><div class="popup-desc"></div><button onclick="closePopup()" class="popup-close-btn">Close</button></div>`;
    document.body.appendChild(ov);
    ov.addEventListener('click',e=>{if(e.target===ov)closePopup();});
  }
  ov.querySelector('.popup-icon').textContent=icon;
  ov.querySelector('.popup-title').textContent=title;
  ov.querySelector('.popup-desc').textContent=desc;
  ov.classList.add('show');
}
function closePopup(){const o=document.getElementById('popup-overlay');if(o)o.classList.remove('show');}
window.closePopup=closePopup;

/* ── Toast ── */
function showToast(icon,msg){
  let t=document.getElementById('global-toast');
  if(!t){t=document.createElement('div');t.id='global-toast';t.className='toast';document.body.appendChild(t);}
  t.innerHTML=`<span>${icon}</span><span>${msg}</span>`;
  t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3500);
}

/* ── Validators ── */
function isValidEmail(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);}
function isAlphaOnly(v){return/^[a-zA-Z\s]+$/.test(v);}

/* ── Alpha-only input enforcement ── */
document.querySelectorAll('[data-alpha]').forEach(inp=>{
  inp.addEventListener('input',function(){
    this.value=this.value.replace(/[^a-zA-Z\s]/g,'');
  });
});

/* ── LOGIN ── */
(function(){
  const btn=document.getElementById('loginBtn');if(!btn)return;
  btn.addEventListener('click',function(){
    const email=document.getElementById('loginEmail')?.value.trim();
    const pw=document.getElementById('loginPassword')?.value;
    const role=document.getElementById('loginRole')?.value||'user';
    if(!email){showPopup('📧','Email Required','Please enter your email address.');return;}
    if(!isValidEmail(email)){showPopup('📧','Invalid Email','Enter a valid email like name@example.com.');return;}
    if(!pw||pw.length<6){showPopup('🔒','Password Too Short','Password must be at least 6 characters.');return;}
    sessionStorage.setItem('stackly_user',JSON.stringify({email,role,name:email.split('@')[0]}));
    showToast('✅','Login successful! Redirecting...');
    setTimeout(()=>{window.location.href=role==='admin'?'dashboard-admin.html':'dashboard-user.html';},1200);
  });
})();

/* ── SIGNUP ── */
(function(){
  const btn=document.getElementById('signupBtn');if(!btn)return;
  btn.addEventListener('click',function(){
    const name=document.getElementById('signupName')?.value.trim();
    const email=document.getElementById('signupEmail')?.value.trim();
    const pw=document.getElementById('signupPassword')?.value;
    const role=document.getElementById('signupRole')?.value||'user';
    const terms=document.getElementById('acceptTerms');
    if(!name||name.length<2){showPopup('👤','Name Required','Please enter your full name.');return;}
    if(!isAlphaOnly(name)){showPopup('👤','Invalid Name','Name should contain letters only.');return;}
    if(!isValidEmail(email)){showPopup('📧','Invalid Email','Enter a valid email address.');return;}
    if(!pw||pw.length<6){showPopup('🔒','Weak Password','Password must be at least 6 characters.');return;}
    if(!terms||!terms.checked){showPopup('📋','Terms Required','Please accept the Terms of Use to continue.');return;}
    sessionStorage.setItem('stackly_user',JSON.stringify({email,role,name}));
    showToast('✅','Account created! Redirecting...');
    setTimeout(()=>{window.location.href=role==='admin'?'dashboard-admin.html':'dashboard-user.html';},1400);
  });
  const pwInp=document.getElementById('signupPassword');
  const bar=document.getElementById('pwBar');
  if(pwInp&&bar){
    pwInp.addEventListener('input',function(){
      const v=this.value;let s=0;
      if(v.length>=6)s++;if(v.length>=10)s++;if(/[A-Z]/.test(v))s++;if(/[0-9]/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
      const pct=[0,20,40,60,80,100][s];
      const col=s<=1?'#ef4444':s<=2?'#f97316':s<=3?'#eab308':'#4ade80';
      bar.style.width=pct+'%';bar.style.background=col;
    });
  }
})();

/* ── Password toggle ── */
document.querySelectorAll('.toggle-pw').forEach(btn=>{
  btn.addEventListener('click',function(){
    const inp=this.closest('.pw-wrap')?.querySelector('input');
    if(!inp)return;
    inp.type=inp.type==='password'?'text':'password';
    this.textContent=inp.type==='password'?'👁':'🙈';
  });
});

/* ── CONTACT FORM — alpha-only name, letters only ── */
(function(){
  const btn=document.getElementById('contactSubmit');if(!btn)return;
  btn.addEventListener('click',function(){
    const first=document.getElementById('contactFirst')?.value.trim();
    const last=document.getElementById('contactLast')?.value.trim();
    const email=document.getElementById('contactEmail')?.value.trim();
    const topic=document.getElementById('contactTopic')?.value;
    const msg=document.getElementById('contactMessage')?.value.trim();
    if(!first||!isAlphaOnly(first)){showPopup('👤','Invalid First Name','First name should contain letters only.');return;}
    if(last&&!isAlphaOnly(last)){showPopup('👤','Invalid Last Name','Last name should contain letters only.');return;}
    if(!isValidEmail(email)){showPopup('📧','Invalid Email','Enter a valid email address.');return;}
    if(!topic){showPopup('📌','Topic Required','Please select a topic.');return;}
    if(!msg||msg.length<10){showPopup('💬','Message Too Short','Please write at least 10 characters.');return;}
    showToast('✅','Message sent! We will reply within 24 hours.');
    ['contactFirst','contactLast','contactEmail','contactMessage'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
    document.getElementById('contactTopic').value='';
  });
})();

/* ── Newsletter subscribe ── */
document.querySelectorAll('.newsletter-btn').forEach(btn=>{
  btn.addEventListener('click',function(e){
    e.preventDefault();
    const inp=this.closest('.newsletter-form')?.querySelector('input');
    if(!inp||!isValidEmail(inp.value.trim())){showPopup('📧','Invalid Email','Please enter a valid email to subscribe.');return;}
    showToast('✅','Subscribed! Morning headlines coming your way.');
    inp.value='';
  });
});

/* ── Counter animation ── */
(function(){
  const els=document.querySelectorAll('[data-target],[data-count]');if(!els.length)return;
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const el=e.target;
        const target=parseInt(el.dataset.target||el.dataset.count||0);
        const suffix=el.dataset.suffix||'';
        let cur=0;
        const step=Math.max(1,Math.ceil(target/60));
        const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur.toLocaleString()+suffix;if(cur>=target)clearInterval(t);},25);
        obs.unobserve(el);
      }
    });
  },{threshold:0.5});
  els.forEach(el=>obs.observe(el));
})();

/* ── Fade-up ── */
(function(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
  },{threshold:0.08});
  document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));
})();

/* ── data-404 ── */
document.querySelectorAll('[data-404]').forEach(el=>{
  el.addEventListener('click',e=>{e.preventDefault();window.location.href='404.html';});
});

/* ── Go back ── */
document.querySelectorAll('[data-go-back]').forEach(el=>{
  el.addEventListener('click',e=>{e.preventDefault();window.history.back();});
});

/* ── Logout ── */
document.querySelectorAll('[data-logout]').forEach(el=>{
  el.addEventListener('click',e=>{e.preventDefault();sessionStorage.removeItem('stackly_user');window.location.href='login.html';});
});

/* ── Dashboard: user load + sidebar auto-collapse on mobile ── */
(function(){
  const u=JSON.parse(sessionStorage.getItem('stackly_user')||'{}');
  if(u.name){
    const n=u.name.charAt(0).toUpperCase()+u.name.slice(1);
    document.querySelectorAll('.dash-user-name').forEach(el=>el.textContent=n);
    document.querySelectorAll('.dash-avatar').forEach(el=>el.textContent=u.name.charAt(0).toUpperCase());
    const roleEl=document.querySelector('.dash-user-role');
    if(roleEl)roleEl.textContent=u.role==='admin'?'Administrator':'User';
  }
  // Auto-collapse sidebar on mobile when nav item clicked
  const sidebar=document.getElementById('dashSidebar');
  if(sidebar){
    sidebar.querySelectorAll('.dash-nav-item').forEach(item=>{
      item.addEventListener('click',()=>{
        if(window.innerWidth<=768)sidebar.classList.remove('open');
      });
    });
  }
})();
