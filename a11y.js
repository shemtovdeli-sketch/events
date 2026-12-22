/* ============================================================
   מעדניית שם טוב — נגישות (ת״י 5568, רמה AA)
   • תפריט נגישות: הגדלת טקסט, ניגודיות גבוהה, הדגשת קישורים,
     גופן קריא, עצירת אנימציות, איפוס. נשמר בין ביקורים.
   • שיפורים לקוראי מסך ולמקלדת: סימון "נבחר", הודעות חיות,
     חלונות קופצים עם Esc והחזרת פוקוס.
   ============================================================ */
(function(){
var T=function(s){ return window.L ? window.L(s) : s; };
var KEY="shemtov_a11y_v1", S={}, H=document.documentElement;
try{ S=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; }catch(e){ S={}; }

var OPTS=[
  {k:"zoom",     t:"הגדלת טקסט"},
  {k:"contrast", t:"ניגודיות גבוהה"},
  {k:"links",    t:"הדגשת קישורים"},
  {k:"font",     t:"גופן קריא"},
  {k:"still",    t:"עצירת אנימציות"}
];
var ICON='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2.2" fill="currentColor"/><path fill="currentColor" d="M21.2 7.3c-2.8.8-6 1.2-9.2 1.2s-6.4-.4-9.2-1.2l-.5 2c2.1.6 4.3.9 6.6 1.1v3.4L6.8 21.6l2 .6 2.4-6.9h1.6l2.4 6.9 2-.6-2.1-7.8v-3.4c2.3-.2 4.5-.5 6.6-1.1z"/></svg>';

function apply(){
  H.classList.toggle("a11y-zoom1", S.zoom===1);
  H.classList.toggle("a11y-zoom2", S.zoom===2);
  ["contrast","links","font","still"].forEach(function(k){ H.classList.toggle("a11y-"+k, !!S[k]); });
  try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){}
  if(panel) sync();
}
apply();

/* ---------- הכפתור והתפריט ---------- */
var btn=document.createElement("button");
btn.type="button"; btn.id="a11yBtn"; btn.className="a11y-btn";
btn.setAttribute("aria-label", T("תפריט נגישות"));
btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-controls","a11yPanel");
btn.innerHTML=ICON;

var panel=document.createElement("div");
panel.id="a11yPanel"; panel.className="a11y-panel"; panel.hidden=true;
panel.setAttribute("role","dialog"); panel.setAttribute("aria-labelledby","a11yTitle");
panel.innerHTML=
  '<div class="a11y-h"><b id="a11yTitle">'+T("נגישות")+'</b>'+
  '<button type="button" class="a11y-x" id="a11yClose" aria-label="'+T("סגירת תפריט הנגישות")+'">×</button></div>'+
  OPTS.map(function(o){ return '<button type="button" class="a11y-o" data-k="'+o.k+'" aria-pressed="false"><span>'+T(o.t)+'</span><span class="a11y-st" aria-hidden="true"></span></button>'; }).join("")+
  '<button type="button" class="a11y-o a11y-reset" data-k="reset"><span>'+T("איפוס הגדרות")+'</span></button>'+
  '<a class="a11y-link" href="accessibility.html">'+T("הצהרת נגישות")+'</a>';

document.body.appendChild(btn);
document.body.appendChild(panel);

function sync(){
  Array.prototype.forEach.call(panel.querySelectorAll(".a11y-o[data-k]"),function(b){
    var k=b.dataset.k; if(k==="reset") return;
    var on = k==="zoom" ? !!S.zoom : !!S[k];
    b.setAttribute("aria-pressed", on?"true":"false");
    b.classList.toggle("on", on);
    var st=b.querySelector(".a11y-st");
    if(st) st.textContent = k==="zoom" ? (S.zoom===1?"115%":S.zoom===2?"130%":"") : (on?"✓":"");
  });
}
sync();

var lastFocus=null;
function openP(){ lastFocus=document.activeElement; panel.hidden=false; btn.setAttribute("aria-expanded","true"); var f=panel.querySelector(".a11y-o"); if(f) f.focus(); }
function closeP(back){ panel.hidden=true; btn.setAttribute("aria-expanded","false"); if(back!==false) btn.focus(); }
btn.addEventListener("click",function(){ panel.hidden?openP():closeP(); });
document.getElementById("a11yClose").addEventListener("click",function(){ closeP(); });
panel.addEventListener("click",function(e){
  var b=e.target.closest(".a11y-o"); if(!b) return;
  var k=b.dataset.k;
  if(k==="reset") S={};
  else if(k==="zoom") S.zoom=((S.zoom||0)+1)%3;
  else S[k]=!S[k];
  apply();
});
document.addEventListener("click",function(e){ if(!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) closeP(false); });

/* ---------- Esc סוגר כל חלון פתוח ---------- */
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape") return;
  if(!panel.hidden){ closeP(); return; }
  var lb=document.getElementById("lightbox"); if(lb && lb.classList.contains("on")){ lb.classList.remove("on"); return; }
  var dn=document.getElementById("done"); if(dn && !dn.hidden){ var c=document.getElementById("doneClose"); if(c) c.click(); return; }
  var bp=document.getElementById("ebPanel"); if(bp && !bp.hidden){ var x=document.getElementById("ebClose"); if(x) x.click(); var bb=document.getElementById("ebBubble"); if(bb) bb.focus(); }
});

/* ---------- שיפורים לקוראי מסך ---------- */
function setA(el,k,v){ if(el && el.getAttribute(k)!==v) el.setAttribute(k,v); }
var SEL=".opt-i, .chip, .seg button, .pkg, .qrow";
function enhance(){
  Array.prototype.forEach.call(document.querySelectorAll(SEL),function(el){
    if(el.classList.contains("qrow")) return;
    setA(el,"aria-pressed", el.classList.contains("on")?"true":"false");
  });
  Array.prototype.forEach.call(document.querySelectorAll(".over-note"),function(el){ setA(el,"role","status"); });
  ["guestHint","timeHint","areaHint","drinkHint"].forEach(function(id){ setA(document.getElementById(id),"aria-live","polite"); });
  setA(document.getElementById("errbox"),"role","alert");
  var eb=document.getElementById("ebBody"); if(eb){ setA(eb,"role","log"); setA(eb,"aria-live","polite"); }
  Array.prototype.forEach.call(document.querySelectorAll(".opt-i .box, .tpill svg, .stars, .domino, .hero-scrim, .hero-photo"),function(el){ setA(el,"aria-hidden","true"); });
  /* כמויות: הכפתורים אומרים גם על איזו מנה מדובר */
  Array.prototype.forEach.call(document.querySelectorAll(".qrow"),function(r){
    var tx=r.querySelector(".tx"), n=r.querySelector(".n"); if(!tx) return;
    var name=(tx.firstChild && tx.firstChild.nodeValue || "").trim();
    var bs=r.querySelectorAll(".qty button");
    if(bs[0]) setA(bs[0],"aria-label",T("פחות")+" — "+name);
    if(bs[1]) setA(bs[1],"aria-label",T("עוד")+" — "+name);
    if(n){ setA(n,"aria-live","polite"); }
  });
}

/* חלון התמונה המוגדלת וחלון התודה */
var lb=document.getElementById("lightbox"), lbFrom=null;
if(lb){ setA(lb,"role","dialog"); setA(lb,"aria-modal","true"); setA(lb,"aria-label",T("הגדלת תמונה")); }
var dn=document.getElementById("done"), dnFrom=null;
if(dn){ setA(dn,"role","dialog"); setA(dn,"aria-modal","true"); var h2=dn.querySelector("h2"); if(h2){ h2.id="doneTitle"; h2.tabIndex=-1; setA(dn,"aria-labelledby","doneTitle"); } }
var lbWas=false, dnWas=false;
function dialogs(){
  if(lb){ var on=lb.classList.contains("on");
    setA(lb,"aria-hidden", on?"false":"true");
    if(on && !lbWas){ lbFrom=document.activeElement; var c=document.getElementById("lbClose"); if(c) c.focus(); }
    if(!on && lbWas && lbFrom && lbFrom.focus) lbFrom.focus();
    lbWas=on; }
  if(dn){ var o=!dn.hidden;
    if(o && !dnWas){ dnFrom=document.activeElement; var t=document.getElementById("doneTitle"); if(t) t.focus(); }
    if(!o && dnWas && dnFrom && dnFrom.focus) dnFrom.focus();
    dnWas=o; }
}

var raf=0;
function later(){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0; enhance(); dialogs(); }); }
enhance(); dialogs();
if(window.MutationObserver) new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"]});
})();
