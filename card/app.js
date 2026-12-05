(function(){
var S={name:"Ahmed Mahmoud",title:"Sales Manager",co:"Al Nour Company",phone:"+20 100 000 0000",wa:"201000000000",email:"ahmed@example.com",web:"https://example.com",li:"",ig:"example",fb:"",color:"#5bb8e8",tpl:"1",bio:"Focused on sales and building long relationships with clients. 8 years in the Egyptian market.",skills:"Sales, Negotiation, Customer service",cv:"",l1:"Book a meeting",u1:"https://example.com/meet",l2:"",u2:"",l3:"",u3:"",photo:"",showqr:"1"};
var cardId=null,token=null,mode='new';
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function url(u){u=String(u||"").trim();if(!u)return"";if(/^https?:\/\//i.test(u))return u;if(/^[\w.-]+\.[a-z]{2,}/i.test(u))return"https://"+u;return""}
function digits(s){return String(s||"").replace(/\D/g,"")}
function shareUrl(){var b=location.href.split("?")[0].split("#")[0];return cardId?b+"?id="+cardId:b}
function qrSvg(t){try{var q=qrcode(0,"M");q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return""}}
function socials(s){var o="";
 if(digits(s.wa))o+='<a href="https://wa.me/'+digits(s.wa)+'" aria-label="WhatsApp">WA</a>';
 if(url(s.li))o+='<a href="'+esc(url(s.li))+'" aria-label="LinkedIn">in</a>';
 if(String(s.ig||"").replace(/[@\s]/g,""))o+='<a href="https://instagram.com/'+esc(encodeURIComponent(String(s.ig).replace(/[@\s]/g,"")))+'" aria-label="Instagram">IG</a>';
 if(url(s.fb))o+='<a href="'+esc(url(s.fb))+'" aria-label="Facebook">f</a>';
 return o?'<div class="soc">'+o+'</div>':""}
function photoOk(p){return /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p||"")}
function extras(s){var o="";
 if(String(s.bio||"").trim())o+='<div class="abt"><b>About</b>'+esc(s.bio)+'</div>';
 var sk=String(s.skills||"").split(/[,،]/).map(function(x){return x.trim()}).filter(Boolean).slice(0,10);
 if(sk.length)o+='<div class="chips">'+sk.map(function(x){return '<span>'+esc(x)+'</span>'}).join("")+'</div>';
 if(url(s.cv))o+='<a class="lk cv" href="'+esc(url(s.cv))+'"><span>▤</span>Resume (CV)</a>';
 [1,2,3].forEach(function(i){var l=String(s["l"+i]||"").trim(),u=url(s["u"+i]);if(l&&u)o+='<a class="lk" href="'+esc(u)+'"><span>↗</span>'+esc(l)+'</a>'});
 return o}
function card(s,lead){var ini=esc((s.name||"").trim().charAt(0)||"?");var av=photoOk(s.photo)?'<img alt="" src="'+s.photo+'">':ini;
 return '<div class="pcard t'+esc(s.tpl||1)+'" style="--pc:'+esc(s.color)+'"><div class="avatar">'+av+'</div><h3>'+esc(s.name)+'</h3><div class="t">'+esc(s.title)+'</div><div class="co">'+esc(s.co)+'</div>'
 +'<a class="lk" href="tel:'+esc(s.phone)+'"><span>☎</span><bdi>'+esc(s.phone)+'</bdi></a>'
 +(s.email?'<a class="lk" href="mailto:'+esc(s.email)+'"><span>✉</span>'+esc(s.email)+'</a>':'')
 +(url(s.web)?'<a class="lk" href="'+esc(url(s.web))+'"><span>◎</span>'+esc(s.web)+'</a>':'')
 +extras(s)+socials(s)
 +'<button class="lk sv save" type="button">Save to contacts</button>'
 +(String(s.showqr)==="0"?'':'<div class="qrbox" aria-label="QR">'+qrSvg(shareUrl())+'</div>')+'<div class="stripes"></div>'
 +(lead?'<div class="lead-f"><div style="font-size:13px">Send me your details</div><input class="l_name" placeholder="Your name"><input class="l_phone" dir="ltr" placeholder="Your mobile"><input class="l_email" dir="ltr" placeholder="Your email"><input class="l_hp hp" tabindex="-1" autocomplete="off"><button class="lk sv l_send" type="button">Send</button><div class="l_msg" style="font-size:12px;margin-top:4px"></div></div>':'')
 +'</div>'}
function vcf(s){function v(x){return String(x||"").replace(/[\\;,]/g,"\\$&").replace(/\n/g," ")}
 var t="BEGIN:VCARD\r\nVERSION:3.0\r\nFN:"+v(s.name)+"\r\nTITLE:"+v(s.title)+"\r\nORG:"+v(s.co)+"\r\nTEL;TYPE=CELL:"+v(s.phone)+"\r\nEMAIL:"+v(s.email)+(url(s.web)?"\r\nURL:"+url(s.web):"")+"\r\nEND:VCARD\r\n";
 try{var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/vcard;charset=utf-8"}));a.download="contact.vcf";document.body.appendChild(a);a.click();a.remove()}catch(e){}}
function sig(s){var c=esc(s.color==="#f5f2ea"?"#141414":s.color);
 return '<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;font-size:13px;color:#222;direction:ltr"><tr><td style="border-left:3px solid '+c+';padding-left:10px"><div style="font-size:16px;font-weight:bold">'+esc(s.name)+'</div><div style="color:#666">'+esc(s.title)+' | '+esc(s.co)+'</div><div style="margin-top:6px"><a href="tel:'+esc(s.phone)+'" style="color:#222;text-decoration:none">'+esc(s.phone)+'</a>'+(s.email?' | <a href="mailto:'+esc(s.email)+'" style="color:#222">'+esc(s.email)+'</a>':'')+'</div>'+(url(s.web)?'<div><a href="'+esc(url(s.web))+'" style="color:'+c+'">'+esc(s.web)+'</a></div>':'')+'</td></tr></table>'}
function bg(){var c=$("bgc"),x=c.getContext("2d"),W=c.width,H=c.height;
 x.fillStyle="#0b0b0c";x.fillRect(0,0,W,H);
 var g=["#5bb8e8","#1b2a6b","#e0343b"];g.forEach(function(k,i){x.fillStyle=k;x.fillRect(0,i*H/3,18,H/3)});
 x.fillStyle=S.color;x.fillRect(80,300,90,6);
 x.fillStyle="#f5f2ea";x.textBaseline="alphabetic";x.direction="ltr";x.textAlign="left";
 x.font="bold 64px Tahoma,Arial";x.fillText(S.name,80,400);
 x.fillStyle="#9a968c";x.font="34px Tahoma,Arial";x.fillText(S.title,80,455);
 x.fillStyle=S.color;x.font="bold 30px Tahoma,Arial";x.fillText(S.co,80,505);
 x.direction="ltr";x.textAlign="left";x.fillStyle="#f5f2ea";x.font="28px Tahoma,Arial";x.fillText(S.phone,80,570);if(S.email)x.fillText(S.email,80,610);
 try{var q=qrcode(0,"M");q.addData(shareUrl());q.make();var n=q.getModuleCount(),sz=150,m=Math.floor(sz/(n+2));x.fillStyle="#fff";x.fillRect(80,H-250,m*(n+2),m*(n+2));x.fillStyle="#000";for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(q.isDark(r,k))x.fillRect(80+m*(k+1),H-250+m*(r+1),m,m)}catch(e){}}
function render(){var h=card(S,false);$("ph").innerHTML=h;$("ph2").innerHTML=h;$("ph3").innerHTML=card(S,!!cardId);
 document.querySelectorAll(".save").forEach(function(b){b.onclick=function(){vcf(S)}});
 var s=sig(S);$("sigprev").innerHTML=s;$("sigcode").value=s;$("qrbig").innerHTML=qrSvg(shareUrl());bg();bindLead()}
function bindLead(){var b=document.querySelector("#ph3 .l_send");if(!b)return;b.onclick=function(){var r=$("ph3"),g=function(c){return r.querySelector(c).value},m=r.querySelector(".l_msg");
 if(!g(".l_name").trim()||!(g(".l_phone").trim()||g(".l_email").trim())){m.textContent="Enter your name and a mobile or email.";return}
 post({type:"lead",card_id:cardId,name:g(".l_name"),phone:g(".l_phone"),email:g(".l_email"),website_hp:g(".l_hp")}).then(function(j){m.textContent=j.ok?"Your details were sent. Thank you.":"Something went wrong, please try again."}).catch(function(){m.textContent="Connection error."})}}
function post(o){return fetch(API_URL,{method:"POST",body:JSON.stringify(o)}).then(function(r){return r.json()})}
var map={f_name:"name",f_title:"title",f_co:"co",f_phone:"phone",f_wa:"wa",f_email:"email",f_web:"web",f_li:"li",f_ig:"ig",f_fb:"fb",f_tpl:"tpl",f_bio:"bio",f_skills:"skills",f_cv:"cv",f_l1:"l1",f_u1:"u1",f_l2:"l2",f_u2:"u2",f_l3:"l3",f_u3:"u3"};
Object.keys(map).forEach(function(i){var e=$(i);e.value=S[map[i]];e.oninput=e.onchange=function(){S[map[i]]=e.value;if(!token)cardId=null;render()}});
document.querySelectorAll(".sw button").forEach(function(b){b.style.background=b.dataset.c;b.onclick=function(){S.color=b.dataset.c;document.querySelectorAll(".sw button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");render()}});
$("f_cc").oninput=function(e){S.color=e.target.value;document.querySelectorAll(".sw button").forEach(function(x){x.classList.remove("on")});if(!token)cardId=null;render()};
$("f_showqr").onchange=function(e){S.showqr=e.target.checked?"1":"0";render()};
$("f_photo").onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){var c=document.createElement("canvas"),n=160,m=Math.min(im.width,im.height),x=c.getContext("2d");c.width=c.height=n;x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);S.photo=c.toDataURL("image/jpeg",0.8);URL.revokeObjectURL(u);if(!editKey)if(!token)cardId=null;render()};im.onerror=function(){msg("This image is not supported.")};im.src=u};
document.querySelectorAll("#tabs button").forEach(function(b){b.onclick=function(){document.querySelectorAll("#tabs button").forEach(function(x){x.classList.toggle("on",x===b)});document.querySelectorAll(".tp").forEach(function(p){p.classList.toggle("on",p.id===b.dataset.t)})}});
$("tog").onclick=function(){document.body.classList.toggle("light")};
$("sigcopy").onclick=function(){var t=$("sigcode");t.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}$("sigcopy").textContent=ok?"Copied":"Select the code and copy it"};
$("bgdl").onclick=function(){try{var a=document.createElement("a");a.href=$("bgc").toDataURL("image/png");a.download="zoom-background.png";document.body.appendChild(a);a.click();a.remove()}catch(e){}};
var msg=function(t){$("msg").textContent=t;$("amsg").textContent=t};
function payload(){return {name:S.name,title:S.title,company:S.co,phone:S.phone,email:S.email,web:S.web,color:S.color,template:S.tpl,whatsapp:S.wa,linkedin:S.li,instagram:S.ig,facebook:S.fb,bio:S.bio,skills:S.skills,cv:S.cv,links:JSON.stringify([1,2,3].map(function(i){return{l:S['l'+i],u:S['u'+i]}}).filter(function(x){return x.l&&x.u})),photo:S.photo,showqr:S.showqr,website_hp:$("f_hp").value}}
function copyTxt(t,btn){var ta=document.createElement("textarea");ta.value=t;ta.className="hp";document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();btn.textContent=ok?"Copied":"Copy manually"}
function showRes(){var pub=location.href.split("?")[0].split("#")[0]+"?id="+cardId;
 $("res").style.display="block";
 $("res").innerHTML='<div class="note">Your card link (share it and write it to the NFC chip):</div><div class="lnk" dir="ltr">'+esc(pub)+'</div><div class="row" style="margin-top:6px"><button class="btn ghost c1" type="button">Copy</button><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(pub)+'">Share on WhatsApp</a></div>';
 $("res").querySelector(".c1").onclick=function(e){copyTxt(pub,e.target)}}
function store(v){try{if(v)localStorage.setItem("inspity_card",JSON.stringify(v));else localStorage.removeItem("inspity_card")}catch(e){}}
function setMode(m,email){mode=m;
 $("land").style.display=m==="in"?"none":"block";$("build").style.display=m==="in"?"block":"none";$("acct").style.display=m==="in"?"flex":"none";$("btn_new").style.display=m==="new"?"inline-flex":"none";$("newf").style.display=m==="new"?"grid":"none";
 $("t_new").classList.toggle("on",m==="new");$("t_login").classList.toggle("on",m==="login");
 $("btn_login").style.display=m==="login"?"inline-flex":"none";$("forgot").style.display=m==="login"?"inline":"none";$("a_note").style.display=m==="new"?"block":"none";
 $("reg").style.display=m==="login"?"none":"inline-flex";$("reg").textContent=m==="in"?"Save changes":"Create my card";
 if(email)$("acct_email").textContent=email;$("resetbox").style.display="none"}
$("t_new").onclick=function(){setMode("new")};$("t_login").onclick=function(){setMode("login")};
$("forgot").onclick=function(){$("resetbox").style.display="block"};
function pwOk(pw){return String(pw).length>=8}
function enter(j,email){token=j.token;cardId=j.id;store({id:j.id,token:j.token,email:email});setMode("in",email);showRes();render()}
function doReg(){
 if(!API_URL){msg("Demo mode: the Google Sheet connection is not active, nothing was saved.");return}
 if(mode!=="in"){var em0=$("a_email").value.trim();S={name:$("a_name").value.trim(),title:"",co:"",phone:$("a_phone").value.trim(),wa:"",email:em0,web:"",li:"",ig:"",fb:"",color:"#5bb8e8",tpl:"1",bio:"",skills:"",cv:"",photo:"",showqr:"1",l1:"",u1:"",l2:"",u2:"",l3:"",u3:""}}
 if(!S.name.trim()||digits(S.phone).length<7){msg("Enter your name and a valid mobile number.");return}
 if(S.email&&!/^\S+@\S+\.\S+$/.test(S.email)){msg("The card email looks wrong.");return}
 var o=payload();
 if(mode==="in"){o.type="update";o.id=cardId;o.token=token}
 else{var em=$("a_email").value.trim(),pw=$("a_pw").value;
  if(!/^\S+@\S+\.\S+$/.test(em)){msg("Enter a valid account email.");return}
  if(!pwOk(pw)){msg("Password must be at least 8 characters.");return}
  o.type="register";o.login=em;o.password=pw}
 $("reg").disabled=true;$("btn_new").disabled=true;msg("Saving...");
 post(o).then(function(j){$("reg").disabled=false;$("btn_new").disabled=false;
  if(j.ok){if(o.type==="register"){$("a_pw").value="";fill();enter(j,o.login);msg("Account created and card saved.")}else{render();msg("Changes saved.")}}
  else if(j.error==="exists")msg("This email is already registered. Use the Log in tab.");
  else if(j.error==="session"){token=null;store(null);setMode("login");msg("Session expired, please log in again.")}
  else msg("Something went wrong, please try again.")})
 .catch(function(){$("reg").disabled=false;$("btn_new").disabled=false;msg("Connection error.")})}
$("reg").onclick=doReg;$("btn_new").onclick=doReg;
$("h_new").onclick=function(){setMode("new")};$("h_login").onclick=function(){setMode("login")};
$("btn_login").onclick=function(){
 if(!API_URL){msg("Demo mode: the Google Sheet connection is not active.");return}
 var em=$("a_email").value.trim(),pw=$("a_pw").value;if(!em||!pw){msg("Enter your email and password.");return}
 $("btn_login").disabled=true;msg("Logging in...");
 post({type:"login",login:em,password:pw}).then(function(j){$("btn_login").disabled=false;
  if(j.ok){$("a_pw").value="";S=fromCard(j.card);fill();enter(j,em);msg("Welcome back. Edit your card and press Save changes.")}
  else if(j.error==="locked")msg("Too many wrong attempts. Wait 15 minutes and try again.");
  else msg("Wrong email or password.")}).catch(function(){$("btn_login").disabled=false;msg("Connection error.")})};
$("logout").onclick=function(){var t=token,i=cardId;if(API_URL&&t)post({type:"logout",id:i,token:t}).catch(function(){});token=null;cardId=null;store(null);location.reload()};
$("r_send").onclick=function(){var em=$("a_email").value.trim();if(!API_URL||!em){msg("Enter the account email first.");return}
 post({type:"reset_request",login:em}).then(function(){msg("If the email is registered, a 6-digit code was sent to it (valid for 15 minutes).")}).catch(function(){msg("Connection error.")})};
$("r_ok").onclick=function(){var em=$("a_email").value.trim(),c=$("r_code").value.trim(),pw=$("r_pw").value;if(!pwOk(pw)){msg("The new password must be at least 8 characters.");return}
 post({type:"reset_confirm",login:em,code:c,password:pw}).then(function(j){if(j.ok){$("r_pw").value="";$("r_code").value="";$("resetbox").style.display="none";msg("Password changed. Log in with it.")}else msg("The code is wrong or expired.")}).catch(function(){msg("Connection error.")})};
$("cp_ok").onclick=function(){var pw=$("cp_pw").value;if(!pwOk(pw)){msg("The new password must be at least 8 characters.");return}
 post({type:"change_password",id:cardId,token:token,password:pw}).then(function(j){$("cp_pw").value="";msg(j.ok?"Password changed.":"Something went wrong, log in again and retry.")}).catch(function(){msg("Connection error.")})};
$("qrdl").onclick=function(){try{var s=qrSvg(shareUrl()).replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"image/svg+xml"}));a.download="card-qr.svg";document.body.appendChild(a);a.click();a.remove()}catch(e){}};
function fill(){Object.keys(map).forEach(function(i){$(i).value=S[map[i]]||""});$("f_cc").value=/^#[0-9a-f]{6}$/i.test(S.color)?S.color:"#5bb8e8";$("f_showqr").checked=String(S.showqr)!=="0"}
function fromCard(c){var o={name:c.name,title:c.title,co:c.co,phone:c.phone,wa:c.whatsapp,email:c.email,web:c.web,li:c.linkedin,ig:c.instagram,fb:c.facebook,color:(c.color&&c.color.toLowerCase()!=="#e8ff3a"?c.color:"#5bb8e8"),tpl:String(c.template||"1"),bio:c.bio||"",skills:c.skills||"",cv:c.cv||"",photo:c.photo||"",showqr:String(c.showqr)==="0"?"0":"1",l1:"",u1:"",l2:"",u2:"",l3:"",u3:""};try{JSON.parse(c.links||"[]").slice(0,3).forEach(function(x,i){o["l"+(i+1)]=x.l;o["u"+(i+1)]=x.u})}catch(e){}return o}
var F=[["A real QR code for every card","HiHello, Blinq, Popl, Linq","Free"],["Save to contacts (vCard)","All of them","Free"],["Several card styles","HiHello, Blinq","Free"],["WhatsApp, LinkedIn, Instagram and Facebook links","All of them","Free"],["Visitors can send you their details (lead capture)","Popl, Linq, Blinq","Free with Google Sheets"],["View counter for every card","Popl, Blinq","Free with Google Sheets"],["Ready-made email signature","HiHello","Free"],["Zoom/Teams background","HiHello","Free"],["About, skills, extra links and photo (full customisation)","Linq, Blinq, HiHello","Free"],["Email and password account to edit your card any time","All of them","Free with Google Sheets"],["CV link","HiHello, Popl","Free (Drive link)"],["Printed NFC card with your design","Popl, Linq","From Inspity"]];
$("feat").innerHTML=F.map(function(f){return '<div class="cell"><h4>'+esc(f[0])+'</h4><p>Taken from: '+esc(f[1])+'</p><span class="tag">'+esc(f[2])+'</span></div>'}).join("");
render();
var qid=new URLSearchParams(location.search).get("id");
if(qid&&API_URL){$("all").style.display="none";$("only").style.display="block";cardId=qid;
 fetch(API_URL+"?id="+encodeURIComponent(qid)).then(function(r){return r.json()}).then(function(j){
  if(j.ok){S=fromCard(j.card);document.title=(S.name||"")+" | Inspity NFC";render()}
  else $("ph3").innerHTML='<p style="text-align:center">Card not found.</p>'})
 .catch(function(){$("ph3").innerHTML='<p style="text-align:center">Could not load the card.</p>'})}
else if(API_URL){var sv=null;try{sv=JSON.parse(localStorage.getItem("inspity_card")||"null")}catch(e){}
 if(sv&&sv.id&&sv.token)post({type:"me",id:sv.id,token:sv.token}).then(function(j){if(j.ok){S=fromCard(j.card);fill();token=sv.token;cardId=sv.id;setMode("in",sv.email||"");showRes();render()}else store(null)}).catch(function(){})}
setMode("new");
})();
