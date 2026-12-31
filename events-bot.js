/* ============================================================
   מעדניית שם טוב — בוט האירועים
   • שאלות חופשיות → אותו "מוח" של הבוט הכללי באתר (base44),
     יחד עם כל המידע על תפריט האירועים מתוך events-content.js.
   • "לתכנן את האירוע" → שאלות קצרות על האירוע, הערכת מחיר,
     מילוי אוטומטי של הטופס בדף ושליחה בוואטסאפ.
   • כבוי בשבת: משישי 15:00 עד שעה אחרי צאת השבת בחיפה.
   ============================================================ */
(function(){
var E = window.EV; if(!E) return;
var API = "https://vesper-11028d75.base44.app/functions/siteChat";
var AV = "https://shemtov-deli.netlify.app/assets/bot-avatar.png";
var KEY = "shemtov_event_bot_v1";

/* ---------- שבת ----------
   כבוי משישי 15:00. חוזר במוצ״ש שעה אחרי צאת השבת בחיפה
   (השמש 8.5 מעלות מתחת לאופק), מחושב מחדש בכל שבוע. אור ביקש 19.12.26 */
var SRC = document.currentScript && document.currentScript.src;
function tzeitUTC(y,mo,d){
  var R=Math.PI/180, lat=32.794, lon=34.990, lh=lon/15;
  var N=Math.round((Date.UTC(y,mo-1,d)-Date.UTC(y,0,0))/864e5), t=N+((18-lh)/24);
  var M=0.9856*t-3.289;
  var L=(M+1.916*Math.sin(M*R)+0.020*Math.sin(2*M*R)+282.634+360)%360;
  var RA=(Math.atan(0.91764*Math.tan(L*R))/R+360)%360;
  RA=(RA+(Math.floor(L/90)*90-Math.floor(RA/90)*90))/15;
  var sd=0.39782*Math.sin(L*R), cd=Math.cos(Math.asin(sd));
  var ch=(Math.cos(98.5*R)-sd*Math.sin(lat*R))/(cd*Math.cos(lat*R));
  var H=Math.acos(ch)/R/15, T=H+RA-0.06571*t-6.622;
  var ut=((T-lh)%24+24)%24;
  return Date.UTC(y,mo-1,d)+ut*36e5;
}
function isShabbat(){
  try{
    var now=new Date();
    var p = new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Jerusalem",weekday:"short",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(now);
    var o={}; p.forEach(function(x){ o[x.type]=x.value; });
    var m = (parseInt(o.hour,10)%24)*60 + parseInt(o.minute,10);
    if(o.weekday==="Fri") return m>=15*60;
    if(o.weekday==="Sat") return now.getTime() < tzeitUTC(+o.year,+o.month,+o.day) + 60*6e4;
    return false;
  }catch(e){ return false; }
}
if(isShabbat()){
  /* הדף נשאר פתוח? הבוט יופיע לבד כשהשבת נגמרת */
  var waitT=setInterval(function(){ if(!isShabbat() && SRC){ clearInterval(waitT); var s=document.createElement("script"); s.src=SRC; document.body.appendChild(s); } }, 60000);
  return;
}

/* ---------- עזרים ---------- */
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
function fmt(n){ return Math.round(n).toLocaleString("he-IL")+" ₪"; }
function waUrl(t){ return "https://wa.me/"+E.contact.whatsapp+"?text="+encodeURIComponent(t); }
function $(s,r){ return (r||document).querySelector(s); }
function names(list){ return list.map(function(o){ return o.n+(o.add?" (+"+o.add+" ₪ לסועד)":""); }).join(", "); }
function find0(id){ for(var i=0;i<E.mains.length;i++) if(E.mains[i].id===id) return E.mains[i]; return {pick:[]}; }
function byId(list,id){ for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null; }
var P = E.pkg, PK = E.packages;

function mainsBySec(){ var out=[], sec=null; E.mains.forEach(function(o){ if(o.sec!==sec){ sec=o.sec; out.push(sec+": "); } out[out.length-1]+=(out[out.length-1].slice(-2)===": "?"":", ")+o.n+(o.add?" (+"+o.add+" ₪)":"")+(o.pick?" — "+o.pickN+" סוגים מתוך: "+o.pick.join(", "):""); }); return out.join(" | "); }
function deliveryText(){ var g={}; E.delivery.forEach(function(d){ if(d.fee){ (g[d.fee]=g[d.fee]||[]).push(d.n); } }); return Object.keys(g).map(function(f){ return g[f].join(", ")+" — "+f+" ₪"; }).join(" · ")+" · אזור אחר — "+E.deliveryOtherNote; }
function hoursText(){ var H=E.hours; return "א׳–ה׳ "+H.from+"–"+H.to+", ו׳ "+H.from+"–"+H.fridayTo+", בשבת אין"; }

/* ---------- המידע שהבוט הכללי מקבל על האירועים ---------- */
function context(){
  var L=[];
  if(window.SHEMTOV_LANG==="en") L.push("[הלקוח גולש בדף באנגלית — עונים לו באנגלית בלבד, בקצרה ובחום.]");
  L.push("[מידע רשמי ומעודכן מדף ההזמנה לאירועים של מעדניית שם טוב. הלקוח נמצא עכשיו בדף האירועים. בשאלות על אירועים וקייטרינג עונים לפי המידע הזה בלבד, ולא מציעים מנות או מחירים מהתפריט השבועי. מה שלא מופיע כאן — אומרים שנבדוק ונחזור, ומפנים לוואטסאפ האירועים "+E.contact.whatsappDisplay+".]");
  L.push("חבילות (מחיר לסועד, כולל מע״מ, החל מ-): "+PK.map(function(p){ return p.name+" החל מ-"+p.price+" ₪ — "+p.desc; }).join(" | "));
  L.push("מנת הבסיס כוללת: "+P.includes.join(", ")+".");
  L.push("מינימום "+P.minGuests+" סועדים. פחות מזה — בתיאום בטלפון.");
  L.push("סלטים ומטבלים ("+P.salads+" לבחירה, מטבל נחשב כאחד הסלטים): "+names(E.salads)+".");
  L.push("מנות עיקריות ("+P.mains+" לבחירה): "+mainsBySec()+".");
  L.push("מנת דגים כמנת ביניים, בנוסף לעיקריות: +"+E.fishCourse.add+" ₪ לסועד (סלמון +"+E.fishCourse.salmonAdd+" ₪). כמה סוגי דג אפשר לבחור: "+E.fishCourse.tiersText+". כשבוחרים כמה סוגים, המחיר לפי הדג היקר מביניהם.");
  L.push("תוספות ("+P.sides+" לבחירה): "+names(E.sides)+".");
  L.push("לחמנייה: "+names(E.rolls)+".");
  L.push("מיוחדים בתוספת: "+E.specials.map(function(o){ return o.n+" "+o.unit+" "+o.price+" ₪"; }).join(", ")+".");
  L.push("קינוחים: "+E.kos.n+" +"+E.kos.add+" ₪ לסועד, רק לכל הסועדים באירוע. עוגות פס של ביסקוטי: "+E.desserts.map(function(o){ return o.n+(o.parve?" (פרווה)":"")+" "+o.price+" ₪"; }).join(", ")+".");
  L.push("שתייה קלה ("+E.drinks.size+"): "+E.drinks.types.join(", ")+". כלולה בחבילת הכל כלול; בחבילת הבסיס — בתוספת, בתיאום. המלצה: בקבוק לכל "+E.drinks.perBottle+" סועדים.");
  L.push("יין אור הגנוז: "+E.wineSeries.map(function(w){ return w.n+" "+w.price+" ₪ לבקבוק ("+w.types.join(", ")+")"; }).join(" | ")+". בחבילת הבסיס מוסיפים כמה בקבוקים שרוצים. בחבילת הכל כלול: בקבוק יין לכל 8 סועדים מסדרת עמוקה, בוחרים רק סוגים.");
  L.push("מלצרים: צוות חיצוני, המחיר נסגר בנפרד לפי גודל האירוע (אין לציין מחיר למלצר). אין שירות של שמירה על חום (צ׳יפינג).");
  L.push("משלוח לאירועים עד מקום האירוע: "+deliveryText()+". שעות הגעה ואיסוף: "+hoursText()+". אפשר גם איסוף עצמי מ"+E.contact.address+". זה לא חלון המשלוחים השבועי של ההזמנות הרגילות.");
  L.push("אלרגיות: "+E.allergyNote);
  L.push("הערות: "+E.notes.join(". ")+".");
  L.push("כשרות: "+E.contact.kashrut+". טלפון: "+E.contact.phone+". וואטסאפ אירועים: "+E.contact.whatsappDisplay+".");
  L.push("סוגי אירועים: "+E.eventTypes.join(", ")+".");
  L.push("בדף יש טופס: בוחרים מנות, המחיר מתחשב תוך כדי, ושולחים את ההזמנה בוואטסאפ.");
  return L.join("\n");
}

/* ---------- תשובות מהירות (בלי לחכות לשרת) ---------- */
var QUICK = {
  price: function(){
    return "המחיר לסועד, כולל מע״מ:\n"+PK.map(function(p){ return "• "+p.name+" — החל מ-"+p.price+" ₪ ("+p.desc+")"; }).join("\n")+
      "\n\nמינימום "+P.minGuests+" סועדים. משלוח: "+deliveryText()+"."+
      "\nמנת דגים כמנת ביניים: +"+E.fishCourse.add+" ₪ לסועד. מלצרים: נסגר בנפרד, לפי גודל האירוע."+
      "\n\nרוצים שאחשב לכם לפי מספר האורחים?";
  },
  inc: function(){
    return "מנת הבסיס ("+PK[0].price+" ₪ לסועד) כוללת:\n"+P.includes.map(function(t){ return "• "+t; }).join("\n")+
      "\n\nיש "+E.salads.length+" סלטים, "+E.mains.length+" עיקריות ו-"+E.sides.length+" תוספות לבחירה. את המנות בוחרים בטופס שבדף.";
  },
  diff: function(){
    var a=PK[0], b=PK[1]||PK[0];
    return "• "+a.name+" — "+a.price+" ₪: "+a.desc+".\n• "+b.name+" — "+b.price+" ₪: "+b.desc+".\n\nבחבילת "+b.name+" לא צריך לדאוג לשתייה וליין: שתייה קלה, ובקבוק יין לכל 8 סועדים.";
  },
  kosher: function(){
    return "בס״ד. "+E.contact.kashrut+".\n"+E.notes[0]+".";
  }
};

/* ---------- תשובות מתוך תפריט האירועים (מנות, קטגוריות, כללים) ---------- */
function norm(s){ return String(s||"").replace(/קוגל/g,"קיגל").replace(/[״"׳'`]/g,"").replace(/[—–\-\/,.?!:()]/g," ").replace(/\s+/g," ").trim(); }
var STOP=" סלט עם של ברוטב רוטב אדום בתנור אפויים אפויה אפוי הרבה לימון שמן זית ושמן במרינדה עשבי תיבול הבית פיקנטי חריף ממולא מטוגן מבושלים ירקות לבן ישראלי פילה בשר בשרי לבחירה יחידות ";
var CATS=[
  {k:"salads", t:"סלטים ומטבלים", lim:function(){ return P.salads+" לבחירה"; }},
  {k:"mains", t:"מנות עיקריות", lim:function(){ return P.mains+" לבחירה"; }},
  {k:"sides", t:"תוספות", lim:function(){ return P.sides+" לבחירה"; }},
  {k:"rolls", t:"לחמנייה", lim:function(){ return "אחת לכל סועד"; }},
  {k:"specials", t:"מיוחדים", lim:function(){ return "בתוספת, לפי כמות"; }},
  {k:"desserts", t:"קינוחים", lim:function(){ return "בתוספת"; }}
];
function itemLine(o, k){
  var p = o.price ? " — "+o.price+" ₪ ל"+(o.unit||"יחידה") : (o.add?" (+"+o.add+" ₪ לסועד)":"");
  return o.n+(o.id==="chamin"&&o.note?" ("+o.note+")":"")+p+(o.pick?" ("+o.pickN+" סוגים מתוך: "+o.pick.join(", ")+")":"");
}
function listCat(c){ return c.t+" ("+c.lim()+"):\n"+E[c.k].map(function(o){ return "• "+itemLine(o,c.k); }).join("\n"); }
function localAnswer(raw){
  var t=" "+norm(raw)+" ", out=[], hits=[];
  // מנות שהלקוח שאל עליהן בשם
  CATS.forEach(function(c){ E[c.k].forEach(function(o){
    var words=norm(o.n).split(" ").filter(function(w){ return w.length>=3 && STOP.indexOf(" "+w+" ")<0; });
    var sc=words.filter(function(w){ return t.indexOf(w)>=0; }).length;
    if(sc) hits.push({o:o,c:c,sc:sc});
  }); });
  var best=0; hits.forEach(function(h){ if(h.sc>best) best=h.sc; });
  hits=hits.filter(function(h){ return h.sc===best; });
  if(hits.length && hits.length<=6){
    out.push("כן, יש לנו בתפריט האירועים:\n"+hits.map(function(h){ return "• "+itemLine(h.o,h.c.k)+" — "+h.c.t+" ("+h.c.lim()+")"; }).join("\n"));
  }
  var asked=function(re){ return re.test(t); };
  if(asked(/סלטים|איזה סלט|אילו סלט|איזה סלטים|מטבל|רטבים|ממרחים/)) out.push(listCat(CATS[0]));
  if(asked(/איזה עיקריות|אילו עיקריות|מה העיקריות|מנות עיקריות|איזה בשר|יש בשר|מנות בשר/) || (!hits.length && asked(/עיקרי/))) out.push(E.mains.length+" עיקריות, "+P.mains+" לבחירה:\n"+mainsBySec().replace(/ \| /g,"\n"));
  if(asked(/תוספות|איזה תוספ|אילו תוספ/) && !asked(/תוספת מחיר|בתוספת/)) out.push(listCat(CATS[2]));
  if(asked(/לחמני|לחם|חלה|חלות|מזונות|המוציא/)) out.push(listCat(CATS[3]));
  if(asked(/מיוחדים|קיגל|קוגל|לביבות|ורניקס|בלינצ|פשטיד/) && !hits.length) out.push(listCat(CATS[4]));
  if(asked(/קינוח|עוגה|עוגות|מתוקים|ביסקוטי/)) out.push(E.kos.n+": +"+E.kos.add+" ₪ לסועד, לכל הסועדים באירוע (לא רק לחלק מהם).\n"+"עוגות פס של ביסקוטי:\n"+E.desserts.map(function(o){ return "• "+o.n+(o.parve?" (פרווה)":"")+" — "+o.price+" ₪ — "+o.d; }).join("\n"));
  if(asked(/טבעונ|צמחונ/)) out.push("יש עיקרית טבעונית: ממולאים טבעוניים — בוחרים 2 סוגים מתוך "+find0("vegan-memula").pick.join(", ")+". הרבה מהסלטים והתוספות שלנו טבעוניים.");
  if(asked(/אלרג|רגישו|גלוטן|אגוזים/)) out.push(E.allergyNote);
  if(asked(/ילדים/)) out.push("כרגע אין מנת ילדים נפרדת בתפריט האירועים. נשמח לבדוק את זה מולכם בוואטסאפ "+E.contact.whatsappDisplay+".");
  if(asked(/ דג | דגים|מנת דג|מנת ביניים/)) out.push("מנת דגים כמנת ביניים, בנוסף ל-2 העיקריות: +"+E.fishCourse.add+" ₪ לסועד (סלמון +"+E.fishCourse.salmonAdd+" ₪).\nהדגים לבחירה: "+E.mains.filter(function(m){ return m.fish; }).map(function(m){ return m.n; }).join(", ")+".\n"+E.fishCourse.tiersText+". כשבוחרים כמה סוגים, המחיר לפי הדג היקר מביניהם.");
  if(asked(/ יין|יינות|אור הגנוז/)) out.push("יינות אור הגנוז:\n"+E.wineSeries.map(function(w){ return "• "+w.n+" — "+w.price+" ₪ לבקבוק ("+w.types.join(", ")+")"; }).join("\n")+"\n\nבחבילת הבסיס מוסיפים כמה בקבוקים שרוצים. בחבילת \"הכל כלול\" יש בקבוק יין לכל 8 סועדים מסדרת עמוקה, ובוחרים רק את הסוגים.");
  if(asked(/שתי|שתייה|שתיה| מים |קולה|סודה|בירה/)) out.push("שתייה קלה ב"+E.drinks.size+": "+E.drinks.types.join(", ")+".\nכלולה בחבילת \"הכל כלול\" ("+(PK[1]||PK[0]).price+" ₪ לסועד). בחבילת הבסיס אפשר להוסיף, והמחיר בתיאום. ממליצים על בקבוק לכל "+E.drinks.perBottle+" סועדים.");
  if(asked(/מלצר|מלצרים|הגשה|מגישים/)) out.push("מלצרים: אפשר, עם צוות חיצוני. זה נסגר איתנו בנפרד, לפי גודל האירוע.");
  if(asked(/ציפינג|על חום|לשמור חם|חימום|לחמם|ישאר חם|יישאר חם|חם באירוע/)) out.push(E.notes[1]+". אין אצלנו שירות של שמירה על חום (צ׳יפינג).");
  if(asked(/משלוח|שולחים|תביאו|להביא|מביאים|איסוף|לאסוף|אוספים|באיזה שעה|שעות|מתי מגיע/)) out.push("משלוח עד מקום האירוע:\n"+deliveryText().split(" · ").map(function(x){ return "• "+x; }).join("\n")+"\n\nשעות הגעה ואיסוף: "+hoursText()+".\nאפשר גם איסוף עצמי מהמעדנייה, "+E.contact.address+".");
  if(asked(/מינימום|כמה אנשים|כמה סועדים|מספר מינימלי|אירוע קטן/)) out.push("מינימום "+P.minGuests+" סועדים. לאירוע קטן יותר — דברו איתנו בטלפון "+E.contact.phone+".");
  if(asked(/כשר|כשרות|בדץ|השגחה|הכשר/)) out.push(QUICK.kosher());
  if(!out.length && asked(/כמה עולה|כמה זה עולה|מחיר|עלות|כמה כסף/)) out.push(QUICK.price());
  if(!out.length && asked(/מה כלול|מה מקבלים|מה יש בחבילה/)) out.push(QUICK.inc());
  return out.length ? out.join("\n\n") : null;
}

/* ---------- שאלות על האירוע ---------- */
var STEPS = [
  { k:"type",  q:"נתחיל. איזה אירוע אתם עורכים?", chips:E.eventTypes },
  { k:"date",  q:"מתי האירוע?", input:"date", chips:["עוד לא סגרנו תאריך"] },
  { k:"guests",q:"כמה אורחים בערך?", input:"number", chips:["25","30","40","50","70","100","150"] },
  { k:"place", q:"איפה האירוע?", chips:["בבית","באולם / גן אירועים","בבית כנסת","במשרד","איסוף עצמי מהמעדנייה"] },
  { k:"city",  q:"באיזה אזור?", chips:E.delivery.map(function(d){ return d.n+(d.fee?" · משלוח "+d.fee+" ₪":""); }), skip:function(a){ return /איסוף/.test(a.place||""); } },
  { k:"time",  q:"באיזו שעה? (אפשר בין "+E.hours.from+" ל-"+E.hours.to+", ובשישי עד "+E.hours.fridayTo+")", chips:["10:00","11:00","12:00","13:00","14:00","16:00","18:00","עוד לא יודעים"] },
  { k:"pkg",   q:"איזו חבילה מתאימה לכם?", chips:PK.map(function(p){ return p.name+" · "+p.price+" ₪"; }).concat(["עוד לא יודעים"]) },
  { k:"fish",  q:"להוסיף מנת דגים כמנת ביניים? (+"+E.fishCourse.add+" ₪ לסועד)", chips:["כן","לא, תודה"] },
  { k:"serve", q:"צריך מלצרים שיגישו באירוע? (צוות חיצוני, נסגר בנפרד)", chips:["כן","לא, רק אוכל","עוד לא יודעים"] },
  { k:"diet",  q:"יש טבעונים באירוע? (יש לנו עיקרית טבעונית: ממולאים)", chips:["כן","לא"] },
  { k:"name",  q:"כמעט סיימנו. איך קוראים לך?", input:"text" },
  { k:"phone", q:"ומספר טלפון, כדי שנחזור אליך לאשר?", input:"tel" }
];

/* ---------- מצב ---------- */
var S = { msgs:[], hist:[], ans:{}, step:-1, open:false };
function save(){ try{ localStorage.setItem(KEY, JSON.stringify({msgs:S.msgs.slice(-40),hist:S.hist.slice(-16),ans:S.ans,step:S.step})); }catch(e){} }
function load(){ try{ var d=JSON.parse(localStorage.getItem(KEY)||"null"); if(d){ S.msgs=d.msgs||[]; S.hist=d.hist||[]; S.ans=d.ans||{}; S.step=(typeof d.step==="number")?d.step:-1; } }catch(e){} }

/* ---------- בניית הממשק ---------- */
var root=document.createElement("div"); root.id="evbot";
root.innerHTML=
  '<div class="eb-tag" id="ebTag">שאלות על האירוע? דברו איתי</div>'+
  '<button type="button" class="eb-bubble" id="ebBubble" aria-label="צ׳אט אירועים"><img src="'+AV+'" alt=""></button>'+
  '<section class="eb-panel" id="ebPanel" role="dialog" aria-label="צ׳אט אירועים" hidden>'+
    '<header class="eb-head"><img src="'+AV+'" alt=""><div><b>שם טוב · אירועים</b><span>עונה על כל שאלה על קייטרינג לאירוע</span></div>'+
      '<button type="button" class="eb-x" id="ebRestart" aria-label="שיחה חדשה" title="שיחה חדשה">↺</button>'+
      '<button type="button" class="eb-x" id="ebClose" aria-label="סגירה">×</button></header>'+
    '<div class="eb-body" id="ebBody"></div>'+
    '<div class="eb-chips" id="ebChips"></div>'+
    '<form class="eb-in" id="ebForm" autocomplete="off"><input id="ebInput" type="text" placeholder="כתבו שאלה..." aria-label="הודעה">'+
      '<button type="submit" aria-label="שליחה"><svg viewBox="0 0 24 24"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg></button></form>'+
  '</section>';
document.body.appendChild(root);
var body=$("#ebBody"), chipsEl=$("#ebChips"), form=$("#ebForm"), input=$("#ebInput");

function bubbleHtml(m){
  var h='<div class="eb-m '+m.who+'">'+esc(m.t).replace(/(\d{1,2}:\d{2}\s*[–-]\s*\d{1,2}:\d{2})/g,'<bdi dir="ltr">$1</bdi>').replace(/\n/g,"<br>");
  if(m.btns) h+='<div class="eb-btns">'+m.btns.map(function(b,i){
    return b.href ? '<a class="eb-b'+(b.main?' main':'')+'" href="'+esc(b.href)+'" target="_blank" rel="noopener">'+esc(b.l)+'</a>'
                  : '<button type="button" class="eb-b'+(b.main?' main':'')+'" data-act="'+esc(b.act)+'">'+esc(b.l)+'</button>'; }).join("")+'</div>';
  return h+'</div>';
}
function render(){
  body.innerHTML=S.msgs.map(bubbleHtml).join("");
  Array.prototype.forEach.call(body.querySelectorAll("[data-act]"),function(b){ b.onclick=function(){ action(b.dataset.act); }; });
  body.scrollTop=body.scrollHeight;
}
function say(t,btns){ S.msgs.push({who:"bot",t:t,btns:btns||null}); render(); save(); }
function me(t){ S.msgs.push({who:"me",t:t}); render(); save(); }
function typing(on){
  var x=$(".eb-typing",body); if(x) x.remove();
  if(on){ body.insertAdjacentHTML("beforeend",'<div class="eb-m bot eb-typing"><i></i><i></i><i></i></div>'); body.scrollTop=body.scrollHeight; }
}
function setChips(list){
  chipsEl.innerHTML=(list||[]).map(function(c){ return '<button type="button" data-c="'+esc(c)+'">'+esc(c)+'</button>'; }).join("");
  Array.prototype.forEach.call(chipsEl.querySelectorAll("button"),function(b){ b.onclick=function(){ onText(b.dataset.c, true); }; });
}
var MAIN=["לתכנן את האירוע שלי","כמה זה עולה?","מה כלול בחבילה?","מה ההבדל בין החבילות?","כשרות","לדבר עם נציג"];
function mainMenu(){ setInput(null); setChips(MAIN); }
function setInput(kind){
  input.type = (kind==="date"||kind==="time"||kind==="tel"||kind==="number") ? kind : "text";
  if(kind==="number") input.setAttribute("inputmode","numeric"); else input.removeAttribute("inputmode");
  if(kind==="date") input.min=new Date().toISOString().slice(0,10);
  input.placeholder = kind==="date"?"":kind==="time"?"":kind==="tel"?"05X-XXXXXXX":kind==="number"?"מספר אורחים":(S.step>=0?"כתבו כאן...":"כתבו שאלה...");
  input.value="";
}

/* ---------- פתיחה / סגירה ---------- */
function open(){
  S.open=true; $("#ebPanel").hidden=false; root.classList.add("open");
  if(!S.msgs.length) greet(); else { render(); if(S.step>=0 && S.step<STEPS.length) ask(); else mainMenu(); }
  setTimeout(function(){ if(window.innerWidth>700) input.focus(); },50);
}
function close(){ S.open=false; $("#ebPanel").hidden=true; root.classList.remove("open"); }
$("#ebBubble").onclick=function(){ S.open?close():open(); };
$("#ebTag").onclick=open;
$("#ebClose").onclick=close;
$("#ebRestart").onclick=function(){ S.msgs=[]; S.hist=[]; S.ans={}; S.step=-1; save(); greet(); };
function greet(){
  say("שלום! אני שם טוב, ואני כאן לכל שאלה על קייטרינג לאירוע.\nאפשר לשאול אותי כל דבר, או שנתכנן יחד את האירוע שלכם בכמה שאלות קצרות, ואתן לכם הערכת מחיר.");
  mainMenu();
}

/* ---------- טקסט מהמשתמש ---------- */
form.addEventListener("submit",function(e){ e.preventDefault(); var t=input.value.trim(); if(t) onText(t,false); });
function onText(t, fromChip){
  if(S.step>=0 && S.step<STEPS.length){ answer(t); return; }
  me(t); setChips([]);
  var map={"לתכנן את האירוע שלי":"plan","כמה זה עולה?":"price","מה כלול בחבילה?":"inc","מה ההבדל בין החבילות?":"diff","כשרות":"kosher","לדבר עם נציג":"human"};
  var a=map[t];
  if(a==="plan"){ startPlan(); return; }
  if(a==="human"){ human(); return; }
  if(a && QUICK[a]){ setTimeout(function(){ say(QUICK[a]()); mainMenu(); },250); return; }
  if(!fromChip && /תכנ|להזמין אירוע|הצעת מחיר|לחשב|חישוב/.test(t)){ startPlan(); return; }
  var loc=localAnswer(t);
  if(loc){ setTimeout(function(){ S.hist.push({role:"user",content:t},{role:"assistant",content:loc}); say(loc); mainMenu(); },300); return; }
  aiAsk(t);
}
function human(){
  say("בשמחה. צוות האירועים שלנו זמין בוואטסאפ ובטלפון "+E.contact.phone+".",
    [{l:"לכתוב לנו בוואטסאפ",href:waUrl("שלום, יש לי שאלה לגבי קייטרינג לאירוע"),main:true},{l:"להתקשר",href:"tel:"+E.contact.phone}]);
  mainMenu();
}

/* ---------- שאלה חופשית → המוח של הבוט הכללי ---------- */
function aiAsk(t){
  var hist=S.hist.slice(-10);
  var msgs=hist.concat([{role:"user",content:t}]);
  msgs[0]={role:msgs[0].role,content:(msgs[0].role==="user"?context()+"\n\nשאלת הלקוח: ":"")+msgs[0].content};
  if(msgs[0].role!=="user") msgs.unshift({role:"user",content:context()+"\n\n(המשך שיחה)"});
  typing(true);
  var ctl = window.AbortController ? new AbortController() : null;
  var to=setTimeout(function(){ if(ctl) ctl.abort(); },25000);
  fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({messages:msgs,visitor:visitor(),source:"events"}),signal:ctl?ctl.signal:undefined})
  .then(function(r){ if(!r.ok) throw 0; return r.json(); })
  .then(function(d){
    clearTimeout(to); typing(false);
    var rep=String(d.reply||"").trim(); if(!rep) throw 0;
    // למוח הכללי יש שעון שבת משלו. אחרי שהבוט שלנו כבר נפתח (שעה אחרי צאת השבת) — לא מציגים "סגורים בשבת"
    if(/סגורים בשבת|סגור בשבת|סגורים כעת לשבת/.test(rep)) throw 0;
    rep=rep.replace(/לחצו על כפתור הווטסאפ (מטה|למטה)\.?/g,"אפשר לכתוב לנו בוואטסאפ בכפתור שכאן.");
    // מסננים משפטי הוראה פנימיים שהבוט הכללי לפעמים מדליף
    rep=(rep.match(/[^.!?]+[.!?]*\s*/g)||[rep]).filter(function(s){ return !/לא אומרים|מחיר שלא מופיע|הוראה|הנחיה פנימית/.test(s); }).join("").trim() || rep;
    S.hist.push({role:"user",content:t},{role:"assistant",content:rep});
    var btns=null;
    if(d.cta && d.cta.target) btns=[{l:"להמשיך בוואטסאפ",href:waUrl("שלום! "+(d.cta.summary||t)),main:true}];
    say(rep,btns); mainMenu();
  })
  .catch(function(){
    clearTimeout(to); typing(false);
    say("על השאלה הזו צוות האירועים יענה לכם אישית. כתבו לנו בוואטסאפ ונחזור אליכם בהקדם:",
      [{l:"לשאול בוואטסאפ",href:waUrl("שלום, יש לי שאלה לגבי אירוע: "+t),main:true}]);
    mainMenu();
  });
}
function visitor(){ try{ var v=localStorage.getItem("shemtov_visitor"); if(!v){ v="ev-"+Math.random().toString(36).slice(2,10); localStorage.setItem("shemtov_visitor",v);} return v; }catch(e){ return "ev-anon"; } }

/* ---------- תכנון האירוע ---------- */
function startPlan(){ S.ans={}; S.step=0; setTimeout(ask,200); }
function ask(){
  while(S.step<STEPS.length && STEPS[S.step].skip && STEPS[S.step].skip(S.ans)) S.step++;
  if(S.step>=STEPS.length){ finish(); return; }
  var s=STEPS[S.step];
  var last=S.msgs[S.msgs.length-1];
  if(!last || last.t!==s.q) say(s.q);
  setInput(s.input||"text");
  setChips((s.chips||[]).concat(S.step>0?["דלג"]:[]).concat(["ביטול"]));
  if(!s.input) input.placeholder="אפשר גם לכתוב...";
}
function answer(t){
  var s=STEPS[S.step];
  if(t==="ביטול"){ me(t); S.step=-1; save(); say("אין בעיה. אפשר לשאול אותי כל שאלה."); mainMenu(); return; }
  if(t==="דלג"){ me(t); S.step++; save(); ask(); return; }
  if(s.k==="guests"){ var n=parseInt(String(t).replace(/[^\d]/g,""),10); if(!n){ say("כמה אורחים בערך? מספר מספיק, למשל 40."); return; } t=String(n); }
  if(s.k==="phone"){ if(String(t).replace(/[^\d]/g,"").length<9){ me(t); say("נראה שחסרות ספרות. אפשר לכתוב שוב את מספר הטלפון?"); return; } }
  if(s.k==="name" && t.length<2){ return; }
  if(s.k==="time" && /^\d{1,2}:\d{2}$/.test(t)){ var hm=t.split(":"), mm=(+hm[0])*60+(+hm[1]); if(mm<600||mm>1080){ me(t); say("אפשר לקבל את האוכל רק בין "+E.hours.from+" ל-"+E.hours.to+" (בשישי עד "+E.hours.fridayTo+"). איזו שעה בטווח הזה?"); return; } }
  var shown=t;
  if(s.k==="date" && /^\d{4}-\d{2}-\d{2}$/.test(t)) shown=heDate(t);
  me(shown); S.ans[s.k]=t;
  if(s.k==="guests"){
    var n2=+t;
    if(n2<P.smallMin) say("לאירוע של פחות מ-"+P.smallMin+" אורחים נשמח לתאם בטלפון, אבל בואו נמשיך ונרשום את הפרטים.");
    else if(n2<P.minGuests) say("לאירוע של "+P.smallMin+"–"+(P.minGuests-1)+" אורחים יש תוספת של "+P.smallAdd+" ₪ לסועד. מ-"+P.minGuests+" אורחים — בלי תוספת.");
  }
  S.step++; save(); setTimeout(ask,250);
}
function heDate(v){ var p=v.split("-"), d=new Date(+p[0],+p[1]-1,+p[2]); var days=["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"]; return "יום "+days[d.getDay()]+", "+(+p[2])+"/"+(+p[1])+"/"+p[0]; }
function pkgOf(a){ var v=a.pkg||""; for(var i=0;i<PK.length;i++) if(v.indexOf(PK[i].name)===0) return PK[i]; return null; }
function areaOf(a){ var v=(a.city||"").replace(/^(קריית|קרית|קריות)\S*.*$/,"הקריות"); for(var i=0;i<E.delivery.length;i++) if(v.indexOf(E.delivery[i].n)===0) return E.delivery[i]; return v?E.delivery[E.delivery.length-1]:null; }
function estimate(a){
  var g=+a.guests||0, pk=pkgOf(a)||PK[0], per=pk.price, notes=[];
  if(P.smallMin && g>=P.smallMin && g<P.minGuests){ per+=P.smallAdd; notes.push("כולל תוספת אירוע קטן"); }
  if(a.fish==="כן"){ per+=E.fishCourse.add; notes.push("כולל מנת דגים"); }
  var ar=areaOf(a), fee=(ar&&ar.fee&&!/איסוף/.test(a.place||""))?ar.fee:0;
  return {g:g, pk:pk, per:per, fee:fee, area:ar, total:per*g+fee, notes:notes, guessPkg:!pkgOf(a)};
}
function brief(a){
  var x=estimate(a), L=[];
  L.push("בס״ד — פנייה לאירוע (מהצ׳אט בדף האירועים)");
  L.push("");
  L.push("סוג האירוע: "+(a.type||"—"));
  L.push("תאריך: "+(a.date?(/^\d{4}-/.test(a.date)?heDate(a.date):a.date):"—"));
  L.push("שעה: "+(a.time||"—"));
  L.push("אורחים: "+(a.guests||"—"));
  L.push("מקום: "+(a.place||"—")+(a.city?", "+a.city:""));
  L.push("חבילה: "+(a.pkg||"—"));
  L.push("מנת דגים: "+(a.fish||"—"));
  L.push("מלצרים: "+(a.serve||"—"));
  L.push("טבעונים: "+(a.diet||"—"));
  L.push("");
  L.push("שם: "+(a.name||"—")); L.push("טלפון: "+(a.phone||"—"));
  if(x.g) { L.push(""); L.push("הערכת מחיר: "+x.per+" ₪ לסועד · כ-"+fmt(x.total)+" ("+x.pk.name+(x.notes.length?", "+x.notes.join(", "):"")+")"); }
  return L.join("\n");
}
function finish(){
  S.step=-1; save();
  var a=S.ans, x=estimate(a), t;
  if(x.g){
    t="תודה"+(a.name?" "+a.name:"")+"! הנה הערכה ל-"+x.g+" אורחים:\n"+
      "• "+x.pk.name+": "+x.per+" ₪ לסועד"+(x.notes.length?" ("+x.notes.join(", ")+")":"")+"\n"+
      (x.fee?"• משלוח ל"+x.area.n.replace(/^ה/,"")+": "+x.fee+" ₪\n":"")+
      "• בסך הכול: כ-"+fmt(x.total)+", כולל מע״מ"+
      (x.guessPkg?"\n(חישבתי לפי מנת הבסיס. בחבילת הכל כלול, עם שתייה ויין, זה "+fmt((PK[1]||PK[0]).price*x.g+(x.per-PK[0].price)*x.g+x.fee)+".)":"")+
      (a.serve==="כן"?"\nמלצרים: נסגר בנפרד, לפי גודל האירוע.":"")+
      (/איסוף/.test(a.place||"")||x.fee?"":"\n"+E.deliveryOtherNote+".")+
      "\n\nעכשיו אפשר לבחור את המנות בטופס (מילאתי בו את הפרטים שלכם), או לשלוח לנו את הפרטים ונחזור אליכם.";
    t=t.replace("(מילאתי בו את הפרטים שלכם)","(אמלא בו את כל מה שסיפרתם)");
  } else {
    t="תודה! קיבלנו את הפרטים. אפשר לבחור את המנות בטופס, או לשלוח לנו את הפרטים ונחזור אליכם.";
  }
  var text=brief(a);
  say(t,[{l:"לבחור את המנות בטופס",act:"fill",main:true},{l:"לשלוח את הפרטים בוואטסאפ",href:waUrl(text)}]);
  lead(text);
  setChips(["כמה זה עולה?","מה כלול בחבילה?","לדבר עם נציג"]); setInput(null);
}
function lead(text){
  var a=S.ans; if(!a.phone) return;
  var data={"form-name":"event-quote",name:a.name||"",phone:a.phone||"",email:"",event_type:a.type||"",
    event_date:/^\d{4}-/.test(a.date||"")?a.date:"",event_time:a.time||"",guests:a.guests||"",location:[a.place,a.city].filter(Boolean).join(", "),
    delivery:/איסוף/.test(a.place||"")?"איסוף עצמי":"משלוח",estimate:"",summary:"[מהצ׳אט] \n"+text};
  try{ fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},
    body:Object.keys(data).map(function(k){ return encodeURIComponent(k)+"="+encodeURIComponent(data[k]); }).join("&"),keepalive:true}).catch(function(){}); }catch(e){}
}
function action(act){ if(act==="fill") fillForm(); }

/* ---------- מילוי הטופס בדף לפי התשובות ---------- */
function setVal(id,v){ var el=document.getElementById(id); if(!el||v==null||v==="") return; el.value=v; el.dispatchEvent(new Event("input",{bubbles:true})); }
function clickIf(sel){ var b=document.querySelector(sel); if(b && !b.classList.contains("on")) b.click(); }
function fillForm(){
  var a=S.ans;
  if(a.type){ var chips=document.querySelectorAll("#eventTypes .chip"); Array.prototype.forEach.call(chips,function(c){ if(c.dataset.v===a.type && !c.classList.contains("on")) c.click(); }); }
  if(/^\d{4}-\d{2}-\d{2}$/.test(a.date||"")) setVal("f-date",a.date);
  if(a.guests) setVal("f-guests",a.guests);
  if(/איסוף/.test(a.place||"")) clickIf('#delivery [data-v^="איסוף"]');
  else if(a.place){ clickIf('#delivery [data-v^="משלוח"]'); setVal("f-loc",a.place); var ar=areaOf(a); if(ar) clickIf('#areas .chip[data-v="'+ar.id+'"]'); }
  if(/^\d{1,2}:\d{2}$/.test(a.time||"")){ var tv=("0"+a.time).slice(-5), sel=document.getElementById("f-time"); if(sel && sel.querySelector('option[value="'+tv+'"]')){ sel.value=tv; sel.dispatchEvent(new Event("change",{bubbles:true})); } }
  var pk=pkgOf(a); if(pk) clickIf('.pkg[data-id="'+pk.id+'"]');
  if(a.fish==="כן") clickIf('#fishCourse [data-v="yes"]'); else if(a.fish) clickIf('#fishCourse [data-v="no"]');
  if(a.serve==="כן") clickIf('#sv-serving [data-v="כן, צריך מלצרים"]'); else if(a.serve==="לא, רק אוכל") clickIf('#sv-serving button');
  if(a.diet==="כן") clickIf('#g-mains .opt-i[data-id="vegan-memula"]');
  var extra=[]; if(a.time && !/^\d{1,2}:\d{2}$/.test(a.time) && a.time!=="עוד לא יודעים") extra.push("שעת הגשה: "+a.time);
  if(a.date && !/^\d{4}-/.test(a.date)) extra.push("תאריך: "+a.date);
  if(extra.length){ var n=document.getElementById("f-notes"); if(n && n.value.indexOf(extra[0])<0) setVal("f-notes",(n.value?n.value+"\n":"")+extra.join(" · ")); }
  setVal("f-name",a.name); setVal("f-phone",a.phone);
  close();
  var t=document.getElementById("b-menu")||document.getElementById("g-salads"); if(t) t.scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- התחלה ---------- */
load();
setTimeout(function(){ root.classList.add("ready"); },1200);
setTimeout(function(){ if(!S.open) root.classList.add("tag-on"); },4000);
})();
