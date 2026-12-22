/* ============================================================
   מעדניית שם טוב — שיפורי נגישות לקוראי מסך ולמקלדת (אירועים)
   תפריט הנגישות + כפתור השפה מגיעים מהמנוע המשותף (i18n-a11y.js).
   כאן רק: סימון "נבחר" (aria-pressed), הודעות חיות, תפקידי דיאלוג
   לחלונות התמונה/התודה, תוויות לכפתורי הכמות, וסגירת Esc לחלונות האתר.
   ============================================================ */
(function(){
function ui(k, def){ try{ var l=(window.I18N&&window.I18N.lang)||"he"; var u=window.SITE&&window.SITE[l]&&window.SITE[l].ui; return (u&&u[k]!=null)?u[k]:def; }catch(e){ return def; } }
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
  var less=ui("less","פחות"), more=ui("more","עוד");
  Array.prototype.forEach.call(document.querySelectorAll(".qrow"),function(r){
    var tx=r.querySelector(".tx"), n=r.querySelector(".n"); if(!tx) return;
    var name=(tx.firstChild && tx.firstChild.nodeValue || "").trim();
    var bs=r.querySelectorAll(".qty button");
    if(bs[0]) setA(bs[0],"aria-label",less+" — "+name);
    if(bs[1]) setA(bs[1],"aria-label",more+" — "+name);
    if(n){ setA(n,"aria-live","polite"); }
  });
}

var lb=document.getElementById("lightbox"), lbFrom=null;
if(lb){ setA(lb,"role","dialog"); setA(lb,"aria-modal","true"); setA(lb,"aria-label",ui("galZoom","הגדלת תמונה")); }
var dn=document.getElementById("done"), dnFrom=null;
if(dn){ setA(dn,"role","dialog"); setA(dn,"aria-modal","true"); var h2=dn.querySelector("h2"); if(h2){ if(!h2.id) h2.id="doneH2"; h2.tabIndex=-1; setA(dn,"aria-labelledby",h2.id); } }
var lbWas=false, dnWas=false;
function dialogs(){
  if(lb){ var on=lb.classList.contains("on");
    setA(lb,"aria-hidden", on?"false":"true");
    setA(lb,"aria-label",ui("galZoom","הגדלת תמונה"));
    if(on && !lbWas){ lbFrom=document.activeElement; var c=document.getElementById("lbClose"); if(c) c.focus(); }
    if(!on && lbWas && lbFrom && lbFrom.focus) lbFrom.focus();
    lbWas=on; }
  if(dn){ var o=!dn.hidden;
    if(o && !dnWas){ dnFrom=document.activeElement; var tt=document.getElementById("doneH2"); if(tt) tt.focus(); }
    if(!o && dnWas && dnFrom && dnFrom.focus) dnFrom.focus();
    dnWas=o; }
}

/* Esc סוגר חלונות של האתר (תפריט הנגישות/ההצהרה מטופלים במנוע) */
document.addEventListener("keydown",function(e){
  if(e.key!=="Escape"&&e.key!=="Esc") return;
  if(lb && lb.classList.contains("on")){ lb.classList.remove("on"); return; }
  var d=document.getElementById("done"); if(d && !d.hidden){ var c=document.getElementById("doneClose"); if(c) c.click(); return; }
  var bp=document.getElementById("ebPanel"); if(bp && !bp.hidden){ var x=document.getElementById("ebClose"); if(x) x.click(); var bb=document.getElementById("ebBubble"); if(bb) bb.focus(); }
});

var raf=0;
function later(){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0; enhance(); dialogs(); }); }
enhance(); dialogs();
if(window.MutationObserver) new MutationObserver(later).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"]});
/* רענון תוויות בעת החלפת שפה */
if(window.I18N && window.I18N.onChange) window.I18N.onChange(function(){ later(); });
})();
