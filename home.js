const MOMENTS=[{t:"6:30 am",short:"Sunrise",icon:"sunrise"},{t:"7:00 am",short:"Breakfast",icon:"cup",h:"Every morning starts with a plan they can see.",b:"Picture schedules, a gentle wake-up and breakfast together. Predictable routines help autistic children feel safe, and small jobs like setting the table build real independence.",links:[["daily","Daily living skills"],["asd","Autism support"],["supervision","24-hour care"]]},{t:"8:15 am",short:"School",icon:"bus",h:"Off to school, with someone in their corner.",b:"We enroll every child locally, sit in on IEP meetings and drive them to and from school. In the evening, homework happens at the kitchen table, with help.",links:[["education","Educational support"]]},{t:"3:30 pm",short:"Therapy",icon:"blocks",h:"Therapy that fits into real life.",b:"ABA led by our BCBA team happens at home, in the moments that matter: asking for a snack, waiting a turn, coping when plans change. Psychologists and behavior specialists work right alongside.",links:[["aba","ABA therapy"],["psych","Psychological services"],["behavior","Behavioral support"],["planning","Treatment planning"]]},{t:"5:00 pm",short:"Outside",icon:"kite",h:"Fresh air, friends and the neighborhood.",b:"Parks, libraries, swimming and local events, planned around each child\u2019s sensory needs. This is where friendships and confidence grow.",links:[["recreation","Recreation and community"],["social","Social and emotional growth"],["idd","IDD services"]]},{t:"7:00 pm",short:"Family",icon:"heart",h:"Time for family.",b:"Video calls, visits and weekend outings keep families close. When going home is the goal, we coach parents and plan every step of the return.",links:[["reunification","Family reunification"],["discharge","Transition planning"]]},{t:"11:00 pm",short:"Night",icon:"moon"}];Object.assign(ICON,{cup:"M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2",bus:"M5 4h14a1 1 0 0 1 1 1v11H4V5a1 1 0 0 1 1-1zM4 11h16M7 19v-3M17 19v-3M7.5 14h.01M16.5 14h.01",blocks:"M4 14h7v7H4zM13 14h7v7h-7zM8.5 7h7v7h-7z",kite:"M12 2l6 7-6 9-6-9zM6 9h12M12 18c0 2-2 3-4 3",moon:"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",sunrise:"M3 18h18M6 18a6 6 0 0 1 12 0M12 7V3M5.6 10.6 4.2 9.2M18.4 10.6l1.4-1.4"});const isCalm=()=>document.body.classList.contains("calm");function setCalm(e,a){document.body.classList.toggle("calm",e),$$("[data-calm]").forEach(s=>s.setAttribute("aria-pressed",e));try{localStorage.setItem("nv-calm",e?"1":"0")}catch{}a||toast(e?"Calm mode on. Less motion, softer colors, larger text.":"Calm mode off."),e||window._dayFit?.(),window._dayTick?.()}function miniHouse(e,a,s,i,o,n){return`<a class="mh ${n?"soon":""}" href="#/locations"><svg viewBox="0 0 120 120" aria-hidden="true">
    ${n?'<path d="M14 58 60 18l46 40v52H14z" fill="none" stroke="#1D2545" stroke-width="2.5" stroke-dasharray="6 6"/>':`<g filter="drop-shadow(0 5px 4px rgba(11,20,48,.2))"><rect x="20" y="54" width="80" height="56" fill="${e}"/><path d="M12 58 60 18l48 40z" fill="${a}"/><rect x="32" y="66" width="18" height="18" rx="3" fill="${s?"#FFC94D":"#BFDDEB"}"/><rect x="70" y="66" width="18" height="18" rx="3" fill="#BFDDEB"/><path d="M52 110V92a8 8 0 0 1 16 0v18z" fill="#4F7F57"/></g>`}
  </svg><b>${i}</b><small>${o}</small></a>`}function jarSVG(e,a="j"){const s=340-clamp(e)*250,i=[[110,300,"#E9785F"],[150,318,"#3B6E8F"],[190,296,"#4F7F57"],[132,270,"#8C6BB1"],[176,262,"#E9785F"],[212,322,"#3B6E8F"],[96,326,"#8C6BB1"],[158,236,"#4F7F57"],[120,214,"#3B6E8F"],[196,210,"#E9785F"]];return`<svg class="jar" viewBox="0 0 300 380" role="img" aria-label="Donation jar, ${Math.round(e*100)} percent full">
  <defs><clipPath id="${a}-clip"><path d="M84 78h132v18c30 18 42 46 42 84v120c0 34-22 56-56 56H98c-34 0-56-22-56-56V180c0-38 12-66 42-84z"/></clipPath></defs>
  <ellipse cx="150" cy="362" rx="118" ry="12" fill="#1D2545" opacity=".12"/>
  <path d="M84 78h132v18c30 18 42 46 42 84v120c0 34-22 56-56 56H98c-34 0-56-22-56-56V180c0-38 12-66 42-84z" fill="#EAF4F7"/>
  <g clip-path="url(#${a}-clip)"><g class="liquid" style="transform:translateY(${s}px)">
    <path class="wave" d="M0 8c25-14 50-14 75 0s50 14 75 0 50-14 75 0 50 14 75 0 50-14 75 0 50 14 75 0V400H0z" fill="#F5B83D"/>
    ${i.map(([o,n,r])=>`<circle cx="${o}" cy="${n-s+30}" r="15" fill="${r}" opacity=".9"/>`).join("")}
  </g></g>
  <path d="M84 78h132v18c30 18 42 46 42 84v120c0 34-22 56-56 56H98c-34 0-56-22-56-56V180c0-38 12-66 42-84z" fill="none" stroke="#1D2545" stroke-width="4"/>
  <path d="M66 150c-6 30-6 90 0 140" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7" fill="none"/>
  <rect x="74" y="44" width="152" height="40" rx="10" fill="#E9785F" stroke="#1D2545" stroke-width="4"/>
  <g transform="rotate(-6 150 170)"><rect x="96" y="146" width="108" height="50" rx="6" fill="#FFFDF6" stroke="#1D2545" stroke-width="3"/><text x="150" y="168" text-anchor="middle" font-family="Kalam" font-size="15" fill="#1D2545">Sensory Room</text><text x="150" y="186" text-anchor="middle" font-family="Kalam" font-size="15" fill="#1D2545">Fund</text></g>
</svg>`}const setJar=(e,a)=>{const s=e?.querySelector(".liquid");s&&(s.style.transform=`translateY(${340-clamp(a)*250}px)`)},RAISED=18400,GOAL=3e4;function jarBand(){return`<section class="jar-sec"><div class="wrap split">
    <div class="jar-art rv">${jarSVG(RAISED/GOAL,"hj")}</div>
    <div><p class="hand rv">donations accepted</p><h2 class="rv">Help us fill the jar.</h2>
    <p class="lead rv">We\u2019re raising $30,000 so every home has a calm, safe sensory room by next summer. Gifts also pay for birthday cakes, school shoes and summer outings.</p>
    <div class="jar-stat rv"><b>${money(RAISED)}</b><span>raised of ${money(GOAL)}</span></div>
    <div class="cta-row rv"><a class="btn btn-warm" href="#/donate">Donate now</a><a class="btn btn-ghost" href="#/donate?kind=1">Give clothing, toys or supplies</a></div></div>
  </div></section>`}const DOORS=[["#/placement?type=short","Request short-term placement","Care while you plan","#4F7F57",1],["#/placement?type=long","Request long-term placement","Stability over months","#3B6E8F",1],["#/referral","Submit a referral","For agencies","#1D2545",1],["#/programs","Explore our programs","Fifteen services","#C9DECD",0],["#/donate","Donations accepted","Give once or monthly","#F5B83D",0],["#/pay","Make a payment","Card or bank transfer","#F2B8A8",0],["#/careers","Join our team","Days, evenings, nights","#8C6BB1",1],["#/contact","Contact us","We reply in a day","#E9785F",1]];PAGES.home=()=>`
<section class="day" id="day">
  <div class="stage" id="stage">
    <div class="scene-wrap" id="dayScene">${scene("d")}</div>
    <nav class="sched" aria-label="A day at NutureVale, jump to a time">${MOMENTS.map((e,a)=>a===0?"":`<button class="tile" data-go="${a}"><span class="ti">${ico(e.icon)}</span><span class="tt">${e.t}</span><span class="sr">${e.short}</span></button>`).join("")}</nav>
    <div class="moments">
      <article class="moment hero-m" data-i="0">
        <p class="hand">the house is waking up</p>
        <h1>A safe place to grow. A foundation for the future.</h1>
        <p class="lead">Compassionate short-term and long-term residential care, therapeutic services and individualized support for children with autism, developmental disabilities and other special needs.</p>
        <div class="cta-row"><a class="btn btn-primary" href="#/placement?type=short">Request short-term placement</a><a class="btn btn-ghost" href="#/placement?type=long">Request long-term placement</a></div>
        <p class="scroll-cue"><span></span>Scroll to spend a day with us</p>
      </article>
      ${MOMENTS.slice(1,6).map((e,a)=>`<article class="moment" data-i="${a+1}"><div class="mcard"><span class="velcro" aria-hidden="true"></span><div class="mhead"><span class="mpic">${ico(e.icon)}</span><span class="mtime">${e.t}</span></div><h2>${e.h}</h2><p>${e.b}</p><div class="mlinks">${e.links.map(([s,i])=>`<button class="chip" data-svc="${s}">${i}</button>`).join("")}</div></div></article>`).join("")}
      <article class="moment night-m" data-i="6">
        <p class="hand">11:00 pm, lights out</p>
        <h2>Someone is always awake.</h2>
        <p>Lights out for the children, not for us. Trained staff stay awake all night in every home, checking in, comforting bad dreams and keeping everyone safe.</p>
        <div class="cta-row"><a class="btn btn-warm" href="#/placement">Request placement</a><a class="btn btn-light" href="#/job?id=overnight">Join the night team</a></div>
      </article>
    </div>
  </div>
</section>

<section class="doors-sec"><div class="wrap">
  <p class="hand rv">tomorrow, we do it all again</p>
  <h2 class="rv">Which door is yours?</h2>
  <div class="doors">${DOORS.map(([e,a,s,i,o],n)=>`<a class="door rv ${o?"dk":""}" href="${e}" style="--c:${i};transition-delay:${n*50}ms"><span class="knob"></span><b>${a}</b><small>${s}</small></a>`).join("")}</div>
</div></section>

<section class="board-sec"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Fifteen services. One plan per child.</h2><p class="lead rv">Like a picture schedule, each child\u2019s plan is built from the pieces they need. Tap a card to see what\u2019s included.</p></div>
  <div class="board rv">${CATS.map(e=>`<div class="strip"><span class="strip-l">${e.name}</span><div class="strip-cards">${SERVICES.filter(a=>a.cat===e.id).map(a=>`<button class="pcard" data-svc="${a.id}"><span class="pic">${ico(a.icon)}</span><span class="pl">${a.name}</span></button>`).join("")}</div></div>`).join("")}</div>
</div></section>

<section class="ft-sec"><div class="wrap">
  <div class="sec-head"><h2 class="rv">Getting started takes two steps.</h2></div>
  <div class="ftboard">
    <div class="ft-col rv"><span class="ft-tag">First</span><span class="ft-pic">${ico("clipboard")}</span><h3>Tell us about your child.</h3><p>A ten-minute form. Upload records securely now, or send them after we talk.</p><div class="cta-row"><a class="btn btn-primary" href="#/placement">Request placement</a><a class="btn btn-ghost" href="#/referral">Agency referral</a></div></div>
    <div class="ft-col rv"><span class="ft-tag">Then</span><span class="ft-pic">${ico("chat")}</span><h3>We call you within one business day.</h3><p>We talk through needs, funding and the right home, then set up a visit before move-in.</p><a class="tlink" href="#/admissions">Admission requirements and funding</a></div>
  </div>
</div></section>

<section class="street-sec"><div class="wrap split">
  <div><h2 class="rv">Small homes, close to family.</h2><p class="lead rv">Homes across Michigan with no more than six children each. Exact addresses are shared privately, to protect the children who live there.</p><a class="btn btn-ghost rv" href="#/locations">See where we are</a></div>
  <div class="street rv">${miniHouse("#F4EBDD","#3C4A7A",1,"Maple House","Grand Rapids")}${miniHouse("#F2B8A8","#1D2545",0,"Birch House","Lansing")}${miniHouse("#CDE8F5","#4F7F57",1,"Willow House","Kalamazoo")}${miniHouse("","",0,"Aspen House","Opening 2027",1)}</div>
</div></section>

${jarBand()}

<section class="night-sec"><div class="wrap split">
  <div><p class="hand rv">we\u2019re hiring</p><h2 class="rv">Be the reason a child sleeps well.</h2><p class="lead rv">Day, evening and overnight roles across our homes. Paid training, steady schedules and a team that has your back.</p><a class="btn btn-warm rv" href="#/careers">See ${D.jobs.filter(e=>e.status==="Open").length} open roles</a></div>
  <div class="rv lone">${miniHouse("#5B6383","#151C38",1,"","")}</div>
</div></section>`,PAGES.home.init=e=>{e.addEventListener("click",c=>{const p=c.target.closest("[data-svc]");p&&svcPanel(p.dataset.svc);const d=c.target.closest("[data-go]");if(d){const t=$("#day"),l=t.offsetHeight-innerHeight;scrollTo({top:t.offsetTop+ +d.dataset.go/6*l+4,behavior:isCalm()||reduced?"auto":"smooth"})}});const a=$("#dayScene svg"),s=$$(".moment",e),i=$$(".tile",e),o=$("#stage");let n=-1,r=0;const m=()=>a.setAttribute("viewBox",innerWidth<760?"10 -190 1600 900":"-240 0 1600 900"),g=()=>{if(r=0,!document.body.contains(a))return;if(isCalm()){a.setAttribute("viewBox","170 60 1320 840"),paint($("#dayScene"),.5),s.forEach(l=>l.classList.add("on")),o.classList.remove("is-night"),n=-1;return}const c=$("#day"),p=c.offsetHeight-innerHeight,d=clamp((scrollY-c.offsetTop)/p);paint($("#dayScene"),d);const t=Math.round(d*6);if(t!==n){n=t,s.forEach((h,f)=>h.classList.toggle("on",f===t)),i.forEach((h,f)=>{const u=f+1;h.classList.toggle("cur",u===t),h.classList.toggle("done",u<t),h.setAttribute("aria-current",u===t?"step":"false")}),o.classList.toggle("pre",t===0),o.classList.toggle("is-night",t>=5);const l=$(".sched",e),v=i[t-1];l&&v&&l.scrollWidth>l.clientWidth&&l.scrollTo({left:v.offsetLeft-l.clientWidth/2+v.offsetWidth/2,behavior:"smooth"})}};window._dayTick=()=>{r||(r=requestAnimationFrame(g))},window._dayFit=m,m(),g(),addEventListener("resize",()=>{m(),window._dayTick()})},addEventListener("scroll",()=>window._dayTick?.(),{passive:!0}),shell();try{(localStorage.getItem("nv-calm")==="1"||localStorage.getItem("nv-calm")===null&&reduced)&&setCalm(!0,!0)}catch{}document.addEventListener("click",e=>{e.target.closest("[data-calm]")&&setCalm(!isCalm())}),addEventListener("hashchange",route),route();
