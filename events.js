/* מעדניית שם טוב — דף הזמנת אירוע (מחיר סופי). התוכן נמצא ב-events-content.js */
(function(){
var E = window.EV;
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function fmt(n){ return (Math.round(n*10)/10).toLocaleString("he-IL")+" ₪"; }
var CHECK='<svg viewBox="0 0 24 24"><path d="M9.5 16.6 5 12.1l1.4-1.4 3.1 3.1 8.1-8.1L19 7.1z"/></svg>';
var STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.7 4.6 5.2 1-3.6 3.8.7 5.2-5-2.3-5 2.3.7-5.2L4.1 8.1l5.2-1z"/></svg>';
function img(name){ return name ? "https://shemtov-deli.netlify.app/assets/menu/"+name+".jpg" : null; }
function waUrl(text){ return "https://wa.me/"+E.contact.whatsapp+"?text="+encodeURIComponent(text); }
function find(list,id){ for(var i=0;i<(list||[]).length;i++) if(list[i].id===id) return list[i]; return null; }

/* ---------- מצב ---------- */
var st = {
  type:null, delivery:"משלוח למקום האירוע", area:null, pkg:"base",
  salads:[], mains:[], memula:[], sides:[], roll:"regular",
  fish:"no", fishItems:[],
  specials:{}, desserts:{}, kos:false,
  drinks:false, drinkTypes:[], wine:{}, services:{}
};

/* ---------- חלקים סטטיים ---------- */
function renderStatic(){
  $("#heroPrice").textContent = E.pkg.price+" ₪";
  var np=$("#navPrice"); if(np) np.textContent = E.pkg.price;
  $("#heroInc").innerHTML = E.pkg.includes.map(function(t){ return "<span>"+CHECK+esc(t)+"</span>"; }).join("");
  $("#heroWa").href = waUrl("שלום! יש לי שאלה לגבי קייטרינג לאירוע");
  $("#trust").innerHTML =
    '<span class="tpill">'+STAR+'<b>'+E.reviews.rating+'</b> בגוגל · '+E.reviews.count+' ביקורות</span>'+
    '<span class="tpill">'+STAR+'כשר למהדרין · בד״ץ יורה דעה מחפוד</span>'+
    '<span class="tpill">'+STAR+'אוכל ביתי בעבודת יד</span>'+
    '<span class="tpill">'+STAR+'טעם של בית</span>'+
    '<span class="tpill">'+STAR+'בלי אבקות מרק ובלי חומרים משמרים</span>'+
    '<span class="tpill">'+STAR+'מ-'+E.pkg.minGuests+' סועדים</span>';
  $("#gallery").innerHTML = E.gallery.map(function(g,i){
    return '<button type="button" data-i="'+i+'" aria-label="הגדלת תמונה"><img src="'+g+'" alt="אוכל ממעדניית שם טוב" loading="lazy"></button>'; }).join("");
  $$("#gallery button").forEach(function(b){ b.onclick=function(){ $("#lbImg").src=E.gallery[+b.dataset.i]; $("#lightbox").classList.add("on"); }; });
  $("#lbClose").onclick=function(){ $("#lightbox").classList.remove("on"); };
  $("#lightbox").onclick=function(e){ if(e.target.id==="lightbox") $("#lightbox").classList.remove("on"); };

  var R=E.reviews, stars=""; for(var i=0;i<5;i++) stars+=STAR;
  $("#reviewsWrap").innerHTML='<div class="sec-head"><div class="eyebrow">מה אומרים עלינו</div><h2>לקוחות ממליצים</h2><div class="swash"></div></div>'+
    '<div class="rv-top"><span class="rv-score">'+R.rating+'</span><div><div class="stars">'+stars+'</div><div class="rv-count">'+R.count+' ביקורות בגוגל</div></div></div>'+
    '<div class="rv-list">'+R.list.map(function(r){ return '<div class="rv"><p>'+esc(r.text)+'</p><div class="who">— '+esc(r.name)+'</div></div>'; }).join("")+'</div>'+
    '<a class="rv-link" href="'+R.url+'" target="_blank" rel="noopener">לכל הביקורות בגוגל</a>';

  $("#notes").innerHTML = E.notes.concat([E.allergyNote]).map(function(n){ return '<li>'+CHECK+esc(n)+'</li>'; }).join("");
  $("#allergyNote").textContent = E.allergyNote;
  $("#footRow").innerHTML = '<span>'+esc(E.contact.address)+'</span><span>טלפון <a href="tel:'+E.contact.phone+'">'+E.contact.phone+'</a></span>'+
    '<a href="'+waUrl("שלום!")+'" target="_blank" rel="noopener">וואטסאפ '+E.contact.whatsappDisplay+'</a><a href="'+E.contact.mainSite+'">'+esc(E.contact.mainSiteLabel)+'</a>';
  renderPackages();
  $("#fishSub").textContent = "בתוספת "+E.fishCourse.add+" ₪ לסועד (סלמון "+E.fishCourse.salmonAdd+" ₪) · "+E.fishCourse.note;

  $("#eventTypes").innerHTML = E.eventTypes.map(function(t){ return '<button type="button" class="chip" data-v="'+esc(t)+'">'+esc(t)+'</button>'; }).join("");
  $$("#eventTypes .chip").forEach(function(c){ c.onclick=function(){
    st.type = (st.type===c.dataset.v)?null:c.dataset.v;
    $$("#eventTypes .chip").forEach(function(x){ x.classList.toggle("on", x.dataset.v===st.type); }); save(); }; });

  $("#areas").innerHTML = E.delivery.map(function(a){ return '<button type="button" class="chip" data-v="'+a.id+'">'+esc(a.n)+(a.fee?' · '+a.fee+' ₪':'')+'</button>'; }).join("");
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
function isPickup(){ return st.delivery.indexOf("איסוף")===0; }
function applyDelivery(){
  $("#locField").hidden = isPickup(); $("#pickupHint").hidden = !isPickup();
  $("#timeLabel").textContent = isPickup() ? "שעת איסוף" : "שעת הגעת האוכל";
}

/* ---------- שעות: 10:00–18:00, שישי עד 13:00, שבת אין ---------- */
function mins(t){ var p=t.split(":"); return (+p[0])*60+(+p[1]); }
function hhmm(m){ return ("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2); }
function dayOf(){ var v=$("#f-date").value; if(!v) return -1; var p=v.split("-"); return new Date(+p[0],+p[1]-1,+p[2]).getDay(); }
function buildTimes(){
  var H=E.hours, sel=$("#f-time"), cur=sel.value, day=dayOf(), hint=$("#timeHint");
  var to = day===5 ? mins(H.fridayTo) : mins(H.to);
  var o='<option value="">בחרו שעה</option>';
  if(day!==6) for(var m=mins(H.from); m<=to; m+=H.step) o+='<option value="'+hhmm(m)+'">'+hhmm(m)+'</option>';
  sel.innerHTML=o;
  if(cur && $('option[value="'+cur+'"]',sel)) sel.value=cur;
  hint.textContent = day===6 ? "בשבת אין משלוחים ואיסופים — בחרו תאריך אחר." : (day===5 ? "ביום שישי עד "+H.fridayTo+"." : "בין "+H.from+" ל-"+H.to+".");
  hint.classList.toggle("warn", day===6);
}

/* ---------- קבוצת בחירה (סלטים / עיקריות / תוספות) ---------- */
function optHtml(o, key){
  var th = o.img ? '<img class="th" src="'+img(o.img)+'" alt="" loading="lazy">' : '';
  return '<button type="button" class="opt-i" data-k="'+key+'" data-id="'+o.id+'">'+
    '<span class="box">'+CHECK+'</span>'+th+
    '<span class="tx">'+esc(o.n)+(o.note?'<small>'+esc(o.note)+'</small>':'')+'</span>'+
    (o.add?'<span class="add">+'+o.add+' ₪</span>':'')+'</button>';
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
  w.innerHTML='<div class="gh"><h3>'+title+'</h3>'+(limit?'<span class="counter" id="c-'+key+'"></span>':'<span class="gsub">'+(sub||'')+'</span>')+'</div>'+
    (limit&&sub?'<div class="gsub" style="margin:-4px 0 10px">'+sub+'</div>':'')+body+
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
  w.innerHTML='<div class="gsub" style="margin-bottom:8px">ממולאים טבעוניים — בחרו '+v.pickN+' סוגים:</div><div class="chips">'+
    v.pick.map(function(p){ return '<button type="button" class="chip" data-v="'+esc(p)+'">'+esc(p)+'</button>'; }).join("")+'</div>';
  $$(".chip",w).forEach(function(c){ c.onclick=function(){
    var i=st.memula.indexOf(c.dataset.v);
    if(i>=0) st.memula.splice(i,1); else { if(st.memula.length>=v.pickN) st.memula.shift(); st.memula.push(c.dataset.v); }
    update(); }; });
}
var fnT={};
/* מנות שזמינות רק בימים מסוימים (למשל חמין: חמישי ושישי בלבד) */
function dayOk(o){ if(!o || !o.days) return true; var d=dayOf(); return d<0 || o.days.indexOf(d)>=0; }
function dayNote(key, o){
  var n=$("#o-"+key); if(!n || !o) return;
  n.textContent=(o.daysMsg||"המנה לא זמינה ביום שנבחר")+". אפשר לבחור מנה אחרת או לשנות את תאריך האירוע.";
  n.hidden=false; clearTimeout(fnT[key]); fnT[key]=setTimeout(function(){ n.hidden=true; }, 5000);
}
function fullNote(key, limit){
  var o=$("#o-"+key); if(!o) return;
  o.textContent="החבילה כוללת "+limit+". כדי לבחור אחר — מבטלים קודם את אחד המסומנים.";
  o.hidden=false; clearTimeout(fnT[key]); fnT[key]=setTimeout(function(){ o.hidden=true; }, 3500);
}
function renderRolls(){
  var w=$("#g-rolls");
  w.innerHTML='<div class="gh"><h3>לחמנייה אישית</h3><span class="gsub">אחת לכל סועד</span></div><div class="seg" id="rollSeg">'+
    E.rolls.map(function(r){ return '<button type="button" data-v="'+r.id+'">'+esc(r.n)+(r.add?' (+'+r.add+' ₪)':'')+'</button>'; }).join("")+'</div>';
  segInit("#rollSeg", function(v){ st.roll=v; update(); });
  if(!find(E.rolls,st.roll)) st.roll=E.rolls[0].id;
  segSet("#rollSeg", st.roll);
}
function fishNote(mx, trimmed){
  var o=$("#o-fish"); if(!o) return;
  o.textContent=(mx===1?"ל-"+guests()+" מנות אפשר לבחור סוג דג אחד":"ל-"+guests()+" מנות אפשר לבחור עד "+mx+" סוגי דג")+(trimmed?". הסוג האחרון שנבחר הוסר.":". כדי לבחור אחר — מבטלים קודם את אחד המסומנים.")+(mx<3?" ("+E.fishCourse.tiersText+")":"");
  o.hidden=false; clearTimeout(fnT.fish); fnT.fish=setTimeout(function(){ o.hidden=true; }, 6000);
}
function renderFishPick(){
  var fish=E.mains.filter(function(m){ return m.fish; });
  $("#fishPick").innerHTML='<div class="gh" style="margin-bottom:4px"><h3 style="font-size:1rem">איזה דג?</h3><span class="counter" id="c-fish"></span></div>'+
    '<div class="gsub" style="margin-bottom:8px">'+esc(E.fishCourse.tiersText||"")+'. אם בוחרים כמה סוגים, המחיר לפי הדג היקר מביניהם.</div><div class="opts">'+fish.map(function(o){
    var c={}; for(var k in o) c[k]=o[k]; c.add=o.fishAdd||E.fishCourse.add; c.note=null; return optHtml(c,"fishItem"); }).join("")+'</div>'+
    '<div class="over-note" id="o-fish" hidden></div>';
  $$('#fishPick .opt-i').forEach(function(b){ b.onclick=function(){
    var i=st.fishItems.indexOf(b.dataset.id), mx=fishMax();
    if(i>=0) st.fishItems.splice(i,1);
    else if(st.fishItems.length>=mx){ fishNote(mx); return; }
    else st.fishItems.push(b.dataset.id);
    update(); }; });
}

/* ---------- כמויות (מיוחדים / עוגות / יין) ---------- */
function qtyRow(o, key, sub){
  var th = o.img ? '<img class="th" src="'+img(o.img)+'" alt="" loading="lazy">' : '';
  return '<div class="qrow" data-k="'+key+'" data-id="'+esc(o.id)+'">'+th+
    '<span class="tx">'+esc(o.n)+'<small>'+(sub!=null?esc(sub):esc(o.unit||"")+(o.price?' · '+o.price+' ₪':''))+'</small></span>'+
    '<span class="qty"><button type="button" data-a="-" aria-label="פחות">−</button><span class="n">0</span><button type="button" data-a="+" aria-label="עוד">+</button></span></div>';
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
  w.innerHTML='<div class="gh"><h3>'+title+'</h3><span class="gsub">'+sub+'</span></div><div class="opts">'+list.map(function(o){ return qtyRow(o,key); }).join("")+'</div>';
  bindQty(w,key);
}

/* ---------- קינוחים ---------- */
function renderDesserts(){
  var w=$("#g-desserts"), K=E.kos;
  w.innerHTML='<div class="gh"><h3>קינוחים</h3><span class="gsub">בתוספת</span></div>'+
    '<div class="svc"><h4>'+esc(K.n)+'</h4><div class="gsub" style="margin:-2px 0 8px">+'+K.add+' ₪ לסועד · לכל הסועדים באירוע · '+esc(K.types)+'</div>'+
    '<div class="seg" id="kosSeg"><button type="button" data-v="no">לא, תודה</button><button type="button" data-v="yes">כן, לכל הסועדים</button></div></div>'+
    '<div class="subh">עוגות פס של ביסקוטי <small>('+esc(E.dessertsNote)+')</small></div>'+
    '<div class="opts">'+E.desserts.map(function(o){ return qtyRow(o,"desserts",o.d+(o.parve?" · פרווה":"")+" · "+o.price+" ₪ לעוגה"); }).join("")+'</div>';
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
    (inc ? '<div class="inc-line">'+CHECK+'כלולה בחבילת "הכל כלול"</div>'
         : '<div class="seg" id="drinkSeg"><button type="button" data-v="no">לא צריך</button><button type="button" data-v="yes">כן, להוסיף שתייה קלה</button></div>')+
    '<div id="drinkPick"'+(st.drinks?'':' hidden')+'><div class="gsub" style="margin:10px 0 8px">אילו סוגים? (אפשר כמה)</div><div class="chips" id="drinkTypes">'+
    D.types.map(function(t){ return '<button type="button" class="chip" data-v="'+esc(t)+'">'+esc(t)+'</button>'; }).join("")+'</div>'+
    '<div class="hint" id="drinkHint"></div></div>';
  if(!inc){ segInit("#drinkSeg", function(v){ st.drinks=(v==="yes"); $("#drinkPick").hidden=!st.drinks; update(); }); segSet("#drinkSeg", st.drinks?"yes":"no"); }
  $$("#drinkTypes .chip").forEach(function(c){ c.onclick=function(){
    var i=st.drinkTypes.indexOf(c.dataset.v); if(i>=0) st.drinkTypes.splice(i,1); else st.drinkTypes.push(c.dataset.v); update(); }; });
}

/* ---------- יין ---------- */
function wineIncluded(){ var P=curPkg(); return P.winePer ? Math.ceil(guests()/P.winePer) : 0; }
function wineItems(seriesIds){
  var out=[];
  E.wineSeries.forEach(function(s){ if(seriesIds && seriesIds.indexOf(s.id)<0) return;
    s.types.forEach(function(t){ out.push({ id:s.id+":"+t, n:s.n.replace("סדרת ","")+" · "+t, price:s.price, s:s }); }); });
  return out;
}
function renderWine(){
  var w=$("#g-wine"), P=curPkg();
  if(P.winePer){
    var list=wineItems(["amuka"]);
    w.innerHTML='<div class="gh"><h3>יין — כלול בחבילה</h3><span class="counter" id="c-wine"></span></div>'+
      '<div class="gsub" style="margin:-4px 0 10px">בקבוק יין לכל '+P.winePer+' סועדים, מסדרת עמוקה של אור הגנוז. בוחרים רק את הסוגים.</div>'+
      '<div class="opts">'+list.map(function(o){ return qtyRow({id:o.id,n:o.n},"wine","סדרת עמוקה"); }).join("")+'</div>';
    bindQty(w,"wine",wineIncluded);
  } else {
    var all=wineItems();
    w.innerHTML='<div class="gh"><h3>'+esc(E.wine.n)+'</h3><span class="gsub">בתוספת · כמה בקבוקים שרוצים</span></div>'+
      E.wineSeries.map(function(s){
        return '<div class="subh">'+esc(s.n)+' · '+s.price+' ₪ לבקבוק</div><div class="opts">'+
          all.filter(function(o){ return o.s===s; }).map(function(o){ return qtyRow({id:o.id,n:o.n},"wine",o.price+" ₪"); }).join("")+'</div>'; }).join("");
    bindQty(w,"wine");
  }
}

function renderServices(){
  var w=$("#g-services");
  w.innerHTML=E.services.map(function(s){
    return '<div class="svc"><h4>'+esc(s.t)+'</h4>'+(s.note?'<div class="gsub" style="margin:-2px 0 8px">'+esc(s.note)+'</div>':'')+'<div class="seg" id="sv-'+s.id+'">'+s.opts.map(function(o){
      return '<button type="button" data-v="'+esc(o)+'">'+esc(o)+'</button>'; }).join("")+'</div></div>'; }).join("");
  E.services.forEach(function(s){
    if(!st.services[s.id] || s.opts.indexOf(st.services[s.id])<0) st.services[s.id]=s.opts[0];
    segInit("#sv-"+s.id, function(v){ st.services[s.id]=v; update(); });
    segSet("#sv-"+s.id, st.services[s.id]);
  });
}

/* ---------- חבילות ---------- */
function curPkg(){ return find(E.packages, st.pkg) || E.packages[0]; }
/* כמה סוגי דג מותר לפי מספר המנות */
function fishMax(){ var g=guests(), n=1; (E.fishCourse.tiers||[]).forEach(function(t){ if(g>=t.min) n=t.n; }); return n; }
/* כמה סוגים נבחרו — המחיר לפי הדג היקר מביניהם */
function fishAdd(){ var a=E.fishCourse.add; st.fishItems.forEach(function(id){ var f=find(E.mains,id); if(f && f.fishAdd && f.fishAdd>a) a=f.fishAdd; }); return a; }
function renderPackages(){
  var w=$("#pkgLine");
  w.className="pkgs";
  w.innerHTML=E.packages.map(function(p){
    return '<button type="button" class="pkg" data-id="'+p.id+'">'+(p.badge?'<span class="pkg-badge">'+esc(p.badge)+'</span>':'')+
      '<span class="pkg-n">'+esc(p.name)+'</span><span class="pkg-p">'+p.price+' ₪ <small>לסועד</small></span><span class="pkg-d">'+esc(p.desc)+'</span></button>';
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
  if(st.fish==="yes"){ var fa=fishAdd(); per+=fa; lines.push(["מנת דגים כמנת ביניים", fa]); }
  if(st.kos){ per+=E.kos.add; lines.push([E.kos.n, E.kos.add]); }
  if(E.pkg.smallMin && g>=E.pkg.smallMin && g<E.pkg.minGuests){ per+=E.pkg.smallAdd; lines.push(["אירוע קטן ("+E.pkg.smallMin+"–"+(E.pkg.minGuests-1)+" סועדים)", E.pkg.smallAdd]); }
  var extras=0, xl=[];
  Object.keys(st.specials).forEach(function(id){ var o=find(E.specials,id); if(o){ extras+=o.price*st.specials[id]; xl.push([o.n+" "+o.unit+" ×"+st.specials[id], o.price*st.specials[id]]); } });
  Object.keys(st.desserts).forEach(function(id){ var o=find(E.desserts,id); if(o&&o.price){ extras+=o.price*st.desserts[id]; xl.push([o.n+" ×"+st.desserts[id], o.price*st.desserts[id]]); } });
  if(!P.winePer){ wineItems().forEach(function(o){ var q=st.wine[o.id]; if(q){ extras+=o.price*q; xl.push(["יין "+o.n+" ×"+q, o.price*q]); } }); }
  if(!isPickup()){ var a=areaObj(); if(a && a.fee){ extras+=a.fee; xl.push(["משלוח — "+a.n, a.fee]); } }
  return { P:P, g:g, per:per, lines:lines, extras:extras, xl:xl, food:per*g, total:per*g+extras };
}

/* מה שאין לו מחיר קבוע באתר */
function unpricedList(P){
  var out=[];
  if(st.services.serving && st.services.serving!==E.services[0].opts[0]) out.push("מלצרים (צוות חיצוני, נסגר בנפרד)");
  if(!isPickup()){ var a=areaObj(); if(!a) out.push("משלוח (לפי האזור)"); else if(!a.fee) out.push("משלוח ל"+a.n); }
  if(st.drinks && !(P.locks&&P.locks.drinks)) out.push("שתייה קלה");
  return out;
}
function unpricedNote(P){
  var u=unpricedList(P);
  return u.length ? "בתוספת: "+u.join(" · ")+" — את המחיר של אלה נאשר מולכם בטלפון." : (P.locks?"כולל שתייה קלה ויין.":"");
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
    if(c){ c.textContent="נבחרו "+arr.length+" מתוך "+lim; c.className="counter"+(arr.length===lim?" full":""); }
  });
  var vm=st.mains.indexOf("vegan-memula")>=0, mp=$("#memulaPick");
  if(mp){ mp.hidden=!vm; $$(".chip",mp).forEach(function(c){ c.classList.toggle("on", st.memula.indexOf(c.dataset.v)>=0); }); }
  var fmx=fishMax(); if(st.fishItems.length>fmx){ st.fishItems.splice(fmx); fishNote(fmx, true); }
  $$('#fishPick .opt-i').forEach(function(b){ b.classList.toggle("on", st.fishItems.indexOf(b.dataset.id)>=0); });
  var cf=$("#c-fish"); if(cf){ cf.textContent="נבחרו "+st.fishItems.length+" מתוך "+fmx; cf.className="counter"+(st.fishItems.length===fmx?" full":""); }
  var P=curPkg();
  if(P.winePer){
    var cap=wineIncluded();
    while(sumObj(st.wine)>cap){ var ks=Object.keys(st.wine), k2=ks[ks.length-1]; st.wine[k2]--; if(!st.wine[k2]) delete st.wine[k2]; }
    var cw=$("#c-wine"); if(cw){ cw.textContent="נבחרו "+sumObj(st.wine)+" מתוך "+cap+" בקבוקים"; cw.className="counter"+(cap&&sumObj(st.wine)===cap?" full":""); }
  }
  ["specials","desserts","wine"].forEach(function(k){
    $$('.qrow[data-k="'+k+'"]').forEach(function(r){ var q=st[k][r.dataset.id]||0; $(".n",r).textContent=q; r.classList.toggle("on",q>0); });
  });
  $$("#drinkTypes .chip").forEach(function(c){ c.classList.toggle("on", st.drinkTypes.indexOf(c.dataset.v)>=0); });
  var dh=$("#drinkHint"); if(dh) dh.textContent = guests() ? "ל-"+guests()+" סועדים מומלץ כ-"+bottles()+" בקבוקים של 1.5 ליטר (בערך חצי ליטר לאדם)." : "";
  $$("#areas .chip").forEach(function(c){ c.classList.toggle("on", c.dataset.v===st.area); });
  var a=areaObj(), ah=$("#areaHint");
  ah.textContent = !a ? "" : (a.fee ? "משלוח ל"+a.n.replace(/^ה/,"")+": "+a.fee+" ₪" : E.deliveryOtherNote+".");

  var c=calc(), g=c.g;
  var hint=$("#guestHint");
  var sm=E.pkg.smallMin||E.pkg.minGuests;
  if(g && g<sm){ hint.textContent="ההזמנה באתר היא מ-"+E.pkg.minGuests+" סועדים. לאירוע קטן יותר — דברו איתנו בטלפון."; hint.classList.add("warn"); }
  else if(g && g<E.pkg.minGuests){ hint.textContent="מינימום "+E.pkg.minGuests+" סועדים. לאירוע של "+sm+"–"+(E.pkg.minGuests-1)+" סועדים יש תוספת של "+E.pkg.smallAdd+" ₪ לסועד."; hint.classList.remove("warn"); }
  else { hint.textContent = g ? "מחשבים לפי "+g+" סועדים" : ""; hint.classList.remove("warn"); }

  var h='<div class="er"><span>'+esc(c.P.name)+' ('+c.P.price+' ₪) × '+g+' סועדים</span><span>'+fmt(c.P.price*g)+'</span></div>';
  c.lines.forEach(function(l){ h+='<div class="er"><span>'+esc(l[0])+' (+'+l[1]+' ₪ × '+g+')</span><span>'+fmt(l[1]*g)+'</span></div>'; });
  c.xl.forEach(function(l){ h+='<div class="er"><span>'+esc(l[0])+'</span><span>'+fmt(l[1])+'</span></div>'; });
  h+='<div class="er tot"><span>סה״כ לתשלום<br><small style="font-weight:500;opacity:.8">'+fmt(c.per)+' לסועד</small></span><b>'+fmt(c.total)+'</b></div>';
  h+='<div class="note">המחיר כולל מע״מ. '+unpricedNote(c.P)+'</div>';
  $("#estimate").innerHTML=h;

  var picked=st.salads.length+st.mains.length+st.sides.length;
  $("#sbMain").textContent = g+" סועדים · כ-"+fmt(c.total);
  $("#sbSub").textContent = "סלטים "+st.salads.length+"/"+LIM.salads+" · עיקריות "+st.mains.length+"/"+LIM.mains+" · תוספות "+st.sides.length+"/"+LIM.sides;
  $("#sumbar").classList.toggle("on", picked>0 || window.scrollY>window.innerHeight*0.9);
  save();
}

/* ---------- שמירה מקומית ---------- */
var KEY="shemtov_event_quote_v2";
function fields(){ return ["f-date","f-time","f-guests","f-loc","f-notes","f-name","f-phone","f-email"]; }
function save(){
  try{ var f={}; fields().forEach(function(id){ f[id]=$("#"+id).value; }); localStorage.setItem(KEY, JSON.stringify({st:st,f:f})); }catch(e){}
}
function load(){
  try{
    var d=JSON.parse(localStorage.getItem(KEY)||"null"); if(!d) return;
    Object.keys(d.st||{}).forEach(function(k){ st[k]=d.st[k]; });
    if(!Array.isArray(st.fishItems)) st.fishItems=[];
    if(st.fishItem){ if(st.fishItems.indexOf(st.fishItem)<0) st.fishItems.push(st.fishItem); delete st.fishItem; }
    Object.keys(d.f||{}).forEach(function(id){ var el=$("#"+id); if(el && d.f[id]!=null && id!=="f-time") el.value=d.f[id]; });
    st._time = d.f && d.f["f-time"];
  }catch(e){}
}
function applyLoaded(){
  $$("#eventTypes .chip").forEach(function(x){ x.classList.toggle("on", x.dataset.v===st.type); });
  segSet("#delivery", st.delivery); applyDelivery();
  segSet("#fishCourse", st.fish); $("#fishPick").hidden=(st.fish!=="yes");
  buildTimes(); if(st._time && $('#f-time option[value="'+st._time+'"]')) $("#f-time").value=st._time;
}

/* ---------- סיכום ושליחה ---------- */
function names(list, ids){
  return ids.map(function(id){ var o=find(list,id); if(!o) return null;
    return "• "+o.n+(o.add?" (+"+o.add+" ₪)":"")+(o.id==="vegan-memula"?": "+(st.memula.length?st.memula.join(", "):"2 סוגים לבחירה"):""); }).filter(Boolean).join("\n");
}
function fmtDate(v){ if(!v) return "—"; var p=v.split("-"); var d=new Date(+p[0],+p[1]-1,+p[2]);
  var days=["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"]; return "יום "+days[d.getDay()]+" "+p[2]+"/"+p[1]+"/"+p[0]; }
function buildSummary(){
  var c=calc(), v=function(id){ return ($("#"+id).value||"").trim(); }, P=curPkg();
  var L=[];
  L.push("בס״ד — הזמנת אירוע מהאתר");
  L.push("");
  L.push("*פרטי המזמין*");
  L.push("שם: "+v("f-name")); L.push("טלפון: "+v("f-phone")); if(v("f-email")) L.push("אימייל: "+v("f-email"));
  L.push("");
  L.push("*האירוע*");
  L.push("סוג: "+(st.type||"—"));
  L.push("תאריך: "+fmtDate(v("f-date")));
  L.push((isPickup()?"שעת איסוף: ":"שעת הגעת האוכל: ")+(v("f-time")||"—"));
  L.push("סועדים: "+c.g);
  var a=areaObj();
  L.push("אספקה: "+st.delivery+(isPickup()?"":(a?" — "+a.n+(a.fee?" ("+a.fee+" ₪)":" (עלות משלוח לעדכון)"):"")+(v("f-loc")?" — "+v("f-loc"):"")));
  L.push("");
  L.push("*החבילה — "+P.name+" "+P.price+" ₪ לסועד*"+(P.locks?" (כולל שתייה קלה ויין)":""));
  L.push("סלטים ומטבלים ("+st.salads.length+"/"+LIM.salads+"):"); L.push(names(E.salads,st.salads)||"• לא נבחרו");
  L.push("עיקריות ("+st.mains.length+"/"+LIM.mains+"):"); L.push(names(E.mains,st.mains)||"• לא נבחרו");
  if(st.fish==="yes"){ var fn=st.fishItems.map(function(id){ var f=find(E.mains,id); return f?f.n:null; }).filter(Boolean); L.push("מנת דגים כמנת ביניים (+"+fishAdd()+" ₪ לסועד): "+(fn.length?fn.join(" · "):"לבחירה")+(fn.length>1?" ("+fn.length+" סוגים)":"")); }
  L.push("תוספות ("+st.sides.length+"/"+LIM.sides+"):"); L.push(names(E.sides,st.sides)||"• לא נבחרו");
  var r=find(E.rolls,st.roll); L.push("לחמנייה: "+(r?r.n:"")+(r&&r.add?" (+"+r.add+" ₪)":""));
  var sp=Object.keys(st.specials); if(sp.length){ L.push("מיוחדים:"); sp.forEach(function(id){ var o=find(E.specials,id); if(o) L.push("• "+o.n+" "+o.unit+" × "+st.specials[id]); }); }
  if(st.kos) L.push("קינוחי כוס של ביסקוטי לכל "+c.g+" הסועדים (+"+E.kos.add+" ₪ לסועד)");
  var ds=Object.keys(st.desserts); if(ds.length){ L.push("עוגות פס:"); ds.forEach(function(id){ var o=find(E.desserts,id); if(o) L.push("• "+o.n+" × "+st.desserts[id]); }); }
  L.push("");
  L.push("*שתייה ויין*");
  if(st.drinks) L.push("שתייה קלה (בקבוקי 1.5 ליטר, מומלץ כ-"+bottles()+"): "+(st.drinkTypes.length?st.drinkTypes.join(", "):"לבחירה"));
  else L.push("שתייה קלה: לא צריך");
  var wk=Object.keys(st.wine);
  if(P.winePer) L.push("יין כלול ("+wineIncluded()+" בקבוקי עמוקה): "+(wk.length?wk.map(function(k){ return k.split(":")[1]+" ×"+st.wine[k]; }).join(", "):"סוגים לבחירה"));
  else if(wk.length) L.push("יין: "+wk.map(function(k){ var s=find(E.wineSeries,k.split(":")[0]); return (s?s.n.replace("סדרת ",""):"")+" "+k.split(":")[1]+" ×"+st.wine[k]; }).join(", "));
  L.push("");
  L.push("*שירות*");
  E.services.forEach(function(s){ L.push(s.t+": "+st.services[s.id]+(s.id==="serving"&&st.services[s.id]!==s.opts[0]?" (לסגור בנפרד)":"")); });
  if(v("f-notes")) { L.push(""); L.push("*הערות:* "+v("f-notes")); }
  L.push("");
  L.push("*סה״כ לתשלום: "+fmt(c.total)+"* ("+fmt(c.per)+" לסועד × "+c.g+(c.extras?" + תוספות "+fmt(c.extras):"")+")");
  var un=unpricedList(c.P); if(un.length) L.push("בתוספת מחיר לתיאום: "+un.join(", "));
  return { text:L.join("\n"), c:c };
}
function validate(){
  var errs=[], bad=[];
  if(!$("#f-name").value.trim()){ errs.push("שם מלא"); bad.push("f-name"); }
  var ph=$("#f-phone").value.replace(/[^\d]/g,""); if(ph.length<9){ errs.push("טלפון תקין"); bad.push("f-phone"); }
  if(!$("#f-date").value){ errs.push("תאריך האירוע"); bad.push("f-date"); }
  else if(dayOf()===6){ errs.push("תאריך שאינו שבת"); bad.push("f-date"); }
  ["salads","mains","sides"].forEach(function(k){ st[k].forEach(function(id){ var it=find(E[k],id); if(!dayOk(it)) errs.push(it.daysMsg||"מנה שלא זמינה ביום שנבחר"); }); });
  if(!$("#f-time").value){ errs.push(isPickup()?"שעת איסוף":"שעת הגעת האוכל"); bad.push("f-time"); }
  if(!guests()){ errs.push("מספר סועדים"); bad.push("f-guests"); }
  if(!isPickup() && !st.area){ errs.push("אזור המשלוח"); }
  fields().forEach(function(id){ $("#"+id).classList.toggle("bad", bad.indexOf(id)>=0); });
  return errs;
}
function submit(e){
  e.preventDefault();
  if($("#f-bot").value) return;
  var errs=validate(), box=$("#errbox");
  if(errs.length){ box.hidden=false; box.textContent="חסר לנו: "+errs.join(" · "); var fb=$(".bad"); if(fb){ fb.scrollIntoView({behavior:"smooth",block:"center"}); } return; }
  box.hidden=true;
  var s=buildSummary(), wa=waUrl(s.text);
  var win=null; try{ win=window.open(wa,"_blank"); }catch(_){}
  var v=function(id){ return ($("#"+id).value||"").trim(); }, a=areaObj();
  var data={ "form-name":"event-quote", name:v("f-name"), phone:v("f-phone"), email:v("f-email"), event_type:st.type||"",
    event_date:v("f-date"), event_time:v("f-time"), guests:String(s.c.g), location:(a&&!isPickup()?a.n+" — ":"")+v("f-loc"), delivery:st.delivery,
    estimate:fmt(s.c.total), summary:s.text };
  var body=Object.keys(data).map(function(k){ return encodeURIComponent(k)+"="+encodeURIComponent(data[k]); }).join("&");
  try{ fetch("https://shemtov-deli.netlify.app/", { method:"POST", mode:"no-cors", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:body, keepalive:true }).catch(function(){}); }catch(_){}
  $("#doneWa").href=wa; $("#doneSum").textContent=s.text;
  $("#doneTxt").textContent = win ? "פתחנו לכם את הוואטסאפ עם ההזמנה המוכנה — רק ללחוץ ״שליחה״. אם זה לא נפתח, לחצו על הכפתור." : "לחצו על הכפתור כדי לשלוח לנו את ההזמנה בוואטסאפ — היא כבר כתובה ומוכנה.";
  $("#done").hidden=false;
  try{ if(window.fbq) fbq("track","Lead"); }catch(_){}
}

function init(){
  load();
  ["salads","mains","sides"].forEach(function(k){ st[k]=(st[k]||[]).filter(function(id){ return find(E[k],id); }); });
  ["specials","desserts"].forEach(function(k){ st[k]=st[k]||{}; Object.keys(st[k]).forEach(function(id){ if(!find(E[k],id)) delete st[k][id]; }); });
  st.wine=st.wine||{}; st.memula=st.memula||[]; st.drinkTypes=st.drinkTypes||[];
  if(st.delivery.indexOf("איסוף")!==0) st.delivery="משלוח למקום האירוע";
  renderStatic();
  renderGroup("salads","סלטים ומטבלים",E.salads,E.pkg.salads,"");
  renderGroup("mains","מנות עיקריות",E.mains,E.pkg.mains,"דג, עוף, בקר או טבעוני — 2 לבחירה");
  renderMemula();
  renderFishPick();
  renderGroup("sides","תוספות",E.sides,E.pkg.sides,"");
  renderRolls();
  renderQty("specials","מיוחדים","בתוספת, לפי כמות",E.specials);
  renderDesserts();
  renderServices();
  applyLoaded();
  applyPkg();
  fields().forEach(function(id){ var el=$("#"+id); el.addEventListener(el.tagName==="SELECT"?"change":"input", function(){ el.classList.remove("bad"); save(); }); });
  $("#qf").addEventListener("submit", submit);
  $("#doneClose").onclick=function(){ $("#done").hidden=true; };
  $("#doneCopy").onclick=function(){ var t=$("#doneSum").textContent;
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ $("#doneCopy").textContent="הועתק ✓"; }).catch(function(){}); };
  window.addEventListener("scroll", function(){ var on=window.scrollY>window.innerHeight*0.9 || (st.salads.length+st.mains.length+st.sides.length)>0; $("#sumbar").classList.toggle("on", on); }, {passive:true});
  update();
}
init();
/* ממשק קטן לבוט: בחירת אזור / חבילה */
window.EVPAGE = { setArea:function(id){ st.area=id; update(); }, setPkg:function(id){ st.pkg=id; st.wine={}; applyPkg(); update(); } };
})();

/* ---- עיצוב כהה / בהיר — אותה בחירה כמו באתר הראשי ---- */
(function(){
  var KEY="shemtov_design_v1", btn=document.getElementById("themeToggle");
  function label(){ var l=btn&&btn.querySelector(".tt-label"); if(l) l.textContent=document.body.classList.contains("theme-dark")?"בהיר":"כהה"; }
  if(btn) btn.addEventListener("click",function(){
    var dark=!document.body.classList.contains("theme-dark");
    document.body.classList.toggle("theme-dark",dark);
    try{ localStorage.setItem(KEY,dark?"dark":"min"); }catch(e){}
    label();
  });
  label();
})();
