/* Suryaa V G portfolio: all interactive behavior.
   Sections: theme, mobile menu, typing text, scroll effects,
   cursor, contact form, chatbot. */

// Shortcut for document.querySelector. RES is the Google Drive resume link.
var $=function(s){return document.querySelector(s)},RES="https://drive.google.com/file/d/1-R-VYo_AUFMA_lWyFJNjZySx8xkTvykA/view?usp=drivesdk";
// ===== THEME TOGGLE =====
// Dark is the default. The choice is saved in localStorage so it
// persists on reload (wrapped in try/catch in case storage is blocked).
// theme
var rt=document.documentElement;
try{var sv=localStorage.getItem("th");if(sv)rt.dataset.theme=sv}catch(e){}
function ti(){$("#th").textContent=rt.dataset.theme==="dark"?"☀":"🌙"}ti();
$("#th").onclick=function(){rt.dataset.theme=rt.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("th",rt.dataset.theme)}catch(e){}ti()};
// ===== MOBILE MENU: show/hide the links on small screens =====
$("#mb").onclick=function(){$("#lk").classList.toggle("o")};
document.querySelectorAll("#lk a").forEach(function(a){a.onclick=function(){$("#lk").classList.remove("o")}});
// ===== TYPING ANIMATION in the hero =====
// Edit the roles array to change the words that are typed out.
// typing
var roles=["Software Developer","Generative AI Engineer","Front-End Developer","Prompt Engineer"],ri=0,ci=0,del=false,ty=$("#ty");
(function t(){var w=roles[ri];ty.textContent=w.slice(0,ci);if(!del&&ci===w.length){del=true;return setTimeout(t,1400)}if(del&&ci===0){del=false;ri=(ri+1)%roles.length}ci+=del?-1:1;setTimeout(t,del?40:80)})();
// ===== SCROLL EFFECTS =====
// IntersectionObserver watches each .rv section; when it enters the screen
// it fades in and the stat numbers count up.
// reveal, bars, counters
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var s=e.target;s.classList.add("in");s.querySelectorAll("[data-n]").forEach(function(c){var n=+c.dataset.n,d=n%1,k=0,iv=setInterval(function(){k+=n/40;if(k>=n){k=n;clearInterval(iv)}c.textContent=d?k.toFixed(2):Math.round(k)+(n>=3?"+":"")},30)});io.unobserve(s)})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(s){io.observe(s)});
// ===== ACTIVE NAV LINK: highlights the link of the section on screen =====
// active nav
var secs=document.querySelectorAll("section"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)document.querySelectorAll("#lk a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(s){so.observe(s)});
// ===== CUSTOM CURSOR =====
// The dot follows the mouse instantly; the ring follows with easing
// (requestAnimationFrame) and grows over links, buttons and cards.
// cursor
var cu=$("#cur"),cd=$("#cd"),mx=0,my=0,dx=0,dy=0;
document.addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;cu.style.transform="translate("+mx+"px,"+my+"px)"});
(function l(){dx+=(mx-dx)*.15;dy+=(my-dy)*.15;cd.style.transform="translate("+dx+"px,"+dy+"px)";requestAnimationFrame(l)})();
document.addEventListener("mouseover",function(e){cd.classList.toggle("h",!!e.target.closest("a,button,.card,.tag"))});
// ===== GALLERY (moving strip + full-size viewer) =====
// To add a photo: put the file in the images folder and set i, e.g. i:"images/my-photo.jpg".
// Slides with an empty i show the emoji e instead. t = title, d = caption.
var SL=[
{t:"3rd Place – Innovate 2K25",d:"Receiving the certificate with my team · FitMe, among 40+ teams",i:"images/innovate-award.jpg",e:"🥉"},
{t:"Project presentation – Innovate 2K25",d:"Explaining my project to evaluators at the project exhibition",i:"images/innovate-project.jpg",e:"💡"},
{t:"Internship Completion – Greatify",d:"Front-End Developer Intern · 21 Apr – 21 May 2025",i:"images/greatify-internship.jpg",e:"💼"},
{t:"AI Fundamentals – IBM SkillsBuild",d:"Issued 6 Jan 2026 · verifiable on Credly",i:"images/ibm-ai.jpg",e:"📜"},
{t:"Web Development Training – Internshala",d:"8-week training · scored 91% and top performer · May 2024",i:"images/internshala-training.jpg",e:"📜"},
{t:"Web Development Course – Skill India / NSDC",d:"Grade A · Internshala Trainings · May 2024",i:"images/skillindia-webdev.jpg",e:"📜"},
{t:"The Joy of Computing Using Python – NPTEL",d:"IIT Madras · Jul–Oct 2023",i:"images/nptel-python.jpg",e:"📜"},
{t:"Python – GUVI",d:"Certificate of achievement · Feb 2024",i:"images/guvi-python.jpg",e:"📜"},
{t:"Rajya Puraskar Award",d:"The Bharat Scouts and Guides, Tamil Nadu · 2019",i:"images/rajya-puraskar.jpg",e:"🏅"},
{t:"Certificate of Completion – Arjunvision",d:"Arjunvision Tech Solutions, Chennai · Apr 2025",i:"images/arjunvision.jpg",e:"📜"}];
// Build every card twice so the strip can loop forever without a gap
var mt=$("#mt"),mq=$("#mq"),lb=$("#lb"),li=0;
for(var r=0;r<2;r++)SL.forEach(function(s,k){var d=document.createElement("div");d.className="gi";d.tabIndex=0;d.setAttribute("role","button");d.setAttribute("aria-label",s.t);d.dataset.k=k;
d.innerHTML='<img src="'+s.i+'" alt="'+s.t+'" draggable="false"><div class="ov"><b>'+s.t+'</b><span>'+s.d+'</span></div>';mt.appendChild(d)});
// Movement: gx is the strip's x position. Every frame it shifts left by sp pixels,
// and jumps back by one full set of cards (half the strip) so it never ends.
var gx=0,sp=window.matchMedia("(prefers-reduced-motion:reduce)").matches?0:.6,paused=false,drag=false,sx0=0,gx0=0,moved=0;
(function tick(){
if(!paused&&!drag&&!lb.classList.contains("o"))gx-=sp;
var h=mt.children[SL.length]?mt.children[SL.length].offsetLeft:0;
if(h){if(gx<=-h)gx+=h;if(gx>0)gx-=h}
mt.style.transform="translateX("+gx+"px)";requestAnimationFrame(tick)})();
mq.onmouseenter=function(){paused=true};mq.onmouseleave=function(){paused=false};  // pause while hovering
// Drag to move the strip (mouse or touch). "moved" tells a drag apart from a click.
mq.addEventListener("pointerdown",function(e){drag=true;moved=0;sx0=e.clientX;gx0=gx;mq.classList.add("dg")});
window.addEventListener("pointermove",function(e){if(!drag)return;var d=e.clientX-sx0;moved=Math.max(moved,Math.abs(d));gx=gx0+d});
["pointerup","pointercancel"].forEach(function(n){window.addEventListener(n,function(){drag=false;mq.classList.remove("dg")})});
// Viewer: show(k) opens slide k full size with its details; arrows and keys move between slides
function show(k){li=(k+SL.length)%SL.length;var s=SL[li],im=lb.querySelector("img");im.src=s.i;im.alt=s.t;lb.querySelector("b").textContent=s.t;lb.querySelector("span").textContent=s.d;lb.classList.add("o")}
mq.addEventListener("click",function(e){var g=e.target.closest(".gi");if(g&&moved<6)show(+g.dataset.k)});
mt.addEventListener("keydown",function(e){var g=e.target.closest(".gi");if(g&&e.key==="Enter")show(+g.dataset.k)});
lb.onclick=function(e){if(e.target===lb)lb.classList.remove("o")};
lb.querySelector(".lx").onclick=function(){lb.classList.remove("o")};
lb.querySelector(".lp").onclick=function(){show(li-1)};lb.querySelector(".lnx").onclick=function(){show(li+1)};
document.addEventListener("keydown",function(e){if(!lb.classList.contains("o"))return;if(e.key==="Escape")lb.classList.remove("o");if(e.key==="ArrowLeft")show(li-1);if(e.key==="ArrowRight")show(li+1)});

// ===== CONTACT FORM =====
// A static site can't send email by itself, so submitting opens the visitor's
// email app with your address, subject and message filled in (mailto link).
// To send emails directly, connect a service such as Formspree or EmailJS.
// contact form -> opens email
$("#f").onsubmit=function(e){e.preventDefault();var n=$("#fn").value,m=$("#fe").value,b=$("#fm").value;
location.href="mailto:suryaa.vg25@gmail.com?subject="+encodeURIComponent("Portfolio message from "+n)+"&body="+encodeURIComponent(b+"\n\n— "+n+" ("+m+")");
$("#fs").textContent="Opening your email app with the message ready to send."};
// ===== CHATBOT =====
// KB (knowledge base) is a list of [pattern, answer]. The first pattern that
// matches the visitor's question gives the reply. Edit the answers to update the bot.
// chatbot
var KB=[
[/who|about|yourself|introduce|him|suryaa/,"Suryaa V G is a Software Developer and B.Tech IT graduate (CGPA 8.63) from Chennai. He builds web apps with Python, JavaScript and React, adds AI features with the Gemini API, and is currently training as a Generative AI Engineer at Tech Panda."],
[/project|built|work on|portfolio/,"His projects: <b>SmartPlace</b> (AI campus placement portal with TF-IDF/KNN resume matching), <b>AI Call Analysis</b> (Gemini-powered sales call analyzer), <b>Weather App</b> (React + OpenWeather, <a href='https://weatherfully.vercel.app/' target='_blank' rel='noopener' style='color:inherit;text-decoration:underline'>live on Vercel</a>) and <b>FitMe</b> (fitness and diet app, 3rd place at Innovate 2K25)."],
[/skill|tech|stack|language|tool/,"Python, JavaScript, SQL, HTML, CSS, React.js, Tailwind CSS, Generative AI, Gemini API, Prompt Engineering, LLM fundamentals, ML basics, Git, GitHub, Figma, MySQL and Vercel."],
[/intern|experience|greatify|job/,"He was a Front-End Developer Intern at Greatify.ai, Chennai (Apr–May 2025), where he built 3 frontend projects with HTML, CSS, JavaScript, React.js and Tailwind CSS."],
[/educat|college|study|cgpa|degree|school|univers/,"B.Tech in Information Technology at Velammal Institute of Technology, Anna University (2022–2026, CGPA 8.63). HSC at Sri Venkateswara Matriculation Higher Secondary School, 84.16%."],
[/award|achiev|won|prize|certif|place/,"1st place at Pixel Perfect Web Dev Event (DEXTERO 2025), 3rd place at Innovate 2K25 among 40+ teams, Academic Excellence Award, and the Rajya Puraskar Award from the Governor of Tamil Nadu. Certifications include IBM AI Fundamentals, NPTEL Python and GUVI Python."],
[/ai|gemini|genai|generative|llm|prompt/,"He integrates the Gemini API for features like call summaries and sentiment analysis, uses prompt engineering, and is in Generative AI Engineer training at Tech Panda since Jul 2026."],
[/resume|cv/,"You can <a href='"+RES+"' target='_blank' rel='noopener' style='color:inherit;text-decoration:underline'>download his resume here</a>."],
[/contact|email|mail|reach|linkedin|github|hire|phone/,"Email: suryaa.vg25@gmail.com · LinkedIn: linkedin.com/in/suryaa20052501 · GitHub: github.com/suryaa200525. Or use the form in the Contact section."],
[/where|locat|live|chennai/,"He’s based in Ayappakkam, Chennai, India."],
[/hi|hello|hey/,"Hi! Ask me anything about Suryaa: his projects, skills, experience or how to contact him."]];
// Chat helpers: add() prints a message bubble, ans() finds and shows the reply
var ms=$("#ms");
function add(t,c){var d=document.createElement("div");d.className="m "+c;d.innerHTML=t;ms.appendChild(d);ms.scrollTop=ms.scrollHeight}
function ans(q){add(q.replace(/</g,"&lt;"),"u");var a="I can tell you about Suryaa’s projects, skills, internship, education, awards or contact details. Try one of the suggestions below.";q=q.toLowerCase();for(var i=0;i<KB.length;i++)if(KB[i][0].test(q)){a=KB[i][1];break}setTimeout(function(){add(a,"b")},450)}
["Who is he?","What projects has he built?","Skills","Experience","Contact"].forEach(function(q){var b=document.createElement("button");b.textContent=q;b.onclick=function(){ans(q)};$("#qs").appendChild(b)});
$("#cfm").onsubmit=function(e){e.preventDefault();var v=$("#ci").value.trim();if(v){ans(v);$("#ci").value=""}};
// Open/close the chat window. It opens automatically 0.9s after the page loads.
var cw=$("#cw");
function tg(o){cw.classList.toggle("x",!o)}
$("#cf").onclick=function(){tg(cw.classList.contains("x"))};$("#cx").onclick=function(){tg(false)};
add("Hi! I’m Suryaa’s assistant. Ask me who he is, what he has built, or how to reach him.","b");
setTimeout(function(){tg(true)},900);
