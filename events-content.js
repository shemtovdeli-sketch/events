/* ============================================================
   מעדניית שם טוב — דף "הזמנת אירוע" (המחירים כאן סופיים)
   דו-לשוני: window.SITE = { he:{...}, en:{...} }.
   המחירים והמבנה מוגדרים פעם אחת בעברית (HE); האנגלית (EN) נבנית
   משכפול + מפות תרגום לפי id — כך שאין כפילות מחירים.
   add = תוספת מחיר לסועד (₪). price = מחיר ליחידה.
   מקור: תפריט אירועים 78 ₪ + הפלייר "לכבוד שבת" 11/26 + תיקוני אור 15.12.26.
   ============================================================ */
(function(){

/* ===================== עברית (מקור) ===================== */
var HE = {

  dir: "rtl",

  contact: {
    whatsapp: "972522417174",
    whatsappDisplay: "052-2417174",
    phone: "079-6999148",
    address: "שד׳ וודג׳ווד 1, חיפה",
    kashrut: "כשר למהדרין · בד״ץ יורה דעה · הרב שלמה מחפוד",
    mainSite: "https://shemtovdeli.co.il/",
    mainSiteLabel: "לאתר שם טוב"
  },

  /* המנוע לנגישות/שפה קורא מכאן טלפון + וואטסאפ */
  business: { phone: "079-6999148", whatsapp: "972522417174", whatsappDisplay: "052-2417174" },

  pkg: {
    name: "מנת בסיס",
    price: 78,
    salads: 7, mains: 2, sides: 3,
    minGuests: 30,
    smallMin: 20, smallAdd: 6,
    includes: ["7 סלטים לבחירה", "2 מנות עיקריות", "3 תוספות", "לחמניית ויז׳ניץ אישית"]
  },

  packages: [
    { id:"base", name:"מנת בסיס", price:78, desc:"7 סלטים · 2 עיקריות · 3 תוספות · לחמנייה", locks:null },
    { id:"all",  name:"הכל כלול", price:92, desc:"מנת הבסיס + שתייה קלה + יין (בקבוק לכל 8 סועדים)", badge:"הכי נוח",
      locks:{ drinks:true }, winePer:8 }
  ],

  salads: [
    { id:"thina", n:"טחינה" },
    { id:"thina-green", n:"טחינה ירוקה" },
    { id:"humus", n:"חומוס ברדיצ׳ב" },
    { id:"matbucha", n:"מטבוחה" },
    { id:"hatzil-romani", n:"חציל רומני", add:2 },
    { id:"hatzil-thina", n:"חציל בטחינה" },
    { id:"hatzil-tahmitz", n:"חציל מטוגן בתחמיץ" },
    { id:"hatzil-tug-thina", n:"חציל מטוגן בטחינה" },
    { id:"pilpelim", n:"פלפל קלוי — אדום / חריף" },
    { id:"gezer", n:"סלט גזר עם כוסברה (פיקנטי)" },
    { id:"gezer-marokai", n:"גזר מרוקאי" },
    { id:"gezer-mayo", n:"גזר מגורד עם מיונז ושום" },
    { id:"selek-marokai", n:"סלק מרוקאי" },
    { id:"selek", n:"סלק עם סלרי ואגוזים" },
    { id:"selek-mayo", n:"סלק מגורד עם מיונז וצימוקים" },
    { id:"kruv", n:"סלט כרוב עם שמיר, לימון ושמן זית" },
    { id:"coleslaw", n:"סלט קולסלאו" },
    { id:"tapuah-mayo", n:"סלט תפו״א במיונז" },
    { id:"beitzim", n:"סלט ביצים עם בצל מטוגן" },
    { id:"kinoa", n:"קינואה עם עדשים שחורות" },
    { id:"tabula", n:"סלט טאבולה" },
    { id:"israeli", n:"סלט ירקות ישראלי" },
    { id:"hamutzim", n:"חמוצי הבית" },
    { id:"shug", n:"סחוג", dip:true },
    { id:"hazeret", n:"חזרת", dip:true },
    { id:"limon", n:"לימון כבוש", dip:true },
    { id:"ribat", n:"ריבת פלפלים חריפים", dip:true }
  ],
  dips: [],

  mains: [
    { id:"musht-hraime", sec:"דגים", n:"פילה מושט ברוטב חריימה", note:"חריף", fish:true },
    { id:"musht-esev", sec:"דגים", n:"פילה מושט ברוטב עשבי תיבול", fish:true },
    { id:"ktzitzot-dag", sec:"דגים", n:"קציצות דג נסיכה ברוטב אדום", note:"רגיל / פיקנטי", fish:true },
    { id:"musht-tigun", sec:"דגים", n:"פילה מושט מטוגן", fish:true },
    { id:"salmon", sec:"דגים", n:"פילה סלמון ברוטב חרדל דיז׳ון, סילאן ולימון", add:9, fish:true, fishAdd:42 },
    { id:"lavrak", sec:"דגים", n:"פילה לברק בקרם קוקוס וקארי ירוק", note:"פיקנטי", add:15, fish:true, fishAdd:38 },
    { id:"shokayim", sec:"עוף", n:"כרעי / שוקי עוף אפויים בתנור במרינדה" },
    { id:"schnitzel", sec:"עוף", n:"שניצל עוף" },
    { id:"ktzitzot-of", sec:"עוף", n:"קציצות עוף בכרישה" },
    { id:"pargiot", sec:"עוף", n:"פרגיות צלויות", add:12 },
    { id:"mukpatz-of", sec:"עוף", n:"מוקפץ עוף" },
    { id:"artishok", sec:"בקר", n:"ארטישוק ממולא בשר ברוטב לימוני" },
    { id:"ktzitzot-bakar", sec:"בקר", n:"קציצות בקר ברוטב אדום" },
    { id:"chamin", sec:"בקר", n:"חמין בשרי עם קשקע", note:"רק בסופי שבוע", days:[4,5], daysMsg:"החמין זמין רק לאירועים בימי חמישי ושישי" },
    { id:"mafrum", sec:"בקר", n:"מפרום", add:2 },
    { id:"muska", sec:"בקר", n:"מוסקה", add:2 },
    { id:"goulash", sec:"בקר", n:"גולאש", add:9 },
    { id:"asado", sec:"בקר", n:"אסאדו בתנור", add:14 },
    { id:"tzli", sec:"בקר", n:"צלי בקר", add:14 },
    { id:"vegan-memula", sec:"עיקרית טבעונית", n:"ממולאים טבעוניים", note:"2 סוגים לבחירה", img:"tb-pilpel-memula",
      pick:["פלפל ממולא","כרוב ממולא","קישוא ממולא","בצל ממולא"], pickN:2 }
  ],

  fishCourse: { add:28, salmonAdd:42, note:"ניתן לקחת את הדגים כמנת ביניים, בנוסף לשתי העיקריות",
    tiers: [ {min:0, n:1}, {min:40, n:2}, {min:50, n:3} ],
    tiersText: "עד 39 מנות: סוג דג אחד · 40–49 מנות: עד 2 סוגים · 50 מנות ומעלה: עד 3 סוגים" },

  sides: [
    { id:"basmati", n:"אורז בסמטי לבן" },
    { id:"parsi", n:"אורז פרסי בעשבי תיבול" },
    { id:"majadra", n:"מג׳דרה" },
    { id:"ptitim", n:"פתיתים" },
    { id:"kusemet", n:"כוסמת עם בצל מטוגן" },
    { id:"couscous", n:"קוסקוס" },
    { id:"tapuah", n:"תפוחי אדמה אפויים בתנור" },
    { id:"pire", n:"פירה תפו״א ובטטה" },
    { id:"sheuit", n:"שעועית ירוקה אפויה בתנור" },
    { id:"afuna", n:"אפונה מבושלת" },
    { id:"antipasti", n:"ירקות אנטיפסטי", add:3 },
    { id:"artishok-pit", n:"תבשיל ארטישוק ופטריות (טבעוני)", add:6 }
  ],

  rolls: [
    { id:"regular", n:"לחמניית ויז׳ניץ אישית — המוציא", add:0 },
    { id:"mezonot", n:"לחמניית מזונות", add:2.5 }
  ],

  specials: [
    { id:"levivot", n:"לביבות", unit:"4 יח׳", price:24 },
    { id:"varenikes-tapu", n:"ורניקס תפו״א", unit:"8 יח׳", price:33 },
    { id:"varenikes-basar", n:"ורניקס בשר", unit:"8 יח׳", price:34 },
    { id:"blintz-tapu", n:"בלינצ׳ס תפו״א", unit:"8 יח׳", price:30 },
    { id:"blintz-basar", n:"בלינצ׳ס בשר", unit:"4 יח׳", price:32 },
    { id:"brokoli", n:"פשטידת ברוקולי", unit:"1 ק״ג", price:100 },
    { id:"kugel-matok", n:"קיגל מתוק", unit:"תבנית", price:39 },
    { id:"kugel-yerushalmi", n:"קיגל ירושלמי", unit:"תבנית", price:36 },
    { id:"kugel-tapu", n:"קיגל תפו״א", unit:"תבנית", price:39 }
  ],

  kos: { n:"קינוחי כוס של ביסקוטי", add:9, types:"את הסוגים נתאם מולכם" },
  desserts: [
    { id:"crumble", n:"פאי תפוחים קראמבל", d:"תפוחים בשילוב קינמון במעטפת קראמבל פריך", unit:"עוגה", price:70, img:"tb-crumble", parve:true },
    { id:"biskvitim", n:"עוגת ביסקוויטים פרווה", d:"שכבות ביסקוויטים, קרם וניל, שוקולד קריספי ונוגט, בציפוי עדין של גנאש שוקולד מריר", unit:"עוגה", price:70, img:"tb-biskvitim", parve:true },
    { id:"nutella", n:"נוצ׳ולטו", d:"קראמבל שוקולד קריספי, מוס שוקולד בלגי ונוגט, מוס וניל עדין, קרם פרליני לוז וגנאש שוקולד בלגי · טבעונית", unit:"עוגה", price:70, parve:true },
    { id:"crunch", n:"קראנץ׳ שוקולד", d:"עוגת שמרים בגלגול שוקולד", unit:"עוגה", price:48, img:"tb-crunch-shokolad", parve:true },
    { id:"banana", n:"בחושה בננה ושוקולד", d:"עוגה בחושה של בננה ושוקולד · טבעונית", unit:"עוגה", price:48, img:"tb-banana-shokolad", parve:true },
    { id:"gezer-cake", n:"בחושה גזר", d:"עוגה בחושה עם גזר טרי", unit:"עוגה", price:48, img:"tb-gezer", parve:true }
  ],
  dessertsNote: "כל עוגות הפס פרווה",

  drinks: {
    n:"שתייה קלה", size:"בקבוקי 1.5 ליטר", perBottle:3,
    types:["קולה","קולה זירו","פאנטה","ספרייט","ספרייט זירו","ענבים","תפוזים","מים מינרליים","מים בטעמים","סודה","בירה שחורה"]
  },

  wineSeries: [
    { id:"amuka", n:"סדרת עמוקה", short:"עמוקה", price:65, types:["קברנה","מרלו","שיראז","חצי מתוק","גוורץ"], img:"tb-amuka-cabernet" },
    { id:"marom", n:"סדרת מרום", short:"מרום", price:99, types:["קברנה","מרלו","פרנק","אילם","בלנד"], img:"tb-marom-blend" }
  ],
  wine: { n:"יינות אור הגנוז", range:"סדרת עמוקה 65 ₪ · סדרת מרום 99 ₪ לבקבוק" },

  services: [
    { id:"serving", t:"מלצרים להגשה באירוע", opts:["לא צריך — רק אוכל","כן, צריך מלצרים"],
      note:"צוות חיצוני · נסגר בנפרד, לפי גודל האירוע" }
  ],

  delivery: [
    { id:"haifa", n:"חיפה", fee:35 }, { id:"nesher", n:"נשר", fee:35 }, { id:"tirat", n:"טירת כרמל", fee:35 },
    { id:"krayot", n:"הקריות", fee:70 }, { id:"atlit", n:"עתלית", fee:70 }, { id:"rechasim", n:"רכסים", fee:70 },
    { id:"other", n:"אזור אחר", fee:null }
  ],
  deliveryOtherNote: "נעדכן אתכם לגבי עלות המשלוח לאזור שלכם",

  hours: { from:"10:00", to:"18:00", fridayTo:"13:00", step:30 },

  eventTypes: ["ברית / בריתה","בר / בת מצווה","שבת חתן","שבע ברכות","עלייה לתורה","קידוש","אזכרה","יום הולדת","אירוע חברה","אחר"],

  allergyNote: "לבעלי אלרגיות ורגישויות: המטבח שלנו אינו סטרילי, ומטופלים בו מוצרים המכילים גלוטן, ביצים, שומשום, אגוזים, סויה, סלרי, חרדל, דגים ועוד. ייתכנו עקבות של כל אחד מהם בכל המנות. האחריות לבדוק את התאמת המזון לרגישות האישית חלה על הלקוח.",

  notes: [
    "כל האוכל והסלטים מוכנים במקום — ללא אבקות מרק וללא חומרים משמרים",
    "האוכל המבושל מגיע בתבניות אלומיניום גדולות לחימום במקום האירוע",
    "משלוח עד מקום האירוע: חיפה, נשר וטירת כרמל 35 ₪ · הקריות, עתלית ורכסים 70 ₪",
    "מינימום 30 סועדים"
  ],

  reviews: {
    rating: 4.8, count: 56,
    url: "https://www.google.com/maps/place/?q=place_id:ChIJdV5MCCC7HRURS2xPmjita6o",
    list: [
      { name:"אביעד", text:"הזמנתי ברגע האחרון ארוחת צהריים מלאה ל-60 איש לאירוע עבודה. הרגיעו אותי, לקחו את ההזמנה יומיים לפני — והאוכל קטף המון תשבוחות. נראה שכל לביבה וכל סלט נעשו באופן אישי ומושקע מאוד. מאז אני קונה כמעט בכל סופ״ש. מומלץ מאוד!" },
      { name:"יעקב", text:"אני מזמין אצלם ורניקס תפו״א כל שבוע. המשפחה שלי נהנית. תודה רבה!" }
    ]
  },

  gallery: [
    "https://shemtov-deli.netlify.app/assets/gallery/ev01.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev02.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev03.jpg",
    "https://shemtov-deli.netlify.app/assets/gallery/ev04.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev05.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev06.jpg",
    "https://shemtov-deli.netlify.app/assets/gallery/ev07.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev08.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev09.jpg",
    "https://shemtov-deli.netlify.app/assets/gallery/ev10.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev11.jpg","https://shemtov-deli.netlify.app/assets/gallery/ev12.jpg",
    "https://shemtov-deli.netlify.app/assets/gallery/g17.jpg","https://shemtov-deli.netlify.app/assets/gallery/g15.jpg","https://shemtov-deli.netlify.app/assets/gallery/g08.jpg"
  ],

  /* ---- מחרוזות ממשק (עברית) ---- */
  ui: {
    docTitle: "קייטרינג לאירועים · הזמנה אונליין | מעדניית שם טוב, חיפה",
    navBasad: "בס״ד",
    navLink: "לאתר שם טוב",
    navCtaTitle: "להזמנה מהירה", navCtaSub: "מחיר מיידי · החל מ-{p} ₪",
    heroEyebrow: "קייטרינג לאירועים ושמחות",
    heroBadatz: "בד״ץ יורה דעה · הרב שלמה מחפוד",
    heroLogoAlt: "מעדניית שם טוב — קייטרינג לאירועים",
    heroSub: "אוכל ביתי עם נשמה לברית, בר מצווה, שבת חתן וכל שמחה. בוחרים כאן את התפריט, רואים מיד את המחיר ומזמינים.",
    heroPriceLabel1: "מנת אירוע מלאה · החל מ-", heroPriceLabel2: "לסועד",
    heroAll: "או <b>הכל כלול — החל מ-{p} ₪ לסועד</b>, כולל שתייה קלה ויין",
    heroCta: "לבחירת התפריט והזמנה",
    heroWa: "שאלה מהירה בוואטסאפ",
    heroWaMsg: "שלום! יש לי שאלה לגבי קייטרינג לאירוע",

    howEyebrow: "איך זה עובד", howTitle: "שלושה צעדים להזמנה",
    step1t: "מספרים על האירוע", step1d: "תאריך, שעה, כמה אורחים ולאן להביא.",
    step2t: "מסמנים את התפריט", step2d: "סלטים, עיקריות, תוספות, ואם רוצים בנוסף: שתייה, יין, קינוחים, מלצרים.",
    step3t: "שולחים את ההזמנה", step3d: "ההזמנה מגיעה אלינו בוואטסאפ, ואנחנו חוזרים אליכם לאשר תאריך ופרטים.",

    galEyebrow: "מהמטבח שלנו", galTitle: "ככה זה נראה על השולחן",
    galAlt: "אוכל ממעדניית שם טוב", galZoom: "הגדלת תמונה",

    trustReviews: "{rating} בגוגל · {count} ביקורות",
    trustKosher: "כשר למהדרין · בד״ץ יורה דעה מחפוד",
    trustHandmade: "אוכל ביתי בעבודת יד",
    trustHome: "טעם של בית",
    trustNoPowder: "בלי אבקות מרק ובלי חומרים משמרים",
    trustMin: "מ-{min} סועדים",

    reviewsEyebrow: "מה אומרים עלינו", reviewsTitle: "לקוחות ממליצים",
    reviewsCount: "{count} ביקורות בגוגל", reviewsLink: "לכל הביקורות בגוגל",

    quoteEyebrow: "בונים את האירוע", quoteTitle: "התפריט והמחיר לאירוע שלכם",
    quoteLead: "מסמנים מה רוצים, והמחיר מתעדכן תוך כדי. בסוף לוחצים \u201cשליחת ההזמנה\u201d.",

    legend1: "פרטי האירוע", legend2: "התפריט", legend3: "קינוחים, שתייה ושירות", legend4: "הפרטים שלכם",
    lblType: "סוג האירוע", lblDate: "תאריך האירוע",
    lblTime: "שעת הגעת האוכל", lblTimePickup: "שעת איסוף",
    lblGuests: "מספר סועדים", guestsLess5:"פחות 5", guestsLess1:"פחות 1", guestsMore1:"עוד 1", guestsMore5:"עוד 5",
    lblDel: "איך האוכל מגיע?", segDelivery: "משלוח למקום האירוע", segPickup: "איסוף עצמי",
    lblArea: "אזור המשלוח",
    lblLoc: "כתובת / מקום האירוע", phLoc: "למשל: בית הכנסת אוהל משה, רח׳ הנביאים 5, חיפה",
    pickupHint: "איסוף עצמי מהמעדנייה, שד׳ וודג׳ווד 1, חיפה · א׳–ה׳ 10:00–18:00 · ו׳ 10:00–13:00",

    fishQ: "מנת דגים כמנת ביניים?", segFishNo: "לא, תודה", segFishYes: "כן, להוסיף מנת דג",
    fishSub: "בתוספת {add} ₪ לסועד (סלמון {salmon} ₪) · {note}",
    fishWhich: "איזה דג?",
    fishPickSub: "{tiers}. אם בוחרים כמה סוגים, המחיר לפי הדג היקר מביניהם.",

    lblNotes: "עוד משהו שחשוב לנו לדעת?", phNotes: "בקשות מיוחדות, שעת הגשה, הערות לגבי האירוע...",
    lblName: "שם מלא", lblPhone: "טלפון", lblEmail: "אימייל", emailOpt: "(לא חובה)", phPhone: "05X-XXXXXXX",
    sendBtn: "שליחת ההזמנה",
    fine: "ההזמנה נשלחת אלינו בוואטסאפ ונשמרת אצלנו. נחזור אליכם לאשר את התאריך והפרטים. המחיר שמוצג הוא המחיר לתשלום, כולל מע״מ.",

    saladsTitle: "סלטים ומטבלים", mainsTitle: "מנות עיקריות", mainsSub: "דג, עוף, בקר או טבעוני — 2 לבחירה",
    sidesTitle: "תוספות", rollsTitle: "לחמנייה אישית", rollsSub: "אחת לכל סועד",
    counter: "נבחרו {n} מתוך {lim}",
    memulaPick: "ממולאים טבעוניים — בחרו {n} סוגים:",
    overFull: "החבילה כוללת {lim}. כדי לבחור אחר — מבטלים קודם את אחד המסומנים.",
    dayDefault: "המנה לא זמינה ביום שנבחר", daySuffix: ". אפשר לבחור מנה אחרת או לשנות את תאריך האירוע.",

    fishOne: "ל-{g} מנות אפשר לבחור סוג דג אחד",
    fishUpTo: "ל-{g} מנות אפשר לבחור עד {mx} סוגי דג",
    fishTrimmed: ". הסוג האחרון שנבחר הוסר.",
    fishElse: ". כדי לבחור אחר — מבטלים קודם את אחד המסומנים.",

    specialsTitle: "מיוחדים", specialsSub: "בתוספת, לפי כמות",
    dessertsTitle: "קינוחים", dessertsSub: "בתוספת",
    kosLine: "+{add} ₪ לסועד · לכל הסועדים באירוע · {types}", kosNo: "לא, תודה", kosYes: "כן, לכל הסועדים",
    cakesSubh: "עוגות פס של ביסקוטי", cakesNote: "{note}",
    cakeMeta: "{d} · {price} ₪ לעוגה", cakeMetaParve: "{d} · פרווה · {price} ₪ לעוגה",

    drinksIncl: "כלולה בחבילת \u201cהכל כלול\u201d", drinksNo: "לא צריך", drinksYes: "כן, להוסיף שתייה קלה",
    drinksWhich: "אילו סוגים? (אפשר כמה)",
    drinksHint: "ל-{g} סועדים מומלץ כ-{b} בקבוקים של 1.5 ליטר (בערך חצי ליטר לאדם).",

    wineInclTitle: "יין — כלול בחבילה",
    wineInclSub: "בקבוק יין לכל {per} סועדים, מסדרת עמוקה של אור הגנוז. בוחרים רק את הסוגים.",
    wineExtraSub: "בתוספת · כמה בקבוקים שרוצים",
    wineSeriesLine: "{name} · {price} ₪ לבקבוק",
    wineCounter: "נבחרו {n} מתוך {cap} בקבוקים",
    perBottleShort: "{price} ₪",

    erMain: "{name} ({price} ₪) × {g} סועדים",
    erAdd: "{name} (+{add} ₪ × {g})",
    fishLineName: "מנת דגים כמנת ביניים",
    totalLabel: "סה״כ לתשלום", perGuestSmall: "{per} לסועד",
    vatNote: "המחיר כולל מע״מ. {unp}",
    smallEventLine: "אירוע קטן ({sm}–{max} סועדים)",

    unpPrefix: "בתוספת: {list} — את המחיר של אלה נאשר מולכם בטלפון.",
    unpInclAll: "כולל שתייה קלה ויין.",
    unpWaiters: "מלצרים (צוות חיצוני, נסגר בנפרד)",
    unpDeliveryArea: "משלוח (לפי האזור)", unpDeliveryTo: "משלוח ל{area}", unpDrinks: "שתייה קלה",

    sbMain: "{g} סועדים · כ-{total}",
    sbSub: "סלטים {s}/{sl} · עיקריות {m}/{ml} · תוספות {d}/{dl}", sbBtn: "לשליחה",

    guestBelowSmall: "ההזמנה באתר היא מ-{min} סועדים. לאירוע קטן יותר — דברו איתנו בטלפון.",
    guestSurcharge: "מינימום {min} סועדים. לאירוע של {sm}–{max} סועדים יש תוספת של {add} ₪ לסועד.",
    guestCalc: "מחשבים לפי {g} סועדים",
    areaFee: "משלוח ל{area}: {fee} ₪",

    timeFri: "ביום שישי עד {to}.", timeSat: "בשבת אין משלוחים ואיסופים — בחרו תאריך אחר.",
    timeBetween: "בין {from} ל-{to}.", timePlaceholder: "בחרו שעה",

    less: "פחות", more: "עוד",

    doneTitle: "תודה! ההזמנה התקבלה",
    doneWa: "שליחת ההזמנה בוואטסאפ", doneCopy: "העתקת סיכום ההזמנה", doneCopied: "הועתק ✓", doneClose: "חזרה לדף",
    doneOpened: "פתחנו לכם את הוואטסאפ עם ההזמנה המוכנה — רק ללחוץ ״שליחה״. אם זה לא נפתח, לחצו על הכפתור.",
    doneClosed: "לחצו על הכפתור כדי לשלוח לנו את ההזמנה בוואטסאפ — היא כבר כתובה ומוכנה.",
    lbClose: "סגירה",

    footTel: "טלפון", footWa: "וואטסאפ", footStmt: "הצהרת נגישות",

    waHello: "שלום!",

    /* ----- טקסט הסיכום לוואטסאפ ----- */
    sumTitle: "בס״ד — הזמנת אירוע מהאתר",
    sumCustomer: "*פרטי המזמין*", sumName: "שם", sumPhone: "טלפון", sumEmail: "אימייל",
    sumEvent: "*האירוע*", sumType: "סוג", sumDate: "תאריך",
    sumTimeArrival: "שעת הגעת האוכל", sumTimePickup: "שעת איסוף", sumGuests: "סועדים", sumSupply: "אספקה",
    sumDash: "—", sumDeliveryCostTBD: "עלות משלוח לעדכון",
    sumPackage: "*החבילה — {name} {price} ₪ לסועד*{incl}", sumInclWineDrinks: " (כולל שתייה קלה ויין)",
    sumSalads: "סלטים ומטבלים ({n}/{lim}):", sumMains: "עיקריות ({n}/{lim}):", sumSides: "תוספות ({n}/{lim}):",
    sumNone: "• לא נבחרו",
    sumFish: "מנת דגים כמנת ביניים (+{add} ₪ לסועד): {list}", sumKinds: " ({n} סוגים)",
    sumRoll: "לחמנייה", sumSpecials: "מיוחדים:",
    sumKos: "קינוחי כוס של ביסקוטי לכל {g} הסועדים (+{add} ₪ לסועד)", sumCakes: "עוגות פס:",
    sumDrinksWine: "*שתייה ויין*",
    sumDrinksYes: "שתייה קלה (בקבוקי 1.5 ליטר, מומלץ כ-{b}): {list}", sumDrinksNo: "שתייה קלה: לא צריך",
    sumWineIncl: "יין כלול ({n} בקבוקי עמוקה): {list}", sumWineExtra: "יין: {list}",
    sumToChoose: "לבחירה", sumKindsToChoose: "סוגים לבחירה",
    sumService: "*שירות*", sumServingSeparate: " (לסגור בנפרד)",
    sumNotesLabel: "*הערות:* ",
    sumTotal: "*סה״כ לתשלום: {total}* ({per} לסועד × {g}{extras})", sumExtrasPart: " + תוספות {x}",
    sumUnpriced: "בתוספת מחיר לתיאום: {list}",
    memulaDefault: "2 סוגים לבחירה",
    bullet: "• ",
    dateFmt: "יום {day} {dd}/{mm}/{yyyy}",
    days: ["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"],

    errPrefix: "חסר לנו: ",
    vName: "שם מלא", vPhone: "טלפון תקין", vDate: "תאריך האירוע", vDateSat: "תאריך שאינו שבת",
    vTimeArrival: "שעת הגעת האוכל", vTimePickup: "שעת איסוף", vGuests: "מספר סועדים", vArea: "אזור המשלוח",
    vDayDefault: "מנה שלא זמינה ביום שנבחר"
  },

  /* ---- נגישות (עברית) ---- */
  a11y: {
    langShort: "EN", langLabel: "Switch to English", openLabel: "תפריט נגישות",
    themeLabel: "החלפת עיצוב (בהיר/כהה)", skip: "דלג לתוכן הראשי",
    menu: { title: "נגישות", close: "סגירה", bigger: "הגדלת טקסט", smaller: "הקטנת טקסט",
      contrast: "ניגודיות גבוהה", links: "הדגשת קישורים", readable: "גופן קריא", stopMotion: "עצירת אנימציות",
      reset: "איפוס", statement: "הצהרת נגישות" },
    statement: {
      title: "הצהרת נגישות",
      updated: "עודכן בדצמבר 2026",
      body: [
        "מעדניית שם טוב רואה חשיבות רבה במתן שירות שוויוני לכלל הלקוחות, לרבות אנשים עם מוגבלות. אנו פועלים כדי שאתר ההזמנות לאירועים יהיה נגיש וידידותי לשימוש.",
        "האתר נבנה בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ולתקן הישראלי ת״י 5568 ברמת AA, המבוסס על הנחיות WCAG 2.0.",
        "האתר כולל תפריט נגישות המאפשר הגדלת טקסט, ניגודיות גבוהה, הדגשת קישורים, גופן קריא ועצירת אנימציות. האתר תומך בניווט מקלדת, בקוראי מסך ובהגדרות המערכת של המשתמש.",
        "למרות מאמצינו להנגיש כל חלק באתר, ייתכן שחלקים מסוימים עדיין לא הונגשו במלואם. אנו ממשיכים לשפר את הנגישות באופן שוטף.",
        "אם נתקלתם בקושי נגישות או שיש לכם הצעה לשיפור, נשמח שתפנו אלינו ונטפל בכך בהקדם."
      ],
      coordinatorTitle: "פנייה בנושא נגישות",
      coordinatorNote: "אפשר לפנות אלינו בכל שאלה או בקשה בנושא נגישות, ונשתדל לתת מענה במהירות.",
      phoneLabel: "טלפון", waLabel: "וואטסאפ"
    }
  }
};

/* ===================== מפות תרגום לאנגלית ===================== */
var TR = {
  sec: { "דגים":"Fish", "עוף":"Chicken", "בקר":"Beef", "עיקרית טבעונית":"Vegan main" },
  salads: {
    "thina":"Tahini","thina-green":"Green tahini","humus":"Hummus Berditchev","matbucha":"Matbucha",
    "hatzil-romani":"Romanian eggplant","hatzil-thina":"Eggplant in tahini","hatzil-tahmitz":"Fried eggplant in vinaigrette",
    "hatzil-tug-thina":"Fried eggplant in tahini","pilpelim":"Roasted peppers — sweet / hot",
    "gezer":"Carrot & cilantro salad (spicy)","gezer-marokai":"Moroccan carrots","gezer-mayo":"Grated carrot with mayo & garlic",
    "selek-marokai":"Moroccan beets","selek":"Beets with celery & walnuts","selek-mayo":"Grated beets with mayo & raisins",
    "kruv":"Cabbage with dill, lemon & olive oil","coleslaw":"Coleslaw","tapuah-mayo":"Potato salad with mayo",
    "beitzim":"Egg salad with fried onion","kinoa":"Quinoa with black lentils","tabula":"Tabbouleh",
    "israeli":"Israeli vegetable salad","hamutzim":"House pickles",
    "shug":"Schug","hazeret":"Horseradish","limon":"Preserved lemon","ribat":"Hot pepper jam"
  },
  mains: {
    "musht-hraime":"Tilapia fillet in hraimeh sauce","musht-esev":"Tilapia fillet in herb sauce",
    "ktzitzot-dag":"Nesicha fish balls in red sauce","musht-tigun":"Fried tilapia fillet",
    "salmon":"Salmon fillet in Dijon mustard, silan & lemon","lavrak":"Sea bass fillet in green curry coconut cream",
    "shokayim":"Oven-roasted marinated chicken legs","schnitzel":"Chicken schnitzel","ktzitzot-of":"Chicken & leek patties",
    "pargiot":"Grilled chicken thighs","mukpatz-of":"Stir-fried chicken",
    "artishok":"Beef-stuffed artichoke in lemon sauce","ktzitzot-bakar":"Beef meatballs in red sauce",
    "chamin":"Beef cholent with kishke","mafrum":"Mafrum","muska":"Moussaka","goulash":"Goulash",
    "asado":"Oven-baked asado","tzli":"Roast beef","vegan-memula":"Vegan stuffed vegetables"
  },
  mainsNote: { "musht-hraime":"spicy", "ktzitzot-dag":"mild / piquant", "lavrak":"piquant", "chamin":"weekends only", "vegan-memula":"2 kinds to choose" },
  mainsDaysMsg: { "chamin":"Cholent is available only for Thursday & Friday events" },
  mainsPick: { "vegan-memula":["Stuffed pepper","Stuffed cabbage","Stuffed zucchini","Stuffed onion"] },
  sides: {
    "basmati":"White basmati rice","parsi":"Persian herbed rice","majadra":"Mujadara","ptitim":"Ptitim pearls",
    "kusemet":"Buckwheat with fried onion","couscous":"Couscous","tapuah":"Oven-baked potatoes",
    "pire":"Potato & sweet-potato mash","sheuit":"Oven-baked green beans","afuna":"Stewed peas",
    "antipasti":"Antipasti vegetables","artishok-pit":"Artichoke & mushroom stew (vegan)"
  },
  rolls: { "regular":"Personal Vizhnitz roll — HaMotzi", "mezonot":"Mezonot roll" },
  specials: {
    "levivot":"Latkes","varenikes-tapu":"Potato vareniki","varenikes-basar":"Beef vareniki",
    "blintz-tapu":"Potato blintzes","blintz-basar":"Beef blintzes","brokoli":"Broccoli quiche",
    "kugel-matok":"Sweet kugel","kugel-yerushalmi":"Yerushalmi kugel","kugel-tapu":"Potato kugel"
  },
  specialsUnit: {
    "levivot":"4 pcs","varenikes-tapu":"8 pcs","varenikes-basar":"8 pcs","blintz-tapu":"8 pcs",
    "blintz-basar":"4 pcs","brokoli":"1 kg","kugel-matok":"tray","kugel-yerushalmi":"tray","kugel-tapu":"tray"
  },
  desserts: {
    "crumble":["Apple crumble pie","Apples with cinnamon in a crisp crumble shell"],
    "biskvitim":["Parve biscuit cake","Layers of biscuits, vanilla cream, crispy chocolate & nougat, in a fine dark-chocolate ganache coating"],
    "nutella":["Nocciolato","Crispy chocolate crumble, Belgian chocolate mousse & nougat, delicate vanilla mousse, hazelnut praline cream & Belgian chocolate ganache · vegan"],
    "crunch":["Chocolate crunch","Yeast cake rolled with chocolate"],
    "banana":["Banana & chocolate loaf","Banana & chocolate loaf cake · vegan"],
    "gezer-cake":["Carrot loaf","Loaf cake with fresh carrot"]
  },
  dessertsUnit: "cake",
  areas: { "haifa":"Haifa","nesher":"Nesher","tirat":"Tirat Carmel","krayot":"The Krayot","atlit":"Atlit","rechasim":"Rechasim","other":"Other area" },
  eventTypes: ["Brit / Brita","Bar / Bat Mitzvah","Shabbat Chatan","Sheva Brachot","Aliyah LaTorah","Kiddush","Memorial","Birthday","Company event","Other"],
  packages: {
    "base": { name:"Base portion", desc:"7 salads · 2 mains · 3 sides · roll" },
    "all":  { name:"All inclusive", desc:"The base portion + soft drinks + wine (a bottle per 8 guests)", badge:"Most convenient" }
  },
  wineSeries: {
    "amuka": { n:"Amuka series", short:"Amuka", types:["Cabernet","Merlot","Shiraz","Semi-dry","Gewürz"] },
    "marom": { n:"Marom series", short:"Marom", types:["Cabernet","Merlot","Franc","Mute","Blend"] }
  },
  drinkTypes: ["Cola","Cola Zero","Fanta","Sprite","Sprite Zero","Grape","Orange","Mineral water","Flavored water","Soda","Dark malt beer"],
  services: {
    "serving": { t:"Waiters for the event", opts:["No need — food only","Yes, I need waiters"], note:"External team · arranged separately, by event size" }
  },
  reviews: {
    "אביעד":"Aviad","יעקב":"Yaakov",
    t0:"I ordered a full lunch for 60 people for a work event at the last minute. They reassured me, took the order two days ahead — and the food earned tons of compliments. It looked like every latke and every salad was made personally and with great care. Since then I buy almost every weekend. Highly recommended!",
    t1:"I order potato vareniki from them every week. My family enjoys it. Thank you very much!"
  }
};

/* ===================== בניית האובייקט האנגלי ===================== */
function clone(x){ return JSON.parse(JSON.stringify(x)); }
var EN = clone(HE);

EN.dir = "ltr";

EN.contact.address = "1 Wedgwood Ave, Haifa";
EN.contact.kashrut = "Strictly kosher · Badatz Yoreh De'ah · Rabbi Shlomo Machpud";
EN.contact.mainSiteLabel = "To the Shem Tov site";

EN.pkg.name = "Base portion";
EN.pkg.includes = ["7 salads to choose","2 main courses","3 sides","Personal Vizhnitz roll"];

EN.packages.forEach(function(p){ var t=TR.packages[p.id]; if(t){ p.name=t.name; p.desc=t.desc; if(t.badge) p.badge=t.badge; } });

EN.salads.forEach(function(o){ if(TR.salads[o.id]) o.n=TR.salads[o.id]; });
EN.mains.forEach(function(o){
  if(TR.mains[o.id]) o.n=TR.mains[o.id];
  if(TR.sec[o.sec]) o.sec=TR.sec[o.sec];
  if(o.note!=null) o.note = TR.mainsNote[o.id] || o.note;
  if(o.daysMsg!=null && TR.mainsDaysMsg[o.id]) o.daysMsg=TR.mainsDaysMsg[o.id];
  if(o.pick && TR.mainsPick[o.id]) o.pick=TR.mainsPick[o.id].slice();
});
EN.sides.forEach(function(o){ if(TR.sides[o.id]) o.n=TR.sides[o.id]; });
EN.rolls.forEach(function(o){ if(TR.rolls[o.id]) o.n=TR.rolls[o.id]; });
EN.specials.forEach(function(o){ if(TR.specials[o.id]) o.n=TR.specials[o.id]; if(TR.specialsUnit[o.id]) o.unit=TR.specialsUnit[o.id]; });
EN.desserts.forEach(function(o){ var t=TR.desserts[o.id]; if(t){ o.n=t[0]; o.d=t[1]; } o.unit=TR.dessertsUnit; });
EN.dessertsNote = "All loaf cakes are parve";
EN.kos.n = "Biscotti cup desserts"; EN.kos.types = "We'll coordinate the kinds with you";

EN.drinks.n = "Soft drinks"; EN.drinks.size = "1.5 L bottles"; EN.drinks.types = TR.drinkTypes.slice();
EN.wineSeries.forEach(function(s){ var t=TR.wineSeries[s.id]; if(t){ s.n=t.n; s.short=t.short; s.types=t.types.slice(); } });
EN.wine.n = "Or HaGanuz wines"; EN.wine.range = "Amuka series ₪65 · Marom series ₪99 per bottle";

EN.services.forEach(function(s){ var t=TR.services[s.id]; if(t){ s.t=t.t; s.opts=t.opts.slice(); s.note=t.note; } });

EN.delivery.forEach(function(a){ if(TR.areas[a.id]) a.n=TR.areas[a.id]; });
EN.deliveryOtherNote = "We'll update you about the delivery cost for your area";
EN.eventTypes = TR.eventTypes.slice();

EN.fishCourse.note = "You can add the fish as an intermediate course, in addition to the two mains";
EN.fishCourse.tiersText = "Up to 39 portions: one kind of fish · 40–49 portions: up to 2 · 50 portions and up: up to 3";

EN.allergyNote = "For guests with allergies or sensitivities: our kitchen is not sterile and handles products containing gluten, eggs, sesame, nuts, soy, celery, mustard, fish and more. Traces of any of these may be present in any dish. The responsibility to check that the food suits a personal sensitivity lies with the customer.";

EN.notes = [
  "All food and salads are prepared on site — no soup powders and no preservatives",
  "Cooked food arrives in large aluminum trays for reheating at the event",
  "Delivery to the event: Haifa, Nesher & Tirat Carmel ₪35 · The Krayot, Atlit & Rechasim ₪70",
  "Minimum 30 guests"
];

EN.reviews.list[0].name = TR.reviews["אביעד"]; EN.reviews.list[0].text = TR.reviews.t0;
EN.reviews.list[1].name = TR.reviews["יעקב"]; EN.reviews.list[1].text = TR.reviews.t1;

/* ---- ui (אנגלית) ---- */
EN.ui = {
  docTitle: "Event catering · Order online | Shem Tov Deli, Haifa",
  navBasad: "בס״ד",
  navLink: "To the Shem Tov site",
  navCtaTitle: "Quick order", navCtaSub: "Instant price · from ₪{p}",
  heroEyebrow: "Catering for events & celebrations",
  heroBadatz: "Badatz Yoreh De'ah · Rabbi Shlomo Machpud",
  heroLogoAlt: "Shem Tov Deli — event catering",
  heroSub: "Home-style food with soul for a brit, bar mitzvah, Shabbat chatan and every celebration. Choose your menu here, see the price instantly and order.",
  heroPriceLabel1: "Full event portion · from", heroPriceLabel2: "per guest",
  heroAll: "Or <b>all inclusive — from ₪{p} per guest</b>, including soft drinks and wine",
  heroCta: "Choose your menu & order",
  heroWa: "Quick question on WhatsApp",
  heroWaMsg: "Hello! I have a question about event catering",

  howEyebrow: "How it works", howTitle: "Three steps to order",
  step1t: "Tell us about the event", step1d: "Date, time, how many guests and where to bring it.",
  step2t: "Pick your menu", step2d: "Salads, mains, sides, and if you'd like: drinks, wine, desserts, waiters.",
  step3t: "Send the order", step3d: "The order reaches us on WhatsApp, and we get back to you to confirm the date and details.",

  galEyebrow: "From our kitchen", galTitle: "This is how it looks on the table",
  galAlt: "Food from Shem Tov Deli", galZoom: "Enlarge image",

  trustReviews: "{rating} on Google · {count} reviews",
  trustKosher: "Strictly kosher · Badatz Yoreh De'ah Machpud",
  trustHandmade: "Home-style handmade food",
  trustHome: "A taste of home",
  trustNoPowder: "No soup powders, no preservatives",
  trustMin: "From {min} guests",

  reviewsEyebrow: "What people say", reviewsTitle: "Happy customers",
  reviewsCount: "{count} Google reviews", reviewsLink: "All reviews on Google",

  quoteEyebrow: "Build your event", quoteTitle: "The menu and price for your event",
  quoteLead: "Select what you'd like and the price updates as you go. At the end, tap \u201cSend the order\u201d.",

  legend1: "Event details", legend2: "The menu", legend3: "Desserts, drinks & service", legend4: "Your details",
  lblType: "Event type", lblDate: "Event date",
  lblTime: "Food arrival time", lblTimePickup: "Pickup time",
  lblGuests: "Number of guests", guestsLess5:"minus 5", guestsLess1:"minus 1", guestsMore1:"plus 1", guestsMore5:"plus 5",
  lblDel: "How does the food arrive?", segDelivery: "Delivery to the event", segPickup: "Self pickup",
  lblArea: "Delivery area",
  lblLoc: "Address / event location", phLoc: "e.g. Ohel Moshe Synagogue, 5 HaNevi'im St, Haifa",
  pickupHint: "Self pickup from the deli, 1 Wedgwood Ave, Haifa · Sun–Thu 10:00–18:00 · Fri 10:00–13:00",

  fishQ: "Fish as an intermediate course?", segFishNo: "No, thanks", segFishYes: "Yes, add a fish course",
  fishSub: "+₪{add} per guest (salmon ₪{salmon}) · {note}",
  fishWhich: "Which fish?",
  fishPickSub: "{tiers}. If you choose several kinds, the price follows the most expensive.",

  lblNotes: "Anything else we should know?", phNotes: "Special requests, serving time, notes about the event...",
  lblName: "Full name", lblPhone: "Phone", lblEmail: "Email", emailOpt: "(optional)", phPhone: "05X-XXXXXXX",
  sendBtn: "Send the order",
  fine: "The order is sent to us on WhatsApp and saved with us. We'll get back to you to confirm the date and details. The price shown is the price to pay, including VAT.",

  saladsTitle: "Salads & dips", mainsTitle: "Main courses", mainsSub: "Fish, chicken, beef or vegan — choose 2",
  sidesTitle: "Sides", rollsTitle: "Personal roll", rollsSub: "one per guest",
  counter: "{n} of {lim} selected",
  memulaPick: "Vegan stuffed — choose {n} kinds:",
  overFull: "The package includes {lim}. To choose another, first deselect one.",
  dayDefault: "This dish isn't available on the selected day", daySuffix: ". You can choose another dish or change the event date.",

  fishOne: "For {g} portions you can choose one kind of fish",
  fishUpTo: "For {g} portions you can choose up to {mx} kinds of fish",
  fishTrimmed: ". The last selected kind was removed.",
  fishElse: ". To choose another, deselect one first.",

  specialsTitle: "Specials", specialsSub: "Extra, by quantity",
  dessertsTitle: "Desserts", dessertsSub: "Extra",
  kosLine: "+₪{add} per guest · for all guests · {types}", kosNo: "No, thanks", kosYes: "Yes, for all guests",
  cakesSubh: "Biscotti loaf cakes", cakesNote: "{note}",
  cakeMeta: "{d} · ₪{price} per cake", cakeMetaParve: "{d} · parve · ₪{price} per cake",

  drinksIncl: "Included in the all-inclusive package", drinksNo: "Not needed", drinksYes: "Yes, add soft drinks",
  drinksWhich: "Which kinds? (several allowed)",
  drinksHint: "For {g} guests we recommend ~{b} bottles of 1.5 L (about half a liter per person).",

  wineInclTitle: "Wine — included in the package",
  wineInclSub: "A bottle of wine per {per} guests, from Or HaGanuz's Amuka series. Just choose the kinds.",
  wineExtraSub: "Extra · as many bottles as you like",
  wineSeriesLine: "{name} · ₪{price} per bottle",
  wineCounter: "{n} of {cap} bottles selected",
  perBottleShort: "₪{price}",

  erMain: "{name} (₪{price}) × {g} guests",
  erAdd: "{name} (+₪{add} × {g})",
  fishLineName: "Fish intermediate course",
  totalLabel: "Total to pay", perGuestSmall: "{per} per guest",
  vatNote: "Price includes VAT. {unp}",
  smallEventLine: "Small event ({sm}–{max} guests)",

  unpPrefix: "Extra: {list} — we'll confirm their price with you by phone.",
  unpInclAll: "Includes soft drinks and wine.",
  unpWaiters: "Waiters (external team, arranged separately)",
  unpDeliveryArea: "Delivery (by area)", unpDeliveryTo: "Delivery to {area}", unpDrinks: "Soft drinks",

  sbMain: "{g} guests · ~{total}",
  sbSub: "Salads {s}/{sl} · Mains {m}/{ml} · Sides {d}/{dl}", sbBtn: "Send",

  guestBelowSmall: "Online orders start at {min} guests. For a smaller event, give us a call.",
  guestSurcharge: "Minimum {min} guests. For {sm}–{max} guests there's a +₪{add} per-guest surcharge.",
  guestCalc: "Calculating for {g} guests",
  areaFee: "Delivery to {area}: ₪{fee}",

  timeFri: "On Friday until {to}.", timeSat: "No deliveries or pickups on Shabbat — choose another date.",
  timeBetween: "Between {from} and {to}.", timePlaceholder: "Choose a time",

  less: "Less", more: "More",

  doneTitle: "Thank you! Your order was received",
  doneWa: "Send the order on WhatsApp", doneCopy: "Copy order summary", doneCopied: "Copied ✓", doneClose: "Back to page",
  doneOpened: "We opened WhatsApp with your ready order — just tap \u201cSend\u201d. If it didn't open, tap the button.",
  doneClosed: "Tap the button to send us your order on WhatsApp — it's already written and ready.",
  lbClose: "Close",

  footTel: "Phone", footWa: "WhatsApp", footStmt: "Accessibility statement",

  waHello: "Hello!",

  sumTitle: "B\"H — Event order from the website",
  sumCustomer: "*Customer details*", sumName: "Name", sumPhone: "Phone", sumEmail: "Email",
  sumEvent: "*The event*", sumType: "Type", sumDate: "Date",
  sumTimeArrival: "Food arrival time", sumTimePickup: "Pickup time", sumGuests: "Guests", sumSupply: "Supply",
  sumDash: "—", sumDeliveryCostTBD: "delivery cost TBD",
  sumPackage: "*Package — {name} ₪{price} per guest*{incl}", sumInclWineDrinks: " (includes soft drinks & wine)",
  sumSalads: "Salads & dips ({n}/{lim}):", sumMains: "Mains ({n}/{lim}):", sumSides: "Sides ({n}/{lim}):",
  sumNone: "• none selected",
  sumFish: "Fish intermediate course (+₪{add} per guest): {list}", sumKinds: " ({n} kinds)",
  sumRoll: "Roll", sumSpecials: "Specials:",
  sumKos: "Biscotti cup desserts for all {g} guests (+₪{add} per guest)", sumCakes: "Loaf cakes:",
  sumDrinksWine: "*Drinks & wine*",
  sumDrinksYes: "Soft drinks (1.5 L bottles, ~{b} recommended): {list}", sumDrinksNo: "Soft drinks: not needed",
  sumWineIncl: "Wine included ({n} Amuka bottles): {list}", sumWineExtra: "Wine: {list}",
  sumToChoose: "to be chosen", sumKindsToChoose: "kinds to be chosen",
  sumService: "*Service*", sumServingSeparate: " (to arrange separately)",
  sumNotesLabel: "*Notes:* ",
  sumTotal: "*Total to pay: {total}* ({per} per guest × {g}{extras})", sumExtrasPart: " + extras {x}",
  sumUnpriced: "Extra, price to coordinate: {list}",
  memulaDefault: "2 kinds to choose",
  bullet: "• ",
  dateFmt: "{day} {dd}/{mm}/{yyyy}",
  days: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],

  errPrefix: "We're missing: ",
  vName: "full name", vPhone: "a valid phone", vDate: "event date", vDateSat: "a non-Shabbat date",
  vTimeArrival: "food arrival time", vTimePickup: "pickup time", vGuests: "number of guests", vArea: "delivery area",
  vDayDefault: "a dish not available on the selected day"
};

/* ---- נגישות (אנגלית) ---- */
EN.a11y = {
  langShort: "ע", langLabel: "מעבר לעברית", openLabel: "Accessibility menu",
  themeLabel: "Toggle design (light/dark)", skip: "Skip to main content",
  menu: { title: "Accessibility", close: "Close", bigger: "Larger text", smaller: "Smaller text",
    contrast: "High contrast", links: "Highlight links", readable: "Readable font", stopMotion: "Stop motion",
    reset: "Reset", statement: "Accessibility statement" },
  statement: {
    title: "Accessibility statement",
    updated: "Updated December 2026",
    body: [
      "Shem Tov Deli places great importance on providing equal service to all customers, including people with disabilities. We work to keep this event-ordering site accessible and easy to use.",
      "The site was built in accordance with the Equal Rights for People with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013, and the Israeli standard SI 5568 at level AA, based on the WCAG 2.0 guidelines.",
      "The site includes an accessibility menu offering larger text, high contrast, highlighted links, a readable font and stopping animations. The site supports keyboard navigation, screen readers and the user's system settings.",
      "Despite our efforts to make every part of the site accessible, some parts may not yet be fully accessible. We continue to improve accessibility on an ongoing basis.",
      "If you encountered an accessibility difficulty or have a suggestion for improvement, we'd be glad for you to contact us and we'll address it as soon as possible."
    ],
    coordinatorTitle: "Accessibility contact",
    coordinatorNote: "You're welcome to contact us with any accessibility question or request, and we'll do our best to respond quickly.",
    phoneLabel: "Phone", waLabel: "WhatsApp"
  }
};

window.SITE = { he: HE, en: EN };
/* תאימות לאחור: קוד ישן שמצפה ל-window.EV */
window.EV = HE;
})();
