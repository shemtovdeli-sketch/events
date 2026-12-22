/* מעדניית שם טוב — דף הזמנת אירוע (מחיר סופי). התוכן ב-events-content.js.
   דו-לשוני: E = window.SITE[I18N.lang]. המצב (st) ניטרלי לשפה (אינדקסים/מפתחות). */
(function(){
function loadSite(){ var l=(window.I18N&&window.I18N.lang)||"he"; return (window.SITE&&window.SITE[l])||window.EV; }
var E = loadSite();
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function t(k){ return (E.ui&&E.ui[k]!=null)?E.ui[k]:k; }
function fill(str,o){ o=o||{}; return String(str).replace(/\{(\w+)\}/g,function(_,k){ return o[k]!=null?o[k]:""; }); }
function isEn(){ return (window.I18N&&window.I18N.lang)==="en"; }
function fmt(n){ var v=Math.round(n*10)/10; return isEn() ? "\u20aa"+v.toLocaleString("en-US") : v.toLocaleString("he-IL")+" \u20aa"; }
function money(n){ return isEn() ? "\u20aa"+n : n+" \u20aa"; }
function plusMoney(n){ return "(+"+money(n)+")"; }
var CHECK='<svg viewBox="0 0 24 24"><path d="M9.5 16.6 5 12.1l1.4-1.4 3.1 3.1 8.1-8.1L19 7.1z"/></svg>';
var STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.7 4.6 5.2 1-3.6 3.8.7 5.2-5-2.3-5 2.3.7-5.2L4.1 8.1l5.2-1z"/></svg>';
function img(name){ return name ? "https://shemtov-deli.netlify.app/assets/menu/"+name+".jpg" : null; }
function waUrl(text){ return "https://wa.me/"+E.contact.whatsapp+"?text="+encodeURIComponent(text); }
function find(list,id){ for(var i=0;i<(list||[]).length;i++) if(list[i].id===id) return list[i]; return null; }
function setText(id,v){ var el=document.getElementById(id); if(el) el.textContent=v; }

/* ---------- מצב (ניטרלי לשפה) ----------
   type = אינדקס ל-eventTypes · delivery = "del"/"pick" · memula/drinkTypes = אינדקסים
   wine = מפתח "seriesId:typeIndex" · services[id] = אינדקס לאפשרות */
var st = {
  type:null, delivery:"del", area:null, pkg:"base",
  salads:[], mains:[], memula:[], sides:[], roll:"regular",
  fish:"no", fishItems:[],
  specials:{}, desserts:{}, kos:false,
  drinks:false, drinkTypes:[], wine:{}, services:{}
};

/* ---------- חלקים סטטיים בשפה (טקסט מוטבע) ---------- */
function fillStatic(){
  document.title = t("docTitle");
  setText("navBasad", t("navBasad"));
  setText("navLink", t("navLink"));
  var navLinkA=$("#navLink"); if(navLinkA && navLinkA.tagName==="A"){ navLinkA.setAttribute("aria-label", t("navLink")); }
  setText("ncT", t("navCtaTitle"));
  var ncS=$("#ncS"); if(ncS) ncS.innerHTML = fill(esc(t("navCtaSub")), { p:'<span id="navPrice">'+E.pkg.price+'</span>' });
  var cta=$(".nav-cta"); if(cta) cta.setAttribute("aria-label", t("navCtaTitle"));

  setText("heroEyebrow", t("heroEyebrow"));
  var hb=$("#heroBadatzImg"); if(hb) hb.alt=t("heroBadatz");
  var hl=$("#heroLogoImg"); if(hl) hl.alt=t("heroLogoAlt");
  setText("heroSub", t("heroSub"));
  setText("heroPriceL1", t("heroPriceLabel1"));
  setText("heroPriceL2", t("heroPriceLabel2"));
  var ha=$("#heroAll"); if(ha) ha.innerHTML=fill(t("heroAll"), { p:(find(E.packages,"all")||{price:92}).price });
  setText("heroCtaBtn", t("heroCta"));
  var hw=$("#heroWa"); if(hw) hw.textContent=t("heroWa");

  setText("howEyebrow", t("howEyebrow"));
  setText("howTitle", t("howTitle"));
  var steps=$("#steps");
  if(steps) steps.innerHTML=[1,2,3].map(function(i){
    return '<li><span class="num">'+i+'</span><h3>'+esc(t("step"+i+"t"))+'</h3><p>'+esc(t("step"+i+"d"))+'</p></li>';
  }).join("");

  setText("galEyebrow", t("galEyebrow"));
  setText("galTitle", t("galTitle"));
  setText("quoteEyebrow", t("quoteEyebrow"));
  setText("quoteTitle", t("quoteTitle"));
  setText("quoteLead", t("quoteLead"));

  [1,2,3,4].forEach(function(i){ var el=$("#legend"+i); if(el) el.innerHTML='<span class="bn">'+i+'</span>'+esc(t("legend"+i)); });
  setText("lbl-type", t("lblType"));
  setText("lblDate", t("lblDate"));
  setText("lbl-del", t("lblDel"));
  setText("lbl-area", t("lblArea"));
  setText("lblLoc", t("lblLoc"));
  var floc=$("#f-loc"); if(floc) floc.placeholder=t("phLoc");
  setText("lblNotes", t("lblNotes"));
  var fnotes=$("#f-notes"); if(fnotes) fnotes.placeholder=t("phNotes");
  setText("lblName", t("lblName"));
  setText("lblPhone", t("lblPhone"));
  var fphone=$("#f-phone"); if(fphone) fphone.placeholder=t("phPhone");
  var lblEmail=$("#lblEmail"); if(lblEmail) lblEmail.innerHTML=esc(t("lblEmail"))+' <span class="opt">'+esc(t("emailOpt"))+'</span>';
  var sb=$("#sendBtn"); if(sb) sb.textContent=t("sendBtn");
  var sbtn=$("#sbBtn"); if(sbtn) sbtn.textContent=t("sbBtn");
  setText("fine", t("fine"));
  setText("lbl-fish", t("fishQ"));

  /* מקטע משלוח/איסוף — כפתורים ניטרליים */
  var del=$("#delivery");
  if(del) del.innerHTML='<button type="button" data-v="del">'+esc(t("segDelivery"))+'</button>'+
    '<button type="button" data-v="pick">'+esc(t("segPickup"))+'</button>';
  var fc=$("#fishCourse");
  if(fc) fc.innerHTML='<button type="button" data-v="no">'+esc(t("segFishNo"))+'</button>'+
    '<button type="button" data-v="yes">'+esc(t("segFishYes"))+'</button>';
  setText("pickupHint", t("pickupHint"));

  /* כפתורי מספר סועדים — תוויות קורא-מסך */
  var gl={ "-5":"guestsLess5","-1":"guestsLess1","1":"guestsMore1","5":"guestsMore5" };
  $$(".gbtn").forEach(function(b){ var k=gl[b.dataset.d]; if(k) b.setAttribute("aria-label", t(k)); });

  /* מסך תודה + לייטבוקס */
  setText("doneH2", t("doneTitle"));
  var dw=$("#doneWa"); if(dw) dw.textContent=t("doneWa");
  var dc=$("#doneCopy"); if(dc) dc.textContent=t("doneCopy");
  var dcl=$("#doneClose"); if(dcl) dcl.textContent=t("doneClose");
  var lbc=$("#lbClose"); if(lbc) lbc.setAttribute("aria-label", t("lbClose"));
}

/* ---------- חלקים נבנים ---------- */
function renderStatic(){
  setText("heroPrice", money(E.pkg.price));
  var np=$("#navPrice"); if(np) np.textContent = E.pkg.price;
  $("#heroInc").innerHTML = E.pkg.includes.map(function(x){ return "<span>"+CHECK+esc(x)+"</span>"; }).join("");
  $("#heroWa").href = waUrl(t("heroWaMsg"));
  $("#trust").innerHTML =
    '<span class="tpill">'+STAR+esc(fill(t("trustReviews"),{rating:E.reviews.rating,count:E.reviews.count}))+'</span>'+
    '<span class="tpill">'+STAR+esc(t("trustKosher"))+'</span>'+
    '<span class="tpill">'+STAR+esc(t("trustHandmade"))+'</span>'+
    '<span class="tpill">'+STAR+esc(t("trustHome"))+'</span>'+
    '<span class="tpill">'+STAR+esc(t("trustNoPowder"))+'</span>'+
    '<span class="tpill">'+STAR+esc(fill(t("trustMin"),{min:E.pkg.minGuests}))+'</span>';
  $("#gallery").innerHTML = E.gallery.map(function(g,i){
    return '<button type="button" data-i="'+i+'" aria-label="'+esc(t("galZoom"))+'"><img src="'+g+'" alt="'+esc(t("galAlt"))+'" loading="lazy"></button>'; }).join("");
  $$("#gallery button").forEach(function(b){ b.onclick=function(){ $("#lbImg").src=E.gallery[+b.dataset.i]; $("#lightbox").classList.add("on"); }; });
  $("#lbClose").onclick=function(){ $("#lightbox").classList.remove("on"); };
  $("#lightbox").onclick=function(e){ if(e.target.id==="lightbox") $("#lightbox").classList.remove("on"); };

  var R=E.reviews, stars=""; for(var i=0;i<5;i++) stars+=STAR;
  $("#reviewsWrap").innerHTML='<div class="sec-head"><div class="eyebrow">'+esc(t("reviewsEyebrow"))+'</div><h2>'+esc(t("reviewsTitle"))+'</h2><div class="swash"></div></div>'+
    '<div class="rv-top"><span class="rv-score">'+R.rating+'</span><div><div class="stars">'+stars+'</div><div class="rv-count">'+esc(fill(t("reviewsCount"),{count:R.count}))+'</div></div></div>'+
    '<div class="rv-list">'+R.list.map(function(r){ return '<div class="rv"><p>'+esc(r.text)+'</p><div class="who">— '+esc(r.name)+'</div></div>'; }).join("")+'</div>'+
    '<a class="rv-link" href="'+R.url+'" target="_blank" rel="noopener">'+esc(t("reviewsLink"))+'</a>';

  $("#notes").innerHTML = E.notes.concat([E.allergyNote]).map(function(n){ return '<li>'+CHECK+esc(n)+'</li>'; }).join("");
  $("#allergyNote").textContent = E.allergyNote;
  var waH=waUrl(t("waHello"));
  $("#footRow").innerHTML = '<span>'+esc(E.contact.address)+'</span><span>'+esc(t("footTel"))+' <a href="tel:'+E.contact.phone+'">'+E.contact.phone+'</a></span>'+
    '<a href="'+waH+'" target="_blank" rel="noopener">'+esc(t("footWa"))+' '+E.contact.whatsappDisplay+'</a><a href="'+E.contact.mainSite+'">'+esc(E.contact.mainSiteLabel)+'</a>';
  var fs=$("#footStmtLink"); if(fs){ fs.textContent=t("footStmt"); fs.onclick=function(e){ if(window.I18N&&window.I18N.openStatement){ e.preventDefault(); window.I18N.openStatement(); } }; }

  renderPackages();
  $("#fishSub").textContent = fill(t("fishSub"), { add:E.fishCourse.add, salmon:E.fishCourse.salmonAdd, note:E.fishCourse.note });

  $("#eventTypes").innerHTML = E.eventTypes.map(function(tp,i){ return '<button type="button" class="chip" data-v="'+i+'">'+esc(tp)+'</button>'; }).join("");
  $$("#eventTypes .chip").forEach(function(c){ c.onclick=function(){
    var i=+c.dataset.v; st.type = (st.type===i)?null:i;
    $$("#eventTypes .chip").forEach(function(x){ x.classList.toggle("on", +x.dataset.v===st.type); }); save(); }; });

  $("#areas").innerHTML = E.delivery.map(function(a){ return '<button type="button" class="chip" data-v="'+a.id+'">'+esc(a.n)+(a.fee?' · '+money(a.fee):'')+'</button>'; }).join("");
  $$("#areas .chip").forEach(function(c){ c.onclick=function(){ st.area=c.dataset.v; update(); }; });

  segInit("#delivery", function(v){ st.delivery=v; applyDelivery(); update(); });
  segInit("#fishCourse", function(v){ st.fish=v; $("#fishPick").hidden=(v!=="yes"); update(); });

  $$(".gbtn").forEach(function(b){ b.onclick=function(){ var i=$("#f-guests"); i.value=Math.max(1,(parseInt(i.value,10)||0)+parseInt(b.dataset.d,10)); update(); }; });
  $("#f-guests").addEventListener("input", update);
  var d=new Date(); $("#f-date").min = d.toISOString().slice(0,10);
  $("#f-date").addEventListener("input", function(){ buildTimes(); save(); update(); });
  buildTimes();
}
function segInit(sel, cb){
  $$(sel+" button").forEach(function(b){ b.onclick=function(){
    $$(sel+" button").forEach(function(x){ x.classList.toggle("on", x===b); }); cb(b.dataset.v); }; });
}
function segSet(sel, v){ $$(sel+" button").forEach(function(x){ x.classList.toggle("on", x.dataset.v===v); }); }
function isPickup(){ return st.delivery==="pick"; }
function applyDelivery(){
  $("#locField").hidden = isPickup(); $("#pickupHint").hidden = !isPickup();
  $("#timeLabel").textContent = isPickup() ? t("lblTimePickup") : t("lblTime");
}

/* ---------- שעות ---------- */
function mins(x){ var p=x.split(":"); return (+p[0])*60+(+p[1]); }
function hhmm(m){ return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2); }
function dayOf(){ var v=$("#f-date").value; if(!v) return -1; var p=v.split("-"); return new Date(+p[0],+p[1]-1,+p[2]).getDay(); }
function buildTimes(){
  var H=E.hours, sel=$("#f-time"), cur=sel.value, day=dayOf(), hint=$("#timeHint");
  var to = day===5 ? mins(H.fridayTo) : mins(H.to);
  var o='<option value="">'+esc(t("timePlaceholder"))+'</option>';
  if(day!==6) for(var m=mins(H.from); m<=to; m+=H.step) o+='<option value="'+hhmm(m)+'">'+hhmm(m)+'</option>';
  sel.innerHTML=o;
  if(cur && $('option[value="'+cur+'"]',sel)) sel.value=cur;
  hint.textContent = day===6 ? t("timeSat") : (day===5 ? fill(t("timeFri"),{to:H.fridayTo}) : fill(t("timeBetween"),{from:H.from,to:H.to}));
  hint.classList.toggle("warn", day===6);
}

/* ---------- קבוצת בחירה ---------- */
function optHtml(o, key){
  var th = o.img ? '<img class="th" src="'+img(o.img)+'" alt="" loading="lazy">' : '';
  return '<button type="button" class="opt-i" data-k="'+key+'" data-id="'+o.id+'">'+
    '<span class="box">'+CHECK+'</span>'+th+
    '<span class="tx">'+esc(o.n)+(o.note?'<small>'+esc(o.note)+'</small>':'')+'</span>'+
    (o.add?'<span class="add">+'+money(o.add)+'</span>':'')+'</button>';
}
function renderGroup(key, title, list, limit, sub){
  var w=$("#g-"+key); if(!w) return;
  var body="", sec=null;
  list.forEach(function(o){
    if(o.sec && o.sec!==sec){ if(sec!==null) body+='</div>'; sec=o.sec; body+='<div class="subh">'+esc(sec)+'</div><div class="opts">'; }
    else if(!o.sec && sec===null){ body+='<div class="opts">'; sec=""; }
    body+=optHtml(o,key);
  });
  body+='</div>';
  w.innerHTML='<div class="gh"><h3>'+esc(title)+'</h3>'+(limit?'<span class="counter" id="c-'+key+'"></span>':'<span class="gsub">'+esc(sub||'')+'</span>')+'</div>'+
    (limit&&sub?'<div class="gsub" style="margin:-4px 0 10px">'+esc(sub)+'</div>':'')+body+
    (key==="mains"?'<div class="memula-pick" id="memulaPick" hidden></div>':'')+
    (limit?'<div class="over-note" id="o-'+key+'" hidden></div>':'');
  $$('.opt-i[data-k="'+key+'"]', w).forEach(function(b){ b.onclick=function(){
    var arr=st[key], id=b.dataset.id, i=arr.indexOf(id);
    if(i>=0) arr.splice(i,1);
    else if(!dayOk(find(list,id))){ dayNote(key, find(list,id)); return; }
    else if(limit && arr.length>=limit){ fullNote(key, limit); return; }
    else arr.push(id);
    update(); }; });
}
function renderMemula(){
  var v=find(E.mains,"vegan-memula"); if(!v) return;
  var w=$("#memulaPick");
  w.innerHTML='<div class="gsub" style="margin-bottom:8px">'+esc(fill(t("memulaPick"),{n:v.pickN}))+'</div><div class="chips">'+
    v.pick.map(function(p,i){ return '<button type="button" class="chip" data-v="'+i+'">'+esc(p)+'</button>'; }).join("")+'</div>';
  $$(".chip",w).forEach(function(c){ c.onclick=function(){
    var idx=+c.dataset.v, i=st.memula.indexOf(idx);
    if(i>=0) st.memula.splice(i,1); else { if(st.memula.length>=v.pickN) st.memula.shift(); st.memula.push(idx); }
    update(); }; });
}
var fnT={};
function dayOk(o){ if(!o || !o.days) return true; var d=dayOf(); return d<0 || o.days.indexOf(d)>=0; }
function dayNote(key, o){
  var n=$("#o-"+key); if(!n || !o) return;
  n.textContent=((o.daysMsg||t("dayDefault"))+t("daySuffix"));
  n.hidden=false; clearTimeout(fnT[key]); fnT[key]=setTimeout(function(){ n.hidden=true; }, 5000);
}
function fullNote(key, limit){
  var o=$("#o-"+key); if(!o) return;
  o.textContent=fill(t("overFull"),{lim:limit});
  o.hidden=false; clearTimeout(fnT[key]); fnT[key]=setTimeout(function(){ o.hidden=true; }, 3500);
}
function renderRolls(){
  var w=$("#g-rolls");
  w.innerHTML='<div class="gh"><h3>'+esc(t("rollsTitle"))+'</h3><span class="gsub">'+esc(t("rollsSub"))+'</span></div><div class="seg" id="rollSeg">'+
    E.rolls.map(function(r){ return '<button type="button" data-v="'+r.id+'">'+esc(r.n)+(r.add?' '+plusMoney(r.add):'')+'</button>'; }).join("")+'</div>';
  segInit("#rollSeg", function(v){ st.roll=v; update(); });
  if(!find(E.rolls,st.roll)) st.roll=E.rolls[0].id;
  segSet("#rollSeg", st.roll);
}
function fishNote(mx, trimmed){
  var o=$("#o-fish"); if(!o) return;
  var base = mx===1 ? fill(t("fishOne"),{g:guests()}) : fill(t("fishUpTo"),{g:guests(),mx:mx});
  o.textContent=base+(trimmed?t("fishTrimmed"):t("fishElse"))+(mx<3?" ("+E.fishCourse.tiersText+")":"");
  o.hidden=false; clearTimeout(fnT.fish); fnT.fish=setTimeout(function(){ o.hidden=true; }, 6000);
}
function renderFishPick(){
  var fish=E.mains.filter(function(m){ return m.fish; });
  $("#fishPick").innerHTML='<div class="gh" style="margin-bottom:4px"><h3 style="font-size:1rem">'+esc(t("fishWhich"))+'</h3><span class="counter" id="c-fish"></span></div>'+
    '<div class="gsub" style="margin-bottom:8px">'+esc(fill(t("fishPickSub"),{tiers:E.fishCourse.tiersText||""}))+'</div><div class="opts">'+fish.map(function(o){
    var c={}; for(var k in o) c[k]=o[k]; c.add=o.fishAdd||E.fishCourse.add; c.note=null; return optHtml(c,"fishItem"); }).join("")+'</div>'+
    '<div class="over-note" id="o-fish" hidden></div>';
  $$('#fishPick .opt-i').forEach(function(b){ b.onclick=function(){
    var i=st.fishItems.indexOf(b.dataset.id), mx=fishMax();
    if(i>=0) st.fishItems.splice(i,1);
    else if(st.fishItems.length>=mx){ fishNote(mx); return; }
    else st.fishItems.push(b.dataset.id);
    update(); }; });
}

/* ---------- כמויות ---------- */
function qtyRow(o, key, sub){
  var th = o.img ? '<img class="th" src="'+img(o.img)+'" alt="" loading="lazy">' : '';
  return '<div class="qrow" data-k="'+key+'" data-id="'+esc(o.id)+'">'+th+
    '<span class="tx">'+esc(o.n)+'<small>'+(sub!=null?esc(sub):esc(o.unit||"")+(o.price?' · '+money(o.price):''))+'</small></span>'+
    '<span class="qty"><button type="button" data-a="-" aria-label="'+esc(t("less"))+'">\u2212</button><span class="n">0</span><button type="button" data-a="+" aria-label="'+esc(t("more"))+'">+</button></span></div>';
}
function bindQty(w, key, cap){
  $$(".qrow",w).forEach(function(r){
    $$("button",r).forEach(function(b){ b.onclick=function(){
      var m=st[key], id=r.dataset.id, q=m[id]||0;
      if(b.dataset.a==="+"){ if(cap && sumObj(m)>=cap()) return; q++; } else q=Math.max(0,q-1);
      if(q) m[id]=q; else delete m[id];
      update(); }; });
  });
}
function sumObj(m){ var s=0; Object.keys(m).forEach(function(k){ s+=m[k]; }); return s; }
function renderQty(key, title, sub, list){
  var w=$("#g-"+key);
  w.innerHTML='<div class="gh"><h3>'+esc(title)+'</h3><span class="gsub">'+esc(sub)+'</span></div><div class="opts">'+list.map(function(o){ return qtyRow(o,key); }).join("")+'</div>';
  bindQty(w,key);
}

/* ---------- קינוחים ---------- */
function renderDesserts(){
  var w=$("#g-desserts"), K=E.kos;
  w.innerHTML='<div class="gh"><h3>'+esc(t("dessertsTitle"))+'</h3><span class="gsub">'+esc(t("dessertsSub"))+'</span></div>'+
    '<div class="svc"><h4>'+esc(K.n)+'</h4><div class="gsub" style="margin:-2px 0 8px">'+esc(fill(t("kosLine"),{add:K.add,types:K.types}))+'</div>'+
    '<div class="seg" id="kosSeg"><button type="button" data-v="no">'+esc(t("kosNo"))+'</button><button type="button" data-v="yes">'+esc(t("kosYes"))+'</button></div></div>'+
    '<div class="subh">'+esc(t("cakesSubh"))+' <small>('+esc(fill(t("cakesNote"),{note:E.dessertsNote}))+')</small></div>'+
    '<div class="opts">'+E.desserts.map(function(o){ var tmpl=o.parve?t("cakeMetaParve"):t("cakeMeta"); return qtyRow(o,"desserts",fill(tmpl,{d:o.d,price:o.price})); }).join("")+'</div>';
  segInit("#kosSeg", function(v){ st.kos=(v==="yes"); update(); });
  segSet("#kosSeg", st.kos?"yes":"no");
  bindQty(w,"desserts");
}

/* ---------- שתייה קלה ---------- */
function bottles(){ return Math.max(1, Math.ceil(guests()/E.drinks.perBottle)); }
function renderDrinks(){
  var w=$("#g-drinks"), D=E.drinks, inc=!!(curPkg().locks&&curPkg().locks.drinks);
  if(inc) st.drinks=true;
  w.innerHTML='<div class="gh"><h3>'+esc(D.n)+'</h3><span class="gsub">'+esc(D.size)+'</span></div>'+
    (inc ? '<div class="inc-line">'+CHECK+esc(t("drinksIncl"))+'</div>'
         : '<div class="seg" id="drinkSeg"><button type="button" data-v="no">'+esc(t("drinksNo"))+'</button><button type="button" data-v="yes">'+esc(t("drinksYes"))+'</button></div>')+
    '<div id="drinkPick"'+(st.drinks?'':' hidden')+'><div class="gsub" style="margin:10px 0 8px">'+esc(t("drinksWhich"))+'</div><div class="chips" id="drinkTypes">'+
    D.types.map(function(tp,i){ return '<button type="button" class="chip" data-v="'+i+'">'+esc(tp)+'</button>'; }).join("")+'</div>'+
    '<div class="hint" id="drinkHint"></div></div>';
  if(!inc){ segInit("#drinkSeg", function(v){ st.drinks=(v==="yes"); $("#drinkPick").hidden=!st.drinks; update(); }); segSet("#drinkSeg", st.drinks?"yes":"no"); }
  $$("#drinkTypes .chip").forEach(function(c){ c.onclick=function(){
    var idx=+c.dataset.v, i=st.drinkTypes.indexOf(idx); if(i>=0) st.drinkTypes.splice(i,1); else st.drinkTypes.push(idx); update(); }; });
}

/* ---------- יין ---------- */
function wineIncluded(){ var P=curPkg(); return P.winePer ? Math.ceil(guests()/P.winePer) : 0; }
function wineItems(seriesIds){
  var out=[];
  E.wineSeries.forEach(function(s){ if(seriesIds && seriesIds.indexOf(s.id)<0) return;
    s.types.forEach(function(tp,i){ out.push({ id:s.id+":"+i, n:s.short+" · "+tp, price:s.price, s:s }); }); });
  return out;
}
function wineTypeLabel(key){ var p=key.split(":"), s=find(E.wineSeries,p[0]); return s ? (s.short+" "+(s.types[+p[1]]||"")) : key; }
function renderWine(){
  var w=$("#g-wine"), P=curPkg();
  if(P.winePer){
    var list=wineItems(["amuka"]);
    w.innerHTML='<div class="gh"><h3>'+esc(t("wineInclTitle"))+'</h3><span class="counter" id="c-wine"></span></div>'+
      '<div class="gsub" style="margin:-4px 0 10px">'+esc(fill(t("wineInclSub"),{per:P.winePer}))+'</div>'+
      '<div class="opts">'+list.map(function(o){ return qtyRow({id:o.id,n:o.n},"wine",find(E.wineSeries,"amuka").n); }).join("")+'</div>';
    bindQty(w,"wine",wineIncluded);
  } else {
    var all=wineItems();
    w.innerHTML='<div class="gh"><h3>'+esc(E.wine.n)+'</h3><span class="gsub">'+esc(t("wineExtraSub"))+'</span></div>'+
      E.wineSeries.map(function(s){
        return '<div class="subh">'+esc(fill(t("wineSeriesLine"),{name:s.n,price:s.price}))+'</div><div class="opts">'+
          all.filter(function(o){ return o.s===s; }).map(function(o){ return qtyRow({id:o.id,n:o.n},"wine",fill(t("perBottleShort"),{price:o.price})); }).join("")+'</div>'; }).join("");
    bindQty(w,"wine");
  }
}

function renderServices(){
  var w=$("#g-services");
  w.innerHTML=E.services.map(function(s){
    return '<div class="svc"><h4>'+esc(s.t)+'</h4>'+(s.note?'<div class="gsub" style="margin:-2px 0 8px">'+esc(s.note)+'</div>':'')+'<div class="seg" id="sv-'+s.id+'">'+s.opts.map(function(o,i){
      return '<button type="button" data-v="'+i+'">'+esc(o)+'</button>'; }).join("")+'</div></div>'; }).join("");
  E.services.forEach(function(s){
    if(typeof st.services[s.id]!=="number" || st.services[s.id]<0 || st.services[s.id]>=s.opts.length) st.services[s.id]=0;
    segInit("#sv-"+s.id, function(v){ st.services[s.id]=+v; update(); });
    segSet("#sv-"+s.id, String(st.services[s.id]));
  });
}

/* ---------- חבילות ---------- */
function curPkg(){ return find(E.packages, st.pkg) || E.packages[0]; }
function fishMax(){ var g=guests(), n=1; (E.fishCourse.tiers||[]).forEach(function(tr){ if(g>=tr.min) n=tr.n; }); return n; }
function fishAdd(){ var a=E.fishCourse.add; st.fishItems.forEach(function(id){ var f=find(E.mains,id); if(f && f.fishAdd && f.fishAdd>a) a=f.fishAdd; }); return a; }
function renderPackages(){
  var w=$("#pkgLine");
  w.className="pkgs";
  w.innerHTML=E.packages.map(function(p){
    return '<button type="button" class="pkg" data-id="'+p.id+'">'+(p.badge?'<span class="pkg-badge">'+esc(p.badge)+'</span>':'')+
      '<span class="pkg-n">'+esc(p.name)+'</span><span class="pkg-p">'+money(p.price)+' <small>'+esc(t("heroPriceLabel2"))+'</small></span><span class="pkg-d">'+esc(p.desc)+'</span></button>';
  }).join("");
  $$(".pkg",w).forEach(function(b){ b.onclick=function(){ if(st.pkg!==b.dataset.id){ st.pkg=b.dataset.id; st.wine={}; } applyPkg(); update(); }; });
}
function applyPkg(){
  var P=curPkg(), inc=!!(P.locks&&P.locks.drinks);
  $$(".pkg").forEach(function(b){ b.classList.toggle("on", b.dataset.id===P.id); });
  if(!inc && st._drinksAuto) st.drinks=false;
  st._drinksAuto = inc;
  renderDrinks(); renderWine();
}

/* ---------- חישוב ---------- */
function guests(){ return Math.max(0, parseInt($("#f-guests").value,10)||0); }
function areaObj(){ return find(E.delivery, st.area); }
function calc(){
  var P=curPkg(), g=guests(), per=P.price, lines=[];
  function addFrom(list, ids, lim){ ids.slice(0,lim).forEach(function(id){ var o=find(list,id); if(o&&o.add){ per+=o.add; lines.push([o.n, o.add]); } }); }
  addFrom(E.salads, st.salads, E.pkg.salads); addFrom(E.mains, st.mains, E.pkg.mains); addFrom(E.sides, st.sides, E.pkg.sides);
  var r=find(E.rolls, st.roll); if(r&&r.add){ per+=r.add; lines.push([r.n, r.add]); }
  if(st.fish==="yes"){ var fa=fishAdd(); per+=fa; lines.push([t("fishLineName"), fa]); }
  if(st.kos){ per+=E.kos.add; lines.push([E.kos.n, E.kos.add]); }
  if(E.pkg.smallMin && g>=E.pkg.smallMin && g<E.pkg.minGuests){ per+=E.pkg.smallAdd; lines.push([fill(t("smallEventLine"),{sm:E.pkg.smallMin,max:E.pkg.minGuests-1}), E.pkg.smallAdd]); }
  var extras=0, xl=[];
  Object.keys(st.specials).forEach(function(id){ var o=find(E.specials,id); if(o){ extras+=o.price*st.specials[id]; xl.push([o.n+" "+o.unit+" \u00d7"+st.specials[id], o.price*st.specials[id]]); } });
  Object.keys(st.desserts).forEach(function(id){ var o=find(E.desserts,id); if(o&&o.price){ extras+=o.price*st.desserts[id]; xl.push([o.n+" \u00d7"+st.desserts[id], o.price*st.desserts[id]]); } });
  if(!P.winePer){ wineItems().forEach(function(o){ var q=st.wine[o.id]; if(q){ extras+=o.price*q; xl.push([(isEn()?"Wine ":"יין ")+o.n+" \u00d7"+q, o.price*q]); } }); }
  if(!isPickup()){ var a=areaObj(); if(a && a.fee){ extras+=a.fee; xl.push([fill(t("unpDeliveryTo"),{area:a.n}), a.fee]); } }
  return { P:P, g:g, per:per, lines:lines, extras:extras, xl:xl, food:per*g, total:per*g+extras };
}

function unpricedList(P){
  var out=[];
  if(st.services.serving && st.services.serving!==0) out.push(t("unpWaiters"));
  if(!isPickup()){ var a=areaObj(); if(!a) out.push(t("unpDeliveryArea")); else if(!a.fee) out.push(fill(t("unpDeliveryTo"),{area:a.n})); }
  if(st.drinks && !(P.locks&&P.locks.drinks)) out.push(t("unpDrinks"));
  return out;
}
function unpricedNote(P){
  var u=unpricedList(P);
  return u.length ? fill(t("unpPrefix"),{list:u.join(" · ")}) : (P.locks?t("unpInclAll"):"");
}

/* ---------- עדכון תצוגה ---------- */
var LIM={salads:E.pkg.salads, mains:E.pkg.mains, sides:E.pkg.sides};
function update(){
  ["salads","mains","sides"].forEach(function(k){
    var arr=st[k], lim=LIM[k];
    if(arr.length>lim) arr.splice(lim);
    for(var j=arr.length-1;j>=0;j--){ var it=find(E[k],arr[j]); if(!dayOk(it)){ arr.splice(j,1); dayNote(k,it); } }
    $$('.opt-i[data-k="'+k+'"]').forEach(function(b){ b.classList.toggle("on", arr.indexOf(b.dataset.id)>=0); b.classList.toggle("off", !dayOk(find(E[k],b.dataset.id))); });
    var c=$("#c-"+k);
    if(c){ c.textContent=fill(t("counter"),{n:arr.length,lim:lim}); c.className="counter"+(arr.length===lim?" full":""); }
  });
  var vm=st.mains.indexOf("vegan-memula")>=0, mp=$("#memulaPick");
  if(mp){ mp.hidden=!vm; $$(".chip",mp).forEach(function(c){ c.classList.toggle("on", st.memula.indexOf(+c.dataset.v)>=0); }); }
  var fmx=fishMax(); if(st.fishItems.length>fmx){ st.fishItems.splice(fmx); fishNote(fmx, true); }
  $$('#fishPick .opt-i').forEach(function(b){ b.classList.toggle("on", st.fishItems.indexOf(b.dataset.id)>=0); });
  var cf=$("#c-fish"); if(cf){ cf.textContent=fill(t("counter"),{n:st.fishItems.length,lim:fmx}); cf.className="counter"+(st.fishItems.length===fmx?" full":""); }
  var P=curPkg();
  if(P.winePer){
    var cap=wineIncluded();
    while(sumObj(st.wine)>cap){ var ks=Object.keys(st.wine), k2=ks[ks.length-1]; st.wine[k2]--; if(!st.wine[k2]) delete st.wine[k2]; }
    var cw=$("#c-wine"); if(cw){ cw.textContent=fill(t("wineCounter"),{n:sumObj(st.wine),cap:cap}); cw.className="counter"+(cap&&sumObj(st.wine)===cap?" full":""); }
  }
  ["specials","desserts","wine"].forEach(function(k){
    $$('.qrow[data-k="'+k+'"]').forEach(function(r){ var q=st[k][r.dataset.id]||0; $(".n",r).textContent=q; r.classList.toggle("on",q>0); });
  });
  $$("#drinkTypes .chip").forEach(function(c){ c.classList.toggle("on", st.drinkTypes.indexOf(+c.dataset.v)>=0); });
  var dh=$("#drinkHint"); if(dh) dh.textContent = guests() ? fill(t("drinksHint"),{g:guests(),b:bottles()}) : "";
  $$("#areas .chip").forEach(function(c){ c.classList.toggle("on", c.dataset.v===st.area); });
  var a=areaObj(), ah=$("#areaHint");
  ah.textContent = !a ? "" : (a.fee ? fill(t("areaFee"),{area:a.n,fee:a.fee}) : E.deliveryOtherNote+".");

  var c=calc(), g=c.g;
  var hint=$("#guestHint");
  var sm=E.pkg.smallMin||E.pkg.minGuests;
  if(g && g<sm){ hint.textContent=fill(t("guestBelowSmall"),{min:E.pkg.minGuests}); hint.classList.add("warn"); }
  else if(g && g<E.pkg.minGuests){ hint.textContent=fill(t("guestSurcharge"),{min:E.pkg.minGuests,sm:sm,max:E.pkg.minGuests-1,add:E.pkg.smallAdd}); hint.classList.remove("warn"); }
  else { hint.textContent = g ? fill(t("guestCalc"),{g:g}) : ""; hint.classList.remove("warn"); }

  var h='<div class="er"><span>'+esc(fill(t("erMain"),{name:c.P.name,price:c.P.price,g:g}))+'</span><span>'+fmt(c.P.price*g)+'</span></div>';
  c.lines.forEach(function(l){ h+='<div class="er"><span>'+esc(fill(t("erAdd"),{name:l[0],add:l[1],g:g}))+'</span><span>'+fmt(l[1]*g)+'</span></div>'; });
  c.xl.forEach(function(l){ h+='<div class="er"><span>'+esc(l[0])+'</span><span>'+fmt(l[1])+'</span></div>'; });
  h+='<div class="er tot"><span>'+esc(t("totalLabel"))+'<br><small style="font-weight:500;opacity:.8">'+esc(fill(t("perGuestSmall"),{per:fmt(c.per)}))+'</small></span><b>'+fmt(c.total)+'</b></div>';
  h+='<div class="note">'+esc(fill(t("vatNote"),{unp:unpricedNote(c.P)}))+'</div>';
  $("#estimate").innerHTML=h;

  var picked=st.salads.length+st.mains.length+st.sides.length;
  $("#sbMain").textContent = fill(t("sbMain"),{g:g,total:fmt(c.total)});
  $("#sbSub").textContent = fill(t("sbSub"),{s:st.salads.length,sl:LIM.salads,m:st.mains.length,ml:LIM.mains,d:st.sides.length,dl:LIM.sides});
  $("#sumbar").classList.toggle("on", picked>0 || window.scrollY>window.innerHeight*0.9);
  save();
}

/* ---------- שמירה מקומית ---------- */
var KEY="shemtov_event_quote_v3";
function fieldsIds(){ return ["f-date","f-time","f-guests","f-loc","f-notes","f-name","f-phone","f-email"]; }
function save(){
  try{ var f={}; fieldsIds().forEach(function(id){ f[id]=$("#"+id).value; }); localStorage.setItem(KEY, JSON.stringify({st:st,f:f})); }catch(e){}
}
function load(){
  try{
    var d=JSON.parse(localStorage.getItem(KEY)||"null"); if(!d) return;
    Object.keys(d.st||{}).forEach(function(k){ st[k]=d.st[k]; });
    if(!Array.isArray(st.fishItems)) st.fishItems=[];
    Object.keys(d.f||{}).forEach(function(id){ var el=$("#"+id); if(el && d.f[id]!=null && id!=="f-time") el.value=d.f[id]; });
    st._time = d.f && d.f["f-time"];
  }catch(e){}
}
function applyLoaded(){
  $$("#eventTypes .chip").forEach(function(x){ x.classList.toggle("on", +x.dataset.v===st.type); });
  segSet("#delivery", st.delivery); applyDelivery();
  segSet("#fishCourse", st.fish); $("#fishPick").hidden=(st.fish!=="yes");
  buildTimes(); if(st._time && $('#f-time option[value="'+st._time+'"]')) $("#f-time").value=st._time;
}

/* ---------- סיכום ושליחה ---------- */
function names(list, ids){
  return ids.map(function(id){ var o=find(list,id); if(!o) return null;
    var extra="";
    if(o.id==="vegan-memula"){ var picks=st.memula.map(function(i){ return o.pick[i]; }).filter(Boolean); extra=": "+(picks.length?picks.join(", "):t("memulaDefault")); }
    return t("bullet")+o.n+(o.add?" "+plusMoney(o.add):"")+extra; }).filter(Boolean).join("\n");
}
function fmtDate(v){ if(!v) return t("sumDash"); var p=v.split("-"); var d=new Date(+p[0],+p[1]-1,+p[2]);
  return fill(t("dateFmt"),{ day:t("days")[d.getDay()], dd:p[2], mm:p[1], yyyy:p[0] }); }
function buildSummary(){
  var c=calc(), v=function(id){ return ($("#"+id).value||"").trim(); }, P=curPkg();
  var L=[];
  L.push(t("sumTitle")); L.push("");
  L.push(t("sumCustomer"));
  L.push(t("sumName")+": "+v("f-name")); L.push(t("sumPhone")+": "+v("f-phone")); if(v("f-email")) L.push(t("sumEmail")+": "+v("f-email"));
  L.push("");
  L.push(t("sumEvent"));
  L.push(t("sumType")+": "+(st.type!=null?E.eventTypes[st.type]:t("sumDash")));
  L.push(t("sumDate")+": "+fmtDate(v("f-date")));
  L.push((isPickup()?t("sumTimePickup"):t("sumTimeArrival"))+": "+(v("f-time")||t("sumDash")));
  L.push(t("sumGuests")+": "+c.g);
  var a=areaObj();
  var supply=(isPickup()?t("segPickup"):t("segDelivery"))+(isPickup()?"":((a?" — "+a.n+(a.fee?" ("+a.fee+" \u20aa)":" ("+t("sumDeliveryCostTBD")+")"):"")+(v("f-loc")?" — "+v("f-loc"):"")));
  L.push(t("sumSupply")+": "+supply);
  L.push("");
  L.push(fill(t("sumPackage"),{name:P.name,price:P.price,incl:(P.locks?t("sumInclWineDrinks"):"")}));
  L.push(fill(t("sumSalads"),{n:st.salads.length,lim:LIM.salads})); L.push(names(E.salads,st.salads)||t("sumNone"));
  L.push(fill(t("sumMains"),{n:st.mains.length,lim:LIM.mains})); L.push(names(E.mains,st.mains)||t("sumNone"));
  if(st.fish==="yes"){ var fn=st.fishItems.map(function(id){ var f=find(E.mains,id); return f?f.n:null; }).filter(Boolean);
    L.push(fill(t("sumFish"),{add:fishAdd(),list:(fn.length?fn.join(" · "):t("sumToChoose"))})+(fn.length>1?fill(t("sumKinds"),{n:fn.length}):"")); }
  L.push(fill(t("sumSides"),{n:st.sides.length,lim:LIM.sides})); L.push(names(E.sides,st.sides)||t("sumNone"));
  var r=find(E.rolls,st.roll); L.push(t("sumRoll")+": "+(r?r.n:"")+(r&&r.add?" "+plusMoney(r.add):""));
  var sp=Object.keys(st.specials); if(sp.length){ L.push(t("sumSpecials")); sp.forEach(function(id){ var o=find(E.specials,id); if(o) L.push(t("bullet")+o.n+" "+o.unit+" \u00d7 "+st.specials[id]); }); }
  if(st.kos) L.push(fill(t("sumKos"),{g:c.g,add:E.kos.add}));
  var ds=Object.keys(st.desserts); if(ds.length){ L.push(t("sumCakes")); ds.forEach(function(id){ var o=find(E.desserts,id); if(o) L.push(t("bullet")+o.n+" \u00d7 "+st.desserts[id]); }); }
  L.push("");
  L.push(t("sumDrinksWine"));
  if(st.drinks){ var dl=st.drinkTypes.map(function(i){ return E.drinks.types[i]; }).filter(Boolean); L.push(fill(t("sumDrinksYes"),{b:bottles(),list:(dl.length?dl.join(", "):t("sumToChoose"))})); }
  else L.push(t("sumDrinksNo"));
  var wk=Object.keys(st.wine);
  if(P.winePer) L.push(fill(t("sumWineIncl"),{n:wineIncluded(),list:(wk.length?wk.map(function(k){ return wineTypeLabel(k)+" \u00d7"+st.wine[k]; }).join(", "):t("sumKindsToChoose"))}));
  else if(wk.length) L.push(fill(t("sumWineExtra"),{list:wk.map(function(k){ return wineTypeLabel(k)+" \u00d7"+st.wine[k]; }).join(", ")}));
  L.push("");
  L.push(t("sumService"));
  E.services.forEach(function(s){ var idx=st.services[s.id]||0; L.push(s.t+": "+s.opts[idx]+(s.id==="serving"&&idx!==0?t("sumServingSeparate"):"")); });
  if(v("f-notes")) { L.push(""); L.push(t("sumNotesLabel")+v("f-notes")); }
  L.push("");
  L.push(fill(t("sumTotal"),{total:fmt(c.total),per:fmt(c.per),g:c.g,extras:(c.extras?fill(t("sumExtrasPart"),{x:fmt(c.extras)}):"")}));
  var un=unpricedList(c.P); if(un.length) L.push(fill(t("sumUnpriced"),{list:un.join(", ")}));
  return { text:L.join("\n"), c:c };
}
function validate(){
  var errs=[], bad=[];
  if(!$("#f-name").value.trim()){ errs.push(t("vName")); bad.push("f-name"); }
  var ph=$("#f-phone").value.replace(/[^\d]/g,""); if(ph.length<9){ errs.push(t("vPhone")); bad.push("f-phone"); }
  if(!$("#f-date").value){ errs.push(t("vDate")); bad.push("f-date"); }
  else if(dayOf()===6){ errs.push(t("vDateSat")); bad.push("f-date"); }
  ["salads","mains","sides"].forEach(function(k){ st[k].forEach(function(id){ var it=find(E[k],id); if(!dayOk(it)) errs.push(it.daysMsg||t("vDayDefault")); }); });
  if(!$("#f-time").value){ errs.push(isPickup()?t("vTimePickup"):t("vTimeArrival")); bad.push("f-time"); }
  if(!guests()){ errs.push(t("vGuests")); bad.push("f-guests"); }
  if(!isPickup() && !st.area){ errs.push(t("vArea")); }
  fieldsIds().forEach(function(id){ $("#"+id).classList.toggle("bad", bad.indexOf(id)>=0); });
  return errs;
}
function submit(e){
  e.preventDefault();
  if($("#f-bot").value) return;
  var errs=validate(), box=$("#errbox");
  if(errs.length){ box.hidden=false; box.textContent=t("errPrefix")+errs.join(" · "); var fb=$(".bad"); if(fb){ fb.scrollIntoView({behavior:"smooth",block:"center"}); } return; }
  box.hidden=true;
  var s=buildSummary(), wa=waUrl(s.text);
  var win=null; try{ win=window.open(wa,"_blank"); }catch(_){}
  var v=function(id){ return ($("#"+id).value||"").trim(); }, a=areaObj();
  var data={ "form-name":"event-quote", name:v("f-name"), phone:v("f-phone"), email:v("f-email"), event_type:(st.type!=null?E.eventTypes[st.type]:""),
    event_date:v("f-date"), event_time:v("f-time"), guests:String(s.c.g), location:(a&&!isPickup()?a.n+" — ":"")+v("f-loc"), delivery:(isPickup()?t("segPickup"):t("segDelivery")),
    estimate:fmt(s.c.total), summary:s.text };
  var body=Object.keys(data).map(function(k){ return encodeURIComponent(k)+"="+encodeURIComponent(data[k]); }).join("&");
  try{ fetch("/", { method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:body, keepalive:true }).catch(function(){}); }catch(_){}
  $("#doneWa").href=wa; $("#doneSum").textContent=s.text;
  $("#doneTxt").textContent = win ? t("doneOpened") : t("doneClosed");
  $("#done").hidden=false;
  try{ if(window.fbq) fbq("track","Lead"); }catch(_){}
}

/* ---------- עיצוב כהה/בהיר ---------- */
function themeLabel(){ var btn=document.getElementById("themeToggle"); var l=btn&&btn.querySelector(".tt-label"); if(l) l.textContent=document.body.classList.contains("theme-dark")?(isEn()?"Light":"בהיר"):(isEn()?"Dark":"כהה"); }
function bindTheme(){
  var btn=document.getElementById("themeToggle"); if(!btn || btn._bound) { themeLabel(); return; } btn._bound=true;
  btn.addEventListener("click",function(){
    var dark=!document.body.classList.contains("theme-dark");
    document.body.classList.toggle("theme-dark",dark);
    try{ localStorage.setItem("shemtov_design_v1",dark?"dark":"min"); }catch(e){}
    themeLabel();
  });
  themeLabel();
}

/* ---------- בנייה מלאה ---------- */
function buildMenus(){
  renderGroup("salads",t("saladsTitle"),E.salads,E.pkg.salads,"");
  renderGroup("mains",t("mainsTitle"),E.mains,E.pkg.mains,t("mainsSub"));
  renderMemula();
  renderFishPick();
  renderGroup("sides",t("sidesTitle"),E.sides,E.pkg.sides,"");
  renderRolls();
  renderQty("specials",t("specialsTitle"),t("specialsSub"),E.specials);
  renderDesserts();
  renderServices();
}
function renderAll(){
  E = loadSite();
  try{ window.SHEMTOV_LANG = isEn()?"en":"he"; }catch(e){}
  LIM={salads:E.pkg.salads, mains:E.pkg.mains, sides:E.pkg.sides};
  fillStatic();
  renderStatic();
  buildMenus();
  applyLoaded();
  applyPkg();
  themeLabel();
  update();
}

function init(){
  load();
  ["salads","mains","sides"].forEach(function(k){ st[k]=(st[k]||[]).filter(function(id){ return find(E[k],id); }); });
  ["specials","desserts"].forEach(function(k){ st[k]=st[k]||{}; Object.keys(st[k]).forEach(function(id){ if(!find(E[k],id)) delete st[k][id]; }); });
  st.wine=st.wine||{}; st.memula=st.memula||[]; st.drinkTypes=st.drinkTypes||[]; st.services=st.services||{};
  if(st.delivery!=="pick") st.delivery="del";
  renderAll();
  fieldsIds().forEach(function(id){ var el=$("#"+id); el.addEventListener(el.tagName==="SELECT"?"change":"input", function(){ el.classList.remove("bad"); save(); }); });
  $("#qf").addEventListener("submit", submit);
  $("#doneClose").onclick=function(){ $("#done").hidden=true; };
  $("#doneCopy").onclick=function(){ var txt=$("#doneSum").textContent;
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){ $("#doneCopy").textContent=t("doneCopied"); }).catch(function(){}); };
  window.addEventListener("scroll", function(){ var on=window.scrollY>window.innerHeight*0.9 || (st.salads.length+st.mains.length+st.sides.length)>0; $("#sumbar").classList.toggle("on", on); }, {passive:true});
  bindTheme();
  if(window.I18N && window.I18N.onChange) window.I18N.onChange(function(){ $("#done").hidden=true; $("#lightbox").classList.remove("on"); renderAll(); });
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", init); else init();
/* ממשק קטן לבוט */
window.EVPAGE = { setArea:function(id){ st.area=id; update(); }, setPkg:function(id){ st.pkg=id; st.wine={}; applyPkg(); update(); } };
})();
