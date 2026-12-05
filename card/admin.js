var T=null;try{T=sessionStorage.getItem("adm")}catch(e){}
function $(i){return document.getElementById(i)}
function post(o){o.token=T;return fetch(API_URL,{method:"POST",body:JSON.stringify(o)}).then(function(r){return r.json()})}
function msg(t,e){$("m").textContent=t;$("m").className=e?"mt err":"mt"}
function el(t,x){var e=document.createElement(t);if(x!=null)e.textContent=x;return e}
function dt(n){var d=new Date(n);return isNaN(d)?"":d.toLocaleDateString("ar-EG")+" "+d.toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})}
$("tog").onclick=function(){document.body.classList.toggle("light")};
$("sendc").onclick=function(){msg("بيتبعت...");post({type:"admin_code"}).then(function(){$("cbox").style.display="block";msg("اتبعت الكود لإيميل المالك. صالح 10 دقايق.")}).catch(function(){msg("حصل خطأ",1)})};
$("go").onclick=function(){post({type:"admin_login",code:$("code").value.trim()}).then(function(j){if(j.ok){T=j.token;try{sessionStorage.setItem("adm",T)}catch(e){}show()}else msg(j.error==="locked"?"محاولات كتير، استنى 15 دقيقة":"الكود غلط أو انتهى",1)}).catch(function(){msg("حصل خطأ",1)})};
$("out").onclick=function(){post({type:"admin_logout"}).then(function(){try{sessionStorage.removeItem("adm")}catch(e){}location.reload()})};
$("ref").onclick=function(){show()};
function show(){post({type:"admin_stats"}).then(function(j){
 if(!j.ok){try{sessionStorage.removeItem("adm")}catch(e){}T=null;$("login").style.display="block";$("dash").style.display="none";return}
 $("login").style.display="none";$("dash").style.display="block";
 var s=j.stats,box=$("stats");box.textContent="";
 [["إجمالي الكروت",s.cards],["جداد آخر 7 أيام",s.new7],["مخفية",s.hidden],["المشاهدات",s.views],["زوار تركوا بيانات",s.leads]].forEach(function(p){var d=el("div");d.className="st";d.appendChild(el("b",p[1]));d.appendChild(el("span",p[0]));box.appendChild(d)});
 var ct=$("ct");ct.textContent="";var h=el("tr");["الاسم","الشركة","موبايل","إيميل الدخول","تاريخ","مشاهدات","الحالة",""].forEach(function(x){h.appendChild(el("th",x))});ct.appendChild(h);
 j.cards.forEach(function(c){var r=el("tr");[c.name+(c.title?" - "+c.title:""),c.company,c.phone,c.login,dt(c.created),c.views,c.status==="hidden"?"مخفي":"ظاهر"].forEach(function(x){r.appendChild(el("td",x))});
  var a=el("td");var lk=el("a","فتح");lk.href="./?id="+encodeURIComponent(c.id);lk.target="_blank";lk.className="btn sm";a.appendChild(lk);
  var hb=el("button",c.status==="hidden"?"إظهار":"إخفاء");hb.type="button";hb.className="btn sm";hb.onclick=function(){post({type:"admin_hide",id:c.id,hidden:c.status!=="hidden"}).then(show)};a.appendChild(hb);
  var db=el("button","مسح");db.type="button";db.className="btn sm";db.onclick=function(){if(confirm("مسح كارت "+c.name+" نهائيا؟ مفيش رجوع.")&&confirm("متأكد؟"))post({type:"admin_delete",id:c.id}).then(show)};a.appendChild(db);
  r.appendChild(a);ct.appendChild(r)});
 var lt=$("lt");lt.textContent="";var h2=el("tr");["الاسم","موبايل","إيميل","ملاحظة","كارت","تاريخ"].forEach(function(x){h2.appendChild(el("th",x))});lt.appendChild(h2);
 j.leads.forEach(function(l){var r=el("tr");[l.name,l.phone,l.email,l.note,l.card_id,dt(l.created)].forEach(function(x){r.appendChild(el("td",x))});lt.appendChild(r)});
}).catch(function(){})}
if(T)show();
