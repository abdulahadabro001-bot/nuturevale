const $=(e,a=document)=>a.querySelector(e),$$=(e,a=document)=>[...a.querySelectorAll(e)],esc=e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),money=e=>"$"+Number(e).toLocaleString("en-US",{minimumFractionDigits:e%1?2:0,maximumFractionDigits:2}),fmtDate=e=>new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric"}),refNo=e=>`NV-${e}-${Math.floor(1e3+Math.random()*8999)}`,reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,D=Store.load(),LOGO='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 19 20 8l13 11v17H7z" fill="#1D2545"/><path d="M4 20 20 6l16 14" fill="none" stroke="#4F7F57" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="22" width="7" height="7" rx="1.5" fill="#FFC94D"/><path d="M23 36v-7a3 3 0 0 1 6 0v7z" fill="#4F7F57"/></svg>',logo=(e="#/")=>`<a class="logo" href="${e}" aria-label="NutureVale home">${LOGO}<span><b>NutureVale</b><small>Children\u2019s Residential Services</small></span></a>`,NAV=[["#/about","About"],["#/programs","Programs"],["#/admissions","Admissions"],["#/locations","Locations"],["#/careers","Careers"],["#/resources","Resources"],["#/contact","Contact"]];function shell(){document.body.insertAdjacentHTML("afterbegin",`
  <a class="skip" href="#main" onclick="event.preventDefault();document.getElementById('main').focus()">Skip to content</a>
  <div class="ribbon"><span>First design direction. The logo is a placeholder until yours is added.</span> <span class="rb-more">Forms run in demo mode and arrive in the <a href="#/admin">admin dashboard</a>.</span></div>
  <header class="hdr" id="hdr"><div class="wrap">
    ${logo()}
    <nav class="nav" aria-label="Main">${NAV.map(([s,n])=>`<a href="${s}">${n}</a>`).join("")}</nav>
    <button class="calm-t" data-calm aria-pressed="false" title="Less motion, softer colors, larger text"><span class="sw" aria-hidden="true"><i></i></span><span class="cl">Calm<span class="cl-r"> mode</span></span></button>
    <div class="hdr-cta"><a class="btn btn-warm btn-sm" href="#/donate">Donate</a><a class="btn btn-primary btn-sm" href="#/placement">Request placement</a></div>
    <button class="burger" aria-label="Open menu" aria-expanded="false" id="burger"><span></span><span></span><span></span></button>
  </div></header>
  <div class="drawer" id="drawer" aria-hidden="true"><button class="close" aria-label="Close menu" id="dclose">&times;</button>
    <button class="calm-t calm-d" data-calm aria-pressed="false"><span class="sw" aria-hidden="true"><i></i></span><span class="cl">Calm<span class="cl-r"> mode</span></span></button><a href="#/">Home</a>${NAV.map(([s,n])=>`<a href="${s}">${n}</a>`).join("")}<a href="#/donate">Donate</a><a href="#/pay">Make a payment</a>
    <div class="cta-row" style="margin-top:24px"><a class="btn btn-warm" href="#/placement">Request placement</a><a class="btn btn-light" href="#/referral">Submit a referral</a></div>
  </div>
  <main id="main" tabindex="-1"></main>
  <footer class="ftr" id="ftr"></footer>
  <div class="scrim" id="scrim"></div>
  <aside class="panel" id="panel" role="dialog" aria-modal="true" aria-labelledby="panel-h"><button class="x" aria-label="Close" data-close>&times;</button><div id="panel-body"></div></aside>
  <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="sheet" id="sheet"></div></div>
  <div class="lightbox" id="lightbox" role="dialog" aria-label="Photo"><img alt=""></div>
  <div class="cookie" id="cookie" role="region" aria-label="Cookie preferences"><p><b>Cookies on this site.</b> We use essential cookies to make the site work, and optional analytics cookies to improve it. You choose.</p><div class="cta-row"><button class="btn btn-primary btn-sm" data-cookie="all">Accept all</button><button class="btn btn-ghost btn-sm" data-cookie="essential">Essential only</button></div></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`),$("#ftr").innerHTML=`<div class="wrap"><div class="ftr-grid">
    <div>${logo()}<p class="slogan">Care that helps every child flourish.</p>
      <p style="font-size:.95rem">Michigan, United States<br><a href="mailto:info@nuturevale.com" style="display:inline">info@nuturevale.com</a><br>Placement line: (555) 010-0123</p>
      <div class="social" aria-label="Social media">
        <a href="#/contact" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg></a>
        <a href="#/contact" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg></a>
        <a href="#/contact" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 6h4v2c.6-1.1 2-2.2 4-2.2 3.6 0 4 2.4 4 5.4V21h-4v-6c0-1.4 0-3.2-2-3.2s-2 1.6-2 3.1V21h-4z"/></svg></a>
      </div></div>
    <div><h4>Families and agencies</h4><a href="#/placement">Request placement</a><a href="#/referral">Submit a referral</a><a href="#/admissions">Admissions</a><a href="#/programs">Programs and services</a><a href="#/resources">Resources and FAQ</a></div>
    <div><h4>Get involved</h4><a href="#/donate">Donate</a><a href="#/donate">In-kind giving</a><a href="#/careers">Careers</a><a href="#/contact">Partner with us</a><a href="#/pay">Make a payment</a></div>
    <div><h4>Organization</h4><a href="#/about">About us</a><a href="#/locations">Our homes</a><a href="#/contact">Contact</a><a href="#/admin">Staff login</a></div>
  </div><div class="legal"><span>\xA9 2026 NutureVale Children\u2019s Residential Services LLC</span><span><a href="#/privacy">Privacy policy</a><a href="#/terms">Terms and conditions</a><button class="linkish" style="color:#C9D6CF;margin-left:16px" data-cookie-open>Cookie settings</button></span></div></div>`;const e=$("#hdr");addEventListener("scroll",()=>{e.classList.toggle("shrunk",scrollY>30);const s=$(".hero .arch img");s&&!reduced&&(s.style.transform=`scale(1.08) translateY(${Math.min(scrollY*.06,40)}px)`)},{passive:!0});const a=$("#drawer"),t=$("#burger"),i=s=>{a.classList.toggle("open",s),a.setAttribute("aria-hidden",!s),t.setAttribute("aria-expanded",s),document.body.style.overflow=s?"hidden":""};t.onclick=()=>i(!0),$("#dclose").onclick=()=>i(!1),a.addEventListener("click",s=>{s.target.closest("a")&&i(!1)}),$("#scrim").onclick=closePanel,$("#panel").addEventListener("click",s=>{s.target.closest("[data-close]")&&closePanel()}),$("#modal").addEventListener("click",s=>{(s.target.id==="modal"||s.target.closest("[data-mclose]"))&&closeModal()}),$("#lightbox").onclick=()=>$("#lightbox").classList.remove("on"),addEventListener("keydown",s=>{s.key==="Escape"&&(closePanel(),closeModal(),$("#lightbox").classList.remove("on"),i(!1))});let r=null;try{r=localStorage.getItem("nv-cookie")}catch{}r||setTimeout(()=>$("#cookie").classList.add("on"),1600),document.addEventListener("click",s=>{const n=s.target.closest("[data-cookie]");if(n){try{localStorage.setItem("nv-cookie",n.dataset.cookie)}catch{}$("#cookie").classList.remove("on"),toast(n.dataset.cookie==="all"?"Thanks. Analytics cookies are on.":"Only essential cookies will be used.")}s.target.closest("[data-cookie-open]")&&$("#cookie").classList.add("on")})}let tt;function toast(e){const a=$("#toast");a.textContent=e,a.classList.add("on"),clearTimeout(tt),tt=setTimeout(()=>a.classList.remove("on"),3400)}let lastFocus;function openPanel(e){lastFocus=document.activeElement,$("#panel-body").innerHTML=e,$("#panel").classList.add("on"),$("#scrim").classList.add("on"),setTimeout(()=>$("#panel .x").focus(),50)}function closePanel(){$("#panel").classList.remove("on"),$("#scrim").classList.remove("on"),lastFocus?.focus?.()}function openModal(e){lastFocus=document.activeElement,$("#sheet").innerHTML=e,$("#modal").classList.add("on"),setTimeout(()=>$("#sheet input, #sheet button")?.focus(),60)}function closeModal(){$("#modal").classList.remove("on"),lastFocus?.focus?.()}function motion(e){const a=new IntersectionObserver(t=>t.forEach(i=>{if(!i.isIntersecting)return;const r=i.target;a.unobserve(r),r.classList.add("in"),r.dataset.count&&countUp(r),r.dataset.bar&&(r.querySelector("i").style.width=r.dataset.bar+"%")}),{threshold:.18,rootMargin:"0px 0px -40px 0px"});$$(".rv,[data-count],[data-bar]",e).forEach(t=>a.observe(t))}function countUp(e){const a=+e.dataset.count,t=e.dataset.suffix||"";if(reduced){e.textContent=a+t;return}const i=performance.now(),r=1500,s=n=>{const o=Math.min((n-i)/r,1),l=Math.round(a*(1-Math.pow(1-o,3)));e.textContent=l+t,o<1&&requestAnimationFrame(s)};requestAnimationFrame(s)}const archImg=(e,a,t="center")=>`<div class="arch"><img src="${e}" alt="${esc(a)}" loading="lazy" style="object-position:${t}"></div>`,ph=(e,a,t)=>{const i=PRESET[window.CUR]??.4;return`<section class="ph sph ${i>=.8?"dark":""}"><div class="ph-scene" data-p="${i}">${scene("ph")}</div><div class="wrap"><div class="crumb"><a href="#/">Home</a> / ${e}</div><h1>${a}</h1>${t?`<p class="lead">${t}</p>`:""}</div></section>`},svcCard=e=>`<button class="svc" data-svc="${e.id}"><span class="ic">${ico(e.icon)}</span><span class="cat">${CATS.find(a=>a.id===e.cat).name}</span><h3>${e.name}</h3><p>${e.blurb}</p><span class="more">Read more</span></button>`;function svcPanel(e){const a=SERVICES.find(t=>t.id===e);openPanel(`<span class="ic" style="width:56px;height:56px;border-radius:16px;background:var(--sage);display:grid;place-items:center">${ico(a.icon).replace("<svg",'<svg style="width:28px;height:28px;stroke:#1F3D36;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"')}</span>
    <h2 id="panel-h">${a.name}</h2><p class="lead">${a.blurb}</p>
    <h3 style="font-size:1.05rem;margin-top:24px">What this includes</h3><ul class="check">${a.pts.map(t=>`<li>${t}</li>`).join("")}</ul>
    <h3 style="font-size:1.05rem;margin-top:24px">Who it\u2019s for</h3><p>${a.for}</p>
    <div class="cta-row" style="margin-top:26px"><a class="btn btn-primary" href="#/placement${a.id==="long-term"?"?type=long":a.id==="short-term"?"?type=short":""}" data-close>Request placement</a><a class="btn btn-ghost" href="#/referral" data-close>Submit a referral</a></div>`)}function explorer(e){return`<div class="tabs" role="tablist" aria-label="Filter programs">${[{id:"all",name:"All services"},...CATS].map((t,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" data-cat="${t.id}">${t.name}</button>`).join("")}</div>
    <div class="svc-grid" id="svc-grid">${SERVICES.slice(0,e?15:6).map(svcCard).join("")}</div>
    ${e?"":'<p style="margin-top:22px"><a class="btn btn-ghost" href="#/programs">See all 15 services</a></p>'}`}function bindExplorer(e,a){e.addEventListener("click",t=>{const i=t.target.closest(".tab");if(i){$$(".tab",e).forEach(n=>n.setAttribute("aria-selected",n===i));const s=i.dataset.cat==="all"?SERVICES:SERVICES.filter(n=>n.cat===i.dataset.cat);$("#svc-grid",e).innerHTML=(a||i.dataset.cat!=="all"?s:s.slice(0,6)).map((n,o)=>svcCard(n).replace('class="svc"',`class="svc" style="animation-delay:${o*45}ms"`)).join("")}const r=t.target.closest("[data-svc]");r&&svcPanel(r.dataset.svc)})}const giveBand=()=>jarBand(),PAGES={};PAGES.home=()=>`
<section class="hero"><div class="wrap">
  <div>
    <h1>A safe place to grow. A foundation for the future.</h1>
    <p class="lead">Providing compassionate short-term and long-term residential care, therapeutic services, and individualized support for children with autism, developmental disabilities, and other special needs.</p>
    <div class="cta-row"><a class="btn btn-primary" href="#/placement?type=short">Request short-term placement</a><a class="btn btn-ghost" href="#/placement?type=long">Request long-term placement</a></div>
    <div class="quick" aria-label="Quick links"><a href="#/referral">Submit a referral</a><a href="#/programs">Explore our programs</a><a href="#/pay">Make a payment</a></div>
  </div>
  <div class="hero-art">
    <div class="arch">${`<img src="${IMG.hero}" alt="A young child in a green vest walking along a sunlit path" fetchpriority="high">`}</div>
    <svg class="sprout" viewBox="0 0 150 330" aria-hidden="true">
      <path class="stem" d="M92 330 C70 272,112 232,86 182 S54 102,76 40"/>
      <g transform="translate(84 282) rotate(-28)"><path class="leaf" style="animation-delay:.9s;transform-origin:0 50%" d="M0 0C10-14 30-14 40 0 30 12 10 12 0 0Z" fill="#8FA98E"/></g>
      <g transform="translate(97 226) rotate(205)"><path class="leaf" style="animation-delay:1.25s;transform-origin:0 50%" d="M0 0C10-14 30-14 40 0 30 12 10 12 0 0Z" fill="#5E7A62"/></g>
      <g transform="translate(80 168) rotate(-36)"><path class="leaf" style="animation-delay:1.6s;transform-origin:0 50%" d="M0 0C9-12 26-12 34 0 26 10 9 10 0 0Z" fill="#8FA98E"/></g>
      <g transform="translate(66 110) rotate(200)"><path class="leaf" style="animation-delay:1.95s;transform-origin:0 50%" d="M0 0C8-11 23-11 30 0 23 9 8 9 0 0Z" fill="#5E7A62"/></g>
      <g class="bud"><circle cx="76" cy="36" r="10" fill="#F2B33D"/><circle cx="76" cy="36" r="4" fill="#D9981F"/></g>
    </svg>
    <div class="hero-note"><i>\u{1F33F}</i><span>Small, home-style houses with trained staff awake around the clock.</span></div>
  </div>
</div></section>

<section class="paths" aria-label="How can we help"><div class="wrap"><div class="path-grid">
  <a class="path" href="#/placement?type=short"><h3>Request short-term placement</h3><p>Safe, structured care while you plan the next step.</p><span class="go">Start a request</span></a>
  <a class="path" href="#/placement?type=long"><h3>Request long-term placement</h3><p>Stability and steady progress over months.</p><span class="go">Start a request</span></a>
  <a class="path" href="#/referral"><h3>Submit a referral</h3><p>For caseworkers, CMH, hospitals and schools.</p><span class="go">Secure referral form</span></a>
  <a class="path" href="#/programs"><h3>Explore our programs</h3><p>Fifteen services, from ABA to independent living.</p><span class="go">See programs</span></a>
  <a class="path warm" href="#/donate"><h3>Donations accepted</h3><p>Give once or monthly, or donate items.</p><span class="go">Donate now</span></a>
  <a class="path" href="#/pay"><h3>Make a payment</h3><p>Pay an invoice by card or bank transfer.</p><span class="go">Pay securely</span></a>
  <a class="path" href="#/careers"><h3>Join our team</h3><p>Meaningful work with real training and support.</p><span class="go">View openings</span></a>
  <a class="path dark" href="#/contact"><h3>Contact us</h3><p>Questions about care, partnerships or giving.</p><span class="go">Get in touch</span></a>
</div></div></section>

<section class="sec sec-sage"><div class="wrap split">
  <div class="img-pair rv">${archImg(IMG.living,"A bright family living room with a green sofa and plants")}${archImg(IMG.crayon,"A child coloring a butterfly with crayons")}</div>
  <div>
    <h2 class="rv">Real homes, not institutions</h2>
    <p class="lead rv">NutureVale cares for children with autism, developmental disabilities and other special needs in small, family-style homes across Michigan. Each child has their own plan, their own routine and a team that knows them well.</p>
    <div class="mv">
      <div class="rv"><h3>Our mission</h3><p>To give every child a safe, loving home and the therapeutic support to grow in skills, confidence and connection.</p></div>
      <div class="rv"><h3>Our vision</h3><p>A Michigan where every child with special needs has a place to belong and a clear path to their future.</p></div>
    </div>
    <p style="margin-top:22px" class="rv"><a class="btn btn-ghost" href="#/about">Our story</a></p>
  </div>
</div></section>

<section class="sec sec-pine"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Care you can see in the numbers</h2></div>
  <div class="stats">
    <div class="stat"><b data-count="240" data-suffix="+">0</b><span>children supported</span></div>
    <div class="stat"><b data-count="12">0</b><span>years of residential care</span></div>
    <div class="stat"><b data-count="85" data-suffix="+">0</b><span>trained staff</span></div>
    <div class="stat"><b data-count="4">0</b><span>homes in Michigan</span></div>
  </div>
  <p class="footnote">Placeholder figures for the prototype. NutureVale will supply the real numbers.</p>
</div></section>

<section class="sec" id="explore"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Programs built around each child</h2><p class="lead rv">Choose an area to see what\u2019s included. Every child gets a plan that mixes the services they need.</p></div>
  ${explorer(!1)}
</div></section>

<section class="sec sec-paper"><div class="wrap split">
  <div>
    <h2 class="rv">How placement works</h2>
    <p class="lead rv">Whether you\u2019re a parent or a caseworker, we keep the process clear and move quickly when a child needs a safe place.</p>
    <div class="steps">
      <div class="step rv"><div><h3>Send an inquiry or referral</h3><p>Use the online form. It takes about ten minutes, and you can upload documents securely.</p></div></div>
      <div class="step rv"><div><h3>Talk with our admissions team</h3><p>We call within one business day to understand the child\u2019s needs and funding.</p></div></div>
      <div class="step rv"><div><h3>Meet and visit</h3><p>Families and agencies can tour the home and meet the team before move-in.</p></div></div>
      <div class="step rv"><div><h3>Settle in with a plan</h3><p>A gentle first week, then an individualized treatment plan within 30 days.</p></div></div>
    </div>
    <p class="cta-row rv" style="margin-top:26px"><a class="btn btn-primary" href="#/admissions">Admissions details</a><a class="btn btn-ghost" href="#/referral">Submit a referral</a></p>
  </div>
  <div class="rv">${archImg(IMG.bedroom,"A calm child\u2019s bedroom with a canopy bed and wooden desk","72% center")}</div>
</div></section>

${giveBand()}

<section class="sec"><div class="wrap split">
  <div class="rv">${archImg(IMG.blocks,"A child stacking colorful wooden blocks")}</div>
  <div>
    <h2 class="rv">Join a team that shows up for kids</h2>
    <p class="lead rv">We\u2019re hiring direct care professionals, behavior technicians, BCBAs and supervisors. Paid training, steady schedules and work that matters.</p>
    <ul class="check rv"><li>Paid training and certification support</li><li>Full-time, part-time and overnight shifts</li><li>Clear paths from direct care to leadership</li></ul>
    <p class="rv" style="margin-top:22px"><a class="btn btn-primary" href="#/careers">See ${D.jobs.filter(e=>e.status==="Open").length} open roles</a></p>
  </div>
</div></section>`,PAGES.home.init=e=>bindExplorer(e,!1),PAGES.about=()=>`
${ph("About us","Our story","NutureVale began with a simple belief: children with complex needs deserve the same warmth, routine and belonging as any child growing up at home.",archImg(IMG.swing,"A child on a swing in a park, seen from behind"))}
<section class="sec sec-paper"><div class="wrap split">
  <div><h2 class="rv">Why we started</h2>
  <p class="rv">Too many Michigan families were being told there was nowhere close to home for their child. Placements were far away, staff changed constantly and therapy happened in an office instead of in daily life.</p>
  <p class="rv">We built NutureVale to do it differently: small homes, a steady team, therapy woven into breakfast and bedtime, and families kept close at every step.</p>
  <p class="rv" style="font-size:.85rem;color:var(--muted)">Story to be refined with NutureVale\u2019s founders.</p></div>
  <div class="mv" style="margin-top:0">
    <div class="rv" style="background:var(--sage)"><h3>Mission</h3><p>To give every child a safe, loving home and the therapeutic support to grow in skills, confidence and connection.</p></div>
    <div class="rv" style="background:var(--sage)"><h3>Vision</h3><p>A Michigan where every child with special needs has a place to belong and a clear path to their future.</p></div>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head"><h2 class="rv">What we value</h2></div>
  <div class="grid-3">
    ${[["Dignity","Every child is spoken to, and about, with respect. Their preferences shape their day."],["Safety","Physical and emotional safety come first, with trained staff and calm, predictable routines."],["Individual care","No two plans are the same. We start from the child, not the program."],["Family connection","Parents and guardians are partners. We keep you informed and involved."],["Growth","Small wins count. We celebrate progress in skills, confidence and independence."],["Accountability","Clear reporting to families and agencies, and honest answers when things are hard."]].map(([e,a])=>`<div class="card rv"><h3>${e}</h3><p style="margin:0;color:var(--muted)">${a}</p></div>`).join("")}
  </div>
</div></section>
<section class="sec sec-sage"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Leadership team</h2><p class="lead rv">Photos and bios will be supplied by NutureVale.</p></div>
  <div class="grid-2">
    ${[["ED","Executive Director","Leads operations, licensing and partnerships."],["CD","Clinical Director, BCBA","Oversees ABA, behavior support and treatment planning."],["RS","Director of Residential Services","Runs daily life, staffing and safety across every home."],["PS","Licensed Psychologist","Leads assessments, therapy and family consultation."]].map(([e,a,t])=>`<div class="card leader rv"><span class="mono">${e}</span><div><h3>${a}</h3><p>${t}</p></div></div>`).join("")}
  </div>
</div></section>
<section class="sec"><div class="wrap split">
  <div><h2 class="rv">Our commitment to children and families</h2>
  <ul class="check rv"><li>You\u2019ll always know who is caring for your child</li><li>Updates after every incident and at every plan review</li><li>Visits, calls and video chats built into the schedule</li><li>Your child\u2019s privacy protected online and offline</li><li>A plan for what comes next, from day one</li></ul></div>
  <div class="rv">${archImg(IMG.path,"A child walking down a sun-dappled path")}</div>
</div></section>${giveBand()}`,PAGES.programs=()=>`${ph("Programs and services","Programs and services","Short-term and long-term residential care, combined with the therapy and life skills each child needs. Choose a service to see what\u2019s included.")}
<section class="sec" style="padding-top:20px"><div class="wrap">${explorer(!0)}</div></section>
<section class="sec sec-paper"><div class="wrap split"><div><h2 class="rv">Not sure which program fits?</h2><p class="lead rv">Tell us about the child and we\u2019ll recommend the right mix. Most children receive several services together.</p><p class="cta-row rv"><a class="btn btn-primary" href="#/placement">Request placement</a><a class="btn btn-ghost" href="#/contact">Ask a question</a></p></div><div class="rv">${archImg(IMG.crayon,"A child coloring with crayons")}</div></div></section>`,PAGES.programs.init=e=>bindExplorer(e,!0),PAGES.admissions=()=>`${ph("Admissions and referrals","Admissions and referrals","Everything parents, guardians and referring agencies need to start a placement.",archImg(IMG.house1,"A family home framed by autumn leaves"))}
<section class="sec sec-paper" style="padding-top:60px"><div class="wrap grid-2">
  <div class="card rv"><h3>Admission requirements</h3><ul class="check"><li>Child aged 6 to 17 at the time of placement</li><li>Diagnosis or suspected diagnosis of autism, IDD or a related need</li><li>Consent from a parent, legal guardian or placing agency</li><li>Recent medical, psychological and school records where available</li><li>An identified funding source (we can help you find one)</li></ul></div>
  <div class="card rv"><h3>Placement eligibility</h3><p style="color:var(--muted)">We look at each child individually. We consider:</p><ul class="check"><li>Safety and support needs, including behavior and medical needs</li><li>Fit with the home\u2019s age range and current residents</li><li>Whether short-term or long-term care is the right fit</li><li>Family and agency goals, including reunification</li></ul></div>
</div></section>
<section class="sec"><div class="wrap split">
  <div><h2 class="rv">Two ways to start</h2><p class="lead rv">Both forms are secure, take about ten minutes and let you upload documents.</p></div>
  <div class="grid-2" style="gap:14px">
    <a class="path rv" href="#/placement"><h3>Placement inquiry</h3><p>For parents and guardians.</p><span class="go">Start inquiry</span></a>
    <a class="path dark rv" href="#/referral"><h3>Secure referral</h3><p>For agencies and professionals.</p><span class="go">Start referral</span></a>
  </div>
</div></section>
<section class="sec sec-sage"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Insurance and funding</h2><p class="lead rv">Most placements are funded through one of these routes. Our admissions team will confirm what applies before move-in.</p></div>
  <div class="grid-3">${[["Michigan Medicaid","Including the Medicaid autism benefit for ABA therapy, where eligible."],["Community Mental Health","Placements authorized through your county CMH."],["MDHHS and child welfare","Contracts for children in foster care or state custody."],["Private insurance","We verify benefits and help with prior authorization."],["Private pay","Clear daily rates and monthly invoicing."],["Not sure?","Tell us what you have and we\u2019ll help you work it out."]].map(([e,a])=>`<div class="card rv"><h3>${e}</h3><p style="margin:0;color:var(--muted)">${a}</p></div>`).join("")}</div>
</div></section>`;function dropzone(e,a,t){return`<div class="field"><span class="legend">${a}</span><label class="drop" id="${e}" tabindex="0"><input type="file" multiple class="sr" accept=".pdf,.doc,.docx,.jpg,.png"><span style="display:block;width:38px;margin:0 auto 8px">${ico("upload").replace("<svg",'<svg style="width:38px;height:38px;stroke:#2E6E6A;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"')}</span><b>Drag files here or click to choose</b><br><span style="font-size:.88rem;color:var(--muted)">${t}</span></label><ul class="files" data-files="${e}"></ul></div>`}const FILES={};function bindDrop(e){const a=$("#"+e);if(!a)return;FILES[e]=FILES[e]||[];const t=$(`[data-files="${e}"]`),i=()=>{t.innerHTML=FILES[e].map((s,n)=>`<li><span>\u{1F4C4} ${esc(s.name)} <small style="color:var(--muted)">${(s.size/1024).toFixed(0)} KB</small></span><button type="button" data-rm="${n}">Remove</button></li>`).join("")},r=s=>{[...s].forEach(n=>FILES[e].push({name:n.name,size:n.size})),i(),toast(`${s.length} file${s.length>1?"s":""} attached (demo, not uploaded)`)};a.querySelector("input").onchange=s=>r(s.target.files),a.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),a.querySelector("input").click())}),["dragenter","dragover"].forEach(s=>a.addEventListener(s,n=>{n.preventDefault(),a.classList.add("over")})),["dragleave","drop"].forEach(s=>a.addEventListener(s,n=>{n.preventDefault(),a.classList.remove("over")})),a.addEventListener("drop",s=>r(s.dataTransfer.files)),t.onclick=s=>{const n=s.target.closest("[data-rm]");n&&(FILES[e].splice(+n.dataset.rm,1),i())},i()}function validate(e){let a=!0,t;return $$("[data-req]",e).forEach(i=>{const r=i.closest(".field");let s=i.type==="radio"?!!$(`input[name="${i.name}"]:checked`,e):i.value.trim()!=="";s&&i.type==="email"&&(s=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)),r?.classList.toggle("bad",!s),s||(a=!1,t=t||i)}),t&&t.focus(),a}const fld=(e,a,t="text",i=!0,r="")=>`<div class="field"><label for="f-${e}">${a}${i?"":' <span style="font-weight:400;color:var(--muted)">(optional)</span>'}</label><input id="f-${e}" name="${e}" type="${t}" ${i?"data-req":""} ${r}><div class="err">${t==="email"?"Enter a valid email address, like name@example.com.":"This field is required."}</div></div>`,sel=(e,a,t,i=!0)=>`<div class="field"><label for="f-${e}">${a}</label><select id="f-${e}" name="${e}" ${i?"data-req":""}><option value="">Choose one</option>${t.map(r=>`<option>${r}</option>`).join("")}</select><div class="err">Choose an option.</div></div>`,area=(e,a,t=!1,i="")=>`<div class="field"><label for="f-${e}">${a}${t?"":' <span style="font-weight:400;color:var(--muted)">(optional)</span>'}</label><textarea id="f-${e}" name="${e}" ${t?"data-req":""}></textarea>${i?`<div class="hint">${i}</div>`:""}<div class="err">This field is required.</div></div>`,demoNote='<div class="notice"><span>\u26A0\uFE0F</span><span><b>Demo. Please don\u2019t enter real health information.</b> In the live site this form would run on a HIPAA-compliant form provider with a signed BAA, encrypted storage and access logs.</span></div>',success=(e,a,t,i)=>`<div class="success"><div class="seal"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2>${e}</h2><div class="refno">${a}</div><p style="margin:0 auto 22px;max-width:48ch">${t}</p><div class="cta-row" style="justify-content:center">${i}</div></div>`;PAGES.placement=e=>{const a=e.get("type")==="long"?"Long-term":e.get("type")==="short"?"Short-term":"";return`${ph('<a href="#/admissions">Admissions</a> / Request placement',"Request a placement","Tell us about the child and what kind of care you\u2019re looking for. Our admissions team will call you within one business day.")}
<section class="sec" style="padding-top:10px"><div class="wrap form-shell">
  <ol class="progress" id="prog">${["Type of care","About the child","Your details","Documents","Review"].map((t,i)=>`<li data-i="${i}"><i>${i+1}</i><span>${t}</span></li>`).join("")}</ol>
  <form class="fbox" id="pform" novalidate>
    ${demoNote}
    <div class="fstep" data-step="0"><h2 style="font-size:1.7rem">What kind of care do you need?</h2>
      <div class="field"><div class="choice-grid">
        <label class="choice"><input type="radio" name="type" value="Short-term" data-req ${a==="Short-term"?"checked":""}><b>Short-term placement</b><span>Days to a few months, for crisis, respite or a change in placement.</span></label>
        <label class="choice"><input type="radio" name="type" value="Long-term" data-req ${a==="Long-term"?"checked":""}><b>Long-term placement</b><span>Months or longer, with a full treatment plan and school coordination.</span></label>
      </div><div class="err">Choose the type of care.</div></div>
      ${sel("when","When is care needed?",["As soon as possible","Within 2 weeks","Within a month","Just exploring options"])}
    </div>
    <div class="fstep" data-step="1" hidden><h2 style="font-size:1.7rem">About the child</h2>
      <div class="row2">${fld("initials","Child\u2019s first name or initials","text",!0,'autocomplete="off"')}${fld("age","Age","number",!0,'min="3" max="20"')}</div>
      ${sel("needs","Primary support need",["Autism spectrum disorder","Intellectual or developmental disability","Behavioral support","More than one of these","Not sure yet"])}
      <div class="field"><span class="legend">Services you\u2019re interested in <span style="font-weight:400;color:var(--muted)">(optional)</span></span><div class="choice-grid">${["ABA therapy","Psychological services","Educational support","Family reunification"].map(t=>`<label class="choice" style="padding:14px 14px 14px 46px"><input type="checkbox" name="svc" value="${t}" style="top:16px"><b style="font-weight:600">${t}</b></label>`).join("")}</div></div>
      ${area("about","Anything we should know first?",!1,"Routines, communication style, things that help on a hard day.")}
    </div>
    <div class="fstep" data-step="2" hidden><h2 style="font-size:1.7rem">Your details</h2>
      ${sel("role","You are the child\u2019s\u2026",["Parent","Legal guardian","Caseworker or agency staff","Other family member"])}
      <div class="row2">${fld("name","Your full name")}${fld("phone","Phone","tel")}</div>
      ${fld("email","Email","email")}
      <div class="row2">${sel("county","County",["Kent","Ingham","Kalamazoo","Ottawa","Washtenaw","Wayne","Other Michigan county","Outside Michigan"])}${sel("funding","Expected funding",["Medicaid","Community Mental Health","MDHHS or child welfare","Private insurance","Private pay","Not sure"])}</div>
    </div>
    <div class="fstep" data-step="3" hidden><h2 style="font-size:1.7rem">Documents</h2><p style="color:var(--muted)">Optional now. You can also send these after we talk.</p>
      ${dropzone("pdrop","Upload records","Diagnosis summary, IEP, behavior plan, insurance card. PDF, Word or image.")}
      <div class="notice calm"><span>\u{1F512}</span><span>Files are encrypted in transit and at rest and are only visible to the admissions team.</span></div>
    </div>
    <div class="fstep review" data-step="4" hidden><h2 style="font-size:1.7rem">Check and send</h2><div id="rev"></div>
      <div class="field"><label class="choice" style="padding:14px 14px 14px 46px"><input type="checkbox" name="consent" data-req style="top:16px"><b style="font-weight:600">I agree that NutureVale may contact me about this inquiry.</b></label><div class="err">Please confirm so we can contact you.</div></div>
    </div>
    <div class="fnav"><button type="button" class="btn btn-ghost" id="pback" hidden>Back</button><span></span><button type="submit" class="btn btn-primary" id="pnext">Continue</button></div>
  </form>
</div></section>`},PAGES.placement.init=e=>{let a=0;const t=$("#pform"),i=$$(".fstep",t);FILES.pdrop=[];const r=()=>{if(i.forEach((s,n)=>s.hidden=n!==a),$$("#prog li").forEach((s,n)=>{s.className=n===a?"cur":n<a?"done":"",s.querySelector("i").textContent=n<a?"\u2713":n+1}),$("#pback").hidden=a===0,$("#pnext").textContent=a===i.length-1?"Send request":"Continue",a===4){const s=new FormData(t),n=[["Type of care",s.get("type")],["Needed",s.get("when")],["Child",`${s.get("initials")}, age ${s.get("age")}`],["Primary need",s.get("needs")],["Services",s.getAll("svc").join(", ")||"Not specified"],["Contact",`${s.get("name")} (${s.get("role")})`],["Phone and email",`${s.get("phone")}, ${s.get("email")}`],["County and funding",`${s.get("county")}, ${s.get("funding")}`],["Documents",FILES.pdrop.length?FILES.pdrop.map(o=>o.name).join(", "):"None yet"]];$("#rev").innerHTML=`<dl>${n.map(([o,l])=>`<dt>${o}</dt><dd>${esc(l)}</dd>`).join("")}</dl>`}window.scrollTo({top:$(".ph").offsetHeight-40,behavior:reduced?"auto":"smooth"})};bindDrop("pdrop"),$("#pback").onclick=()=>{a--,r()},t.onsubmit=s=>{if(s.preventDefault(),!validate(i[a]))return;if(a<i.length-1){a++,r();return}const n=new FormData(t),o=refNo("P");Store.add("placements",{id:"p"+Date.now(),ref:o,date:new Date().toISOString(),type:n.get("type"),child:n.get("initials"),age:n.get("age"),by:n.get("role"),county:n.get("county"),status:"New"}),$$("#prog li").forEach(l=>{l.className="done",l.querySelector("i").textContent="\u2713"}),t.innerHTML=success("Request received",o,`Thank you, ${esc(n.get("name"))}. Our admissions team will call you at ${esc(n.get("phone"))} within one business day. A copy has been sent to ${esc(n.get("email"))}.`,'<a class="btn btn-primary" href="#/admin">See it in the admin dashboard</a><a class="btn btn-ghost" href="#/">Back to home</a>')},r(),window.scrollTo(0,0)},PAGES.referral=()=>`${ph('<a href="#/admissions">Admissions</a> / Secure referral',"Submit a secure referral","For caseworkers, CMH agencies, hospitals, schools and other professionals. Upload the referral packet and we\u2019ll respond within one business day.")}
<section class="sec" style="padding-top:10px"><div class="wrap form-shell">
  <div><div class="card" style="position:sticky;top:96px"><span class="badge">\u{1F512} HIPAA-ready design</span><h3 style="margin-top:14px">What to include</h3><ul class="check" style="font-size:.95rem"><li>Referral or authorization form</li><li>Diagnosis and recent evaluations</li><li>Current behavior plan, if any</li><li>IEP or school records</li><li>Medication list</li><li>Signed consent to release information</li></ul><p style="font-size:.9rem;margin:0"><a href="#/resources">Download the referral packet</a></p></div></div>
  <form class="fbox" id="rform" novalidate>${demoNote}
    <h2 style="font-size:1.5rem">Referring organization</h2>
    <div class="row2">${fld("org","Organization")}${sel("orgtype","Organization type",["Community Mental Health","MDHHS or child welfare","Hospital","School district","Private provider","Other"])}</div>
    <div class="row2">${fld("rname","Your name")}${fld("rtitle","Title or role")}</div>
    <div class="row2">${fld("remail","Work email","email")}${fld("rphone","Direct phone","tel")}</div>
    <h2 style="font-size:1.5rem;margin-top:16px">About the child</h2>
    <div class="row3">${fld("cinit","Child\u2019s initials")}${fld("cage","Age","number")}${sel("ctype","Care type",["Short-term","Long-term","Not sure"])}</div>
    ${area("reason","Reason for referral",!0)}
    ${dropzone("rdrop","Referral documents","Drop the referral packet, evaluations and consent forms here.")}
    <div class="field"><label class="choice" style="padding:14px 14px 14px 46px"><input type="checkbox" data-req style="top:16px"><b style="font-weight:600">I have consent to share this child\u2019s information with NutureVale.</b></label><div class="err">Please confirm consent.</div></div>
    <div class="fnav"><span></span><button class="btn btn-primary" type="submit">Submit referral</button></div>
  </form>
</div></section>`,PAGES.referral.init=()=>{FILES.rdrop=[],bindDrop("rdrop"),$("#rform").onsubmit=e=>{e.preventDefault();const a=e.target;if(!validate(a))return;const t=new FormData(a),i=refNo("R");Store.add("referrals",{id:"r"+Date.now(),ref:i,date:new Date().toISOString(),org:t.get("org"),contact:t.get("rname"),child:t.get("cinit"),files:FILES.rdrop.length,status:"New"}),a.innerHTML=success("Referral received",i,`Thanks, ${esc(t.get("rname"))}. ${FILES.rdrop.length} document${FILES.rdrop.length===1?"":"s"} attached. Our admissions team will contact you at ${esc(t.get("remail"))} within one business day.`,'<a class="btn btn-primary" href="#/admin">See it in the admin dashboard</a><a class="btn btn-ghost" href="#/">Back to home</a>'),scrollTo({top:0})}};
