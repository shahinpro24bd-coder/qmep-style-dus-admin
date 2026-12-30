import { company } from "@/lib/site";

export type ChatLang = "en" | "ar" | "ur" | "bn" | "roman";

export function detectChatLang(text: string): ChatLang {
  if (/[\u0980-\u09FF]/.test(text)) return "bn";
  if (/[\u0600-\u06FF]/.test(text)) {
    // Urdu-specific letters/words; otherwise treat Arabic script as Arabic.
    if (/[ےھٹڈڑںگچپژ]/.test(text) || /(آپ|کیا|سروسز|رابطہ|قیمت|کہاں|دفتر)/.test(text)) return "ur";
    return "ar";
  }
  const s = text.toLowerCase();
  if (/\b(apnader|apnara|kothay|kothai|ki ki|service gula|dam koto|koto taka|office ta|number ta|jogajog|chaile|lagbe|bolen|bolun|ache|ase|kobe|koyta|koytay)\b/.test(s)) return "roman";
  return "en";
}

const A: Record<string, Record<ChatLang, string>> = {
  private: {
    en: "Those project and client details are kept private, so I cannot share names. I can tell you about our experience by sector instead, such as healthcare, residential, hospitality and retail across the UAE.",
    ar: "تفاصيل المشاريع والعملاء خاصة، لذلك لا أستطيع مشاركة الأسماء. يمكنني إخبارك عن خبرتنا حسب القطاع، مثل الرعاية الصحية والسكني والضيافة والتجزئة في الإمارات.",
    ur: "پراجیکٹ اور کلائنٹ کی تفصیلات نجی رکھی جاتی ہیں، اس لیے میں نام نہیں بتا سکتا۔ میں آپ کو شعبے کے حساب سے تجربہ بتا سکتا ہوں، جیسے صحت، رہائشی، مہمان نوازی اور ریٹیل۔",
    bn: "প্রজেক্ট ও ক্লায়েন্টের তথ্য গোপন রাখা হয়, তাই নাম বলতে পারব না। তবে সেক্টর অনুযায়ী অভিজ্ঞতা বলতে পারি, যেমন হেলথকেয়ার, আবাসিক, হসপিটালিটি ও রিটেইল।",
    roman: "Project ar client er details private rakha hoy, tai naam bolte parbo na. Tobe sector onujayi experience bolte pari, jemon healthcare, residential, hospitality ar retail.",
  },
  price: {
    en: `Price depends on the project scope, drawings and site conditions, so we do not quote a fixed rate here. Send the location, area and required services on WhatsApp ${company.mobile}, and the team can guide you with a proper quotation.`,
    ar: `يعتمد السعر على نطاق المشروع والمخططات وظروف الموقع، لذلك لا نعطي سعرا ثابتا هنا. أرسل الموقع والمساحة والخدمات المطلوبة على واتساب ${company.mobile} وسيوجهك الفريق بعرض سعر مناسب.`,
    ur: `قیمت پراجیکٹ کے دائرے، ڈرائنگز اور سائٹ کی صورتحال پر منحصر ہے، اس لیے یہاں مقررہ ریٹ نہیں دیا جاتا۔ مقام، رقبہ اور مطلوبہ سروسز واٹس ایپ ${company.mobile} پر بھیجیں، ٹیم مناسب کوٹیشن دے گی۔`,
    bn: `দাম প্রজেক্টের স্কোপ, ড্রয়িং ও সাইটের অবস্থার ওপর নির্ভর করে, তাই এখানে নির্দিষ্ট রেট বলা হয় না। লোকেশন, এরিয়া ও কোন সার্ভিস লাগবে WhatsApp ${company.mobile} নম্বরে পাঠান, টিম সঠিক কোটেশন দেবে।`,
    roman: `Dam project er scope, drawing ar site condition er upor depend kore, tai ekhane fixed rate bola hoy na. Location, area ar ki service lagbe WhatsApp ${company.mobile} number e pathan, team proper quotation dibe.`,
  },
  contact: {
    en: `You can reach QMEP on WhatsApp ${company.mobile}, call ${company.phone}, or email ${company.email}. WhatsApp is usually the quickest for project details.`,
    ar: `يمكنك التواصل مع QMEP على واتساب ${company.mobile} أو الاتصال على ${company.phone} أو البريد ${company.email}. واتساب هو الأسرع عادة لتفاصيل المشروع.`,
    ur: `آپ QMEP سے واٹس ایپ ${company.mobile}، کال ${company.phone} یا ای میل ${company.email} پر رابطہ کر سکتے ہیں۔ پراجیکٹ کی تفصیلات کے لیے واٹس ایپ عام طور پر تیز ترین ہے۔`,
    bn: `QMEP-এর WhatsApp ${company.mobile}, কল ${company.phone}, ইমেইল ${company.email}। প্রজেক্টের বিস্তারিত পাঠাতে WhatsApp-ই সবচেয়ে দ্রুত।`,
    roman: `QMEP er WhatsApp ${company.mobile}, call ${company.phone}, email ${company.email}. Project details pathate WhatsApp ei sobcheye fast.`,
  },
  address: {
    en: `Our office is at ${company.address}. We work across Dubai, Abu Dhabi and the wider UAE.`,
    ar: `مكتبنا في ${company.address}. ونعمل في دبي وأبوظبي وبقية الإمارات.`,
    ur: `ہمارا دفتر ${company.address} میں ہے۔ ہم دبئی، ابوظہبی اور پورے متحدہ عرب امارات میں کام کرتے ہیں۔`,
    bn: `আমাদের অফিস ${company.address}। আমরা দুবাই, আবুধাবি ও পুরো UAE জুড়ে কাজ করি।`,
    roman: `Amader office ${company.address}. Amra Dubai, Abu Dhabi ar puro UAE te kaj kori.`,
  },
  hours: {
    en: `Office hours are ${company.hours}. For urgent project matters, WhatsApp ${company.mobile} is the best way to reach us.`,
    ar: `ساعات المكتب هي ${company.hours}. وللأمور العاجلة، واتساب ${company.mobile} هو أفضل وسيلة للتواصل.`,
    ur: `دفتر کے اوقات ${company.hours} ہیں۔ فوری معاملات کے لیے واٹس ایپ ${company.mobile} بہترین ذریعہ ہے۔`,
    bn: `অফিসের সময় ${company.hours}। জরুরি বিষয়ে WhatsApp ${company.mobile} নম্বরে যোগাযোগ করাই ভালো।`,
    roman: `Office time ${company.hours}. Urgent hole WhatsApp ${company.mobile} number e jogajog korai valo.`,
  },
  established: {
    en: "QMEP was established in Dubai in 2007, so the team brings nearly 20 years of MEP and interior experience in the UAE.",
    ar: "تأسست QMEP في دبي عام 2007، لذلك يمتلك الفريق خبرة تقارب 20 عاما في أعمال MEP والديكور الداخلي في الإمارات.",
    ur: "QMEP 2007 میں دبئی میں قائم ہوئی، اس لیے ٹیم کو متحدہ عرب امارات میں MEP اور انٹیریئر کا تقریبا 20 سال کا تجربہ ہے۔",
    bn: "QMEP ২০০৭ সালে দুবাইয়ে প্রতিষ্ঠিত, তাই UAE-তে MEP ও ইন্টেরিয়রে টিমের প্রায় ২০ বছরের অভিজ্ঞতা আছে।",
    roman: "QMEP 2007 sale Dubai te established, tai UAE te MEP ar interior e team er pray 20 bochorer experience ase.",
  },
  services: {
    en: "We handle HVAC and mechanical, electrical, plumbing and drainage, fire and life safety, ELV and smart building systems, and interior design and fit-out. We also cover design, BIM, approvals, installation, testing, handover, DLP, O&M and AMC. Which service do you need?",
    ar: "نتعامل مع التكييف والميكانيكا والكهرباء والسباكة والصرف وأنظمة الحريق والسلامة وأنظمة ELV والمباني الذكية والتصميم الداخلي والتشطيبات. كما نغطي التصميم وBIM والاعتمادات والتركيب والاختبار والتسليم والصيانة. ما الخدمة التي تحتاجها؟",
    ur: "ہم HVAC اور مکینیکل، الیکٹریکل، پلمبنگ اور ڈرینیج، فائر اینڈ لائف سیفٹی، ELV اور اسمارٹ بلڈنگ سسٹمز، اور انٹیریئر ڈیزائن و فٹ آؤٹ کرتے ہیں۔ ڈیزائن، BIM، منظوری، انسٹالیشن، ٹیسٹنگ، ہینڈ اوور اور AMC بھی شامل ہیں۔ آپ کو کون سی سروس چاہیے؟",
    bn: "আমরা HVAC ও মেকানিক্যাল, ইলেকট্রিক্যাল, প্লাম্বিং ও ড্রেনেজ, ফায়ার ও লাইফ সেফটি, ELV ও স্মার্ট বিল্ডিং, আর ইন্টেরিয়র ডিজাইন ও ফিট-আউট করি। ডিজাইন, BIM, অ্যাপ্রুভাল, ইনস্টলেশন, টেস্টিং, হ্যান্ডওভার, DLP, O&M ও AMC-ও আছে। কোন সার্ভিসটা লাগবে?",
    roman: "Amra HVAC ar mechanical, electrical, plumbing ar drainage, fire and life safety, ELV ar smart building, ar interior design ar fit-out kori. Design, BIM, approval, installation, testing, handover, DLP, O&M ar AMC o ase. Kon service ta lagbe?",
  },
  hvac: {
    en: "Yes, HVAC is one of our core services: chilled water systems, ventilation, air distribution, smoke extraction, hot water and boilers, plus testing, adjusting and commissioning. Is this for a new project or an existing building?",
    ar: "نعم، التكييف من خدماتنا الأساسية: أنظمة المياه المبردة والتهوية وتوزيع الهواء واستخراج الدخان والماء الساخن والغلايات، مع الاختبار والضبط والتشغيل. هل هذا لمشروع جديد أم مبنى قائم؟",
    ur: "جی ہاں، HVAC ہماری بنیادی سروسز میں سے ہے: چلڈ واٹر سسٹمز، وینٹیلیشن، ایئر ڈسٹری بیوشن، اسموک ایکسٹریکشن، گرم پانی اور بوائلرز، ساتھ ٹیسٹنگ اور کمیشننگ۔ یہ نیا پراجیکٹ ہے یا موجودہ عمارت؟",
    bn: "হ্যাঁ, HVAC আমাদের মূল সার্ভিসের একটি: চিলড ওয়াটার, ভেন্টিলেশন, এয়ার ডিস্ট্রিবিউশন, স্মোক এক্সট্র্যাকশন, হট ওয়াটার ও বয়লার, সঙ্গে টেস্টিং ও কমিশনিং। এটা নতুন প্রজেক্ট নাকি পুরনো বিল্ডিংয়ের জন্য?",
    roman: "Hya, HVAC amader core service: chilled water, ventilation, air distribution, smoke extraction, hot water ar boiler, sathe testing ar commissioning. Eita new project naki existing building er jonno?",
  },
  electrical: {
    en: "Yes, we do electrical power distribution, lighting and emergency lighting, small power, earthing, lightning protection, authority approvals, testing and commissioning. What type of building is it?",
    ar: "نعم، نقوم بتوزيع الطاقة الكهربائية والإضاءة وإضاءة الطوارئ والطاقة الصغيرة والتأريض والحماية من الصواعق والاعتمادات والاختبار والتشغيل. ما نوع المبنى؟",
    ur: "جی ہاں، ہم الیکٹریکل پاور ڈسٹری بیوشن، لائٹنگ اور ایمرجنسی لائٹنگ، اسمال پاور، ارتھنگ، لائٹننگ پروٹیکشن، منظوری، ٹیسٹنگ اور کمیشننگ کرتے ہیں۔ عمارت کس قسم کی ہے؟",
    bn: "হ্যাঁ, আমরা ইলেকট্রিক্যাল পাওয়ার ডিস্ট্রিবিউশন, লাইটিং ও ইমার্জেন্সি লাইটিং, স্মল পাওয়ার, আর্থিং, লাইটনিং প্রোটেকশন, অ্যাপ্রুভাল, টেস্টিং ও কমিশনিং করি। বিল্ডিংটা কী ধরনের?",
    roman: "Hya, amra electrical power distribution, lighting ar emergency lighting, small power, earthing, lightning protection, approval, testing ar commissioning kori. Building ta ki type er?",
  },
  plumbing: {
    en: "Yes, plumbing and drainage includes domestic water supply, sanitary plumbing, soil and waste drainage, stormwater networks, pumping systems and hot water distribution. Is it a new installation or a repair and upgrade?",
    ar: "نعم، تشمل السباكة والصرف إمداد المياه المنزلية والسباكة الصحية وصرف التربة والنفايات وشبكات مياه الأمطار وأنظمة الضخ وتوزيع الماء الساخن. هل هو تركيب جديد أم إصلاح وتطوير؟",
    ur: "جی ہاں، پلمبنگ اور ڈرینیج میں گھریلو پانی کی فراہمی، سینیٹری پلمبنگ، سوائل اور ویسٹ ڈرینیج، اسٹارم واٹر نیٹ ورک، پمپنگ سسٹمز اور گرم پانی کی تقسیم شامل ہیں۔ یہ نئی انسٹالیشن ہے یا مرمت؟",
    bn: "হ্যাঁ, প্লাম্বিং ও ড্রেনেজে ডোমেস্টিক ওয়াটার সাপ্লাই, স্যানিটারি প্লাম্বিং, সয়েল ও ওয়েস্ট ড্রেনেজ, স্টর্মওয়াটার, পাম্পিং সিস্টেম ও হট ওয়াটার ডিস্ট্রিবিউশন আছে। নতুন ইনস্টলেশন নাকি মেরামত?",
    roman: "Hya, plumbing ar drainage e domestic water supply, sanitary plumbing, soil ar waste drainage, stormwater, pumping system ar hot water distribution ase. New installation naki repair?",
  },
  fire: {
    en: "Yes, fire and life safety covers fire alarm systems, detectors and panels, emergency lighting, fire pumps, sprinklers, hydrants, hose reels and extinguishers, with testing and commissioning. Do you need design, installation, or both?",
    ar: "نعم، تشمل أنظمة الحريق والسلامة إنذار الحريق والكواشف واللوحات وإضاءة الطوارئ ومضخات الحريق والرشاشات وصنابير الإطفاء وبكرات الخراطيم والطفايات، مع الاختبار والتشغيل. هل تحتاج التصميم أم التركيب أم كليهما؟",
    ur: "جی ہاں، فائر اینڈ لائف سیفٹی میں فائر الارم، ڈیٹیکٹرز اور پینلز، ایمرجنسی لائٹنگ، فائر پمپس، اسپرنکلرز، ہائیڈرنٹس، ہوز ریلز اور بجھانے والے آلات شامل ہیں، ٹیسٹنگ اور کمیشننگ کے ساتھ۔ ڈیزائن چاہیے، انسٹالیشن یا دونوں؟",
    bn: "হ্যাঁ, ফায়ার ও লাইফ সেফটিতে ফায়ার অ্যালার্ম, ডিটেক্টর ও প্যানেল, ইমার্জেন্সি লাইটিং, ফায়ার পাম্প, স্প্রিংকলার, হাইড্র্যান্ট, হোস রিল ও এক্সটিংগুইশার আছে, টেস্টিং ও কমিশনিংসহ। ডিজাইন, ইনস্টলেশন নাকি দুটোই লাগবে?",
    roman: "Hya, fire and life safety te fire alarm, detector ar panel, emergency lighting, fire pump, sprinkler, hydrant, hose reel ar extinguisher ase, testing ar commissioning shoho. Design, installation naki duitai lagbe?",
  },
  elv: {
    en: "Yes, ELV and smart building work includes CCTV, access control, BMS, intercom, gate barriers and Wi-Fi infrastructure, with integration, testing and commissioning. Which system are you planning?",
    ar: "نعم، تشمل أعمال ELV والمباني الذكية كاميرات المراقبة والتحكم بالدخول ونظام إدارة المباني والإنتركوم وحواجز البوابات والواي فاي، مع الدمج والاختبار والتشغيل. ما النظام الذي تخطط له؟",
    ur: "جی ہاں، ELV اور اسمارٹ بلڈنگ میں CCTV، ایکسیس کنٹرول، BMS، انٹرکام، گیٹ بیریئر اور وائی فائی شامل ہیں، انٹیگریشن، ٹیسٹنگ اور کمیشننگ کے ساتھ۔ آپ کس سسٹم کی منصوبہ بندی کر رہے ہیں؟",
    bn: "হ্যাঁ, ELV ও স্মার্ট বিল্ডিংয়ে CCTV, অ্যাক্সেস কন্ট্রোল, BMS, ইন্টারকম, গেট ব্যারিয়ার ও Wi-Fi আছে, ইন্টিগ্রেশন, টেস্টিং ও কমিশনিংসহ। কোন সিস্টেমটা পরিকল্পনা করছেন?",
    roman: "Hya, ELV ar smart building e CCTV, access control, BMS, intercom, gate barrier ar Wi-Fi ase, integration, testing ar commissioning shoho. Kon system ta plan kortesen?",
  },
  interior: {
    en: "Yes, interior design and fit-out covers space planning, 3D and BIM, civil fit-out, gypsum and ceilings, flooring, wall finishes, joinery and commercial or hospitality fit-out with MEP integration. Is it an office, restaurant, retail space or home?",
    ar: "نعم، يشمل التصميم الداخلي والتشطيبات تخطيط المساحات والتصميم ثلاثي الأبعاد وBIM وأعمال التشطيب المدني والجبس والأسقف والأرضيات وتشطيبات الجدران والنجارة وتشطيبات المكاتب والمطاعم والتجزئة مع دمج MEP. هل هو مكتب أم مطعم أم متجر أم منزل؟",
    ur: "جی ہاں، انٹیریئر ڈیزائن اور فٹ آؤٹ میں اسپیس پلاننگ، 3D اور BIM، سول فٹ آؤٹ، جپسم اور سیلنگ، فلورنگ، وال فنشز، جوائنری اور کمرشل یا ہاسپٹلٹی فٹ آؤٹ MEP انٹیگریشن کے ساتھ شامل ہیں۔ یہ دفتر ہے، ریستوراں، ریٹیل یا گھر؟",
    bn: "হ্যাঁ, ইন্টেরিয়র ডিজাইন ও ফিট-আউটে স্পেস প্ল্যানিং, 3D ও BIM, সিভিল ফিট-আউট, জিপসাম ও সিলিং, ফ্লোরিং, ওয়াল ফিনিশ, জয়েনারি এবং MEPসহ কমার্শিয়াল বা হসপিটালিটি ফিট-আউট আছে। অফিস, রেস্টুরেন্ট, রিটেইল নাকি বাসা?",
    roman: "Hya, interior design ar fit-out e space planning, 3D ar BIM, civil fit-out, gypsum ar ceiling, flooring, wall finish, joinery ar MEP shoho commercial ba hospitality fit-out ase. Office, restaurant, retail naki basha?",
  },
  amc: {
    en: "Yes, we offer Annual Maintenance Contracts with routine preventive visits, corrective maintenance, emergency call-outs, monthly reports and SLA-based response, plus DLP and O&M support. What kind of facility needs cover?",
    ar: "نعم، نقدم عقود صيانة سنوية مع زيارات وقائية دورية وصيانة تصحيحية واستدعاءات طوارئ وتقارير شهرية واستجابة حسب اتفاقية مستوى الخدمة، إضافة إلى دعم DLP وO&M. ما نوع المنشأة؟",
    ur: "جی ہاں، ہم سالانہ مینٹیننس کنٹریکٹس دیتے ہیں جن میں معمول کی احتیاطی وزٹس، اصلاحی مینٹیننس، ایمرجنسی کال آؤٹس، ماہانہ رپورٹس اور SLA رسپانس شامل ہیں، ساتھ DLP اور O&M سپورٹ۔ کس قسم کی سہولت ہے؟",
    bn: "হ্যাঁ, আমরা Annual Maintenance Contract দিই: নিয়মিত প্রিভেন্টিভ ভিজিট, কারেক্টিভ মেইনটেন্যান্স, ইমার্জেন্সি কল-আউট, মাসিক রিপোর্ট ও SLA রেসপন্স, সঙ্গে DLP ও O&M সাপোর্ট। কোন ধরনের ফ্যাসিলিটি?",
    roman: "Hya, amra Annual Maintenance Contract dei: routine preventive visit, corrective maintenance, emergency call-out, monthly report ar SLA response, sathe DLP ar O&M support. Ki type er facility?",
  },
  careers: {
    en: `Current openings are listed on the Careers page. You can also email your CV to ${company.email} with the role you are applying for in the subject.`,
    ar: `الوظائف الحالية موجودة في صفحة الوظائف. يمكنك أيضا إرسال سيرتك الذاتية إلى ${company.email} مع ذكر الوظيفة في العنوان.`,
    ur: `موجودہ آسامیاں کیریئرز پیج پر ہیں۔ آپ اپنی CV ${company.email} پر بھی بھیج سکتے ہیں، موضوع میں عہدہ لکھ کر۔`,
    bn: `বর্তমান চাকরির তালিকা Careers পেজে আছে। চাইলে ${company.email} ঠিকানায় CV পাঠাতে পারেন, সাবজেক্টে পদের নাম লিখে।`,
    roman: `Current job list Careers page e ase. Chaile ${company.email} address e CV pathate paren, subject e post er naam likhe.`,
  },
  areas: {
    en: "We are based in Deira, Dubai, and execute projects across Dubai, Abu Dhabi and the wider UAE. Where is your project located?",
    ar: "مقرنا في ديرة، دبي، وننفذ مشاريع في دبي وأبوظبي وبقية الإمارات. أين يقع مشروعك؟",
    ur: "ہم دیرہ، دبئی میں ہیں اور دبئی، ابوظہبی اور پورے متحدہ عرب امارات میں پراجیکٹس کرتے ہیں۔ آپ کا پراجیکٹ کہاں ہے؟",
    bn: "আমাদের বেস দেইরা, দুবাইয়ে, আর আমরা দুবাই, আবুধাবি ও পুরো UAE জুড়ে প্রজেক্ট করি। আপনার প্রজেক্ট কোথায়?",
    roman: "Amader base Deira, Dubai te, ar amra Dubai, Abu Dhabi ar puro UAE te project kori. Apnar project kothay?",
  },
  process: {
    en: "We can cover the full lifecycle: design and BIM, authority approvals, procurement, installation and fit-out, testing and TAB, snagging, handover, then DLP, O&M and AMC support. Which stage is your project at?",
    ar: "يمكننا تغطية دورة الحياة كاملة: التصميم وBIM والاعتمادات والمشتريات والتركيب والتشطيبات والاختبار وTAB وإصلاح الملاحظات والتسليم ثم دعم DLP وO&M وAMC. في أي مرحلة مشروعك؟",
    ur: "ہم پورا لائف سائیکل کور کر سکتے ہیں: ڈیزائن اور BIM، منظوری، پروکیورمنٹ، انسٹالیشن اور فٹ آؤٹ، ٹیسٹنگ اور TAB، اسنیگنگ، ہینڈ اوور، پھر DLP، O&M اور AMC سپورٹ۔ آپ کا پراجیکٹ کس مرحلے میں ہے؟",
    bn: "আমরা পুরো লাইফসাইকেল কভার করি: ডিজাইন ও BIM, অ্যাপ্রুভাল, প্রকিউরমেন্ট, ইনস্টলেশন ও ফিট-আউট, টেস্টিং ও TAB, স্ন্যাগিং, হ্যান্ডওভার, তারপর DLP, O&M ও AMC সাপোর্ট। আপনার প্রজেক্ট কোন পর্যায়ে আছে?",
    roman: "Amra full lifecycle cover kori: design ar BIM, approval, procurement, installation ar fit-out, testing ar TAB, snagging, handover, tarpor DLP, O&M ar AMC support. Apnar project kon stage e ase?",
  },
  sectors: {
    en: "We work across healthcare, cultural heritage, residential, commercial and retail, hospitality and restaurants, and industrial projects across the UAE. What type of project are you planning?",
    ar: "نعمل في الرعاية الصحية والتراث الثقافي والسكني والتجاري والتجزئة والضيافة والمطاعم والمشاريع الصناعية في الإمارات. ما نوع المشروع الذي تخطط له؟",
    ur: "ہم صحت، ثقافتی ورثہ، رہائشی، کمرشل اور ریٹیل، مہمان نوازی اور ریستوراں، اور صنعتی پراجیکٹس میں کام کرتے ہیں۔ آپ کس قسم کے پراجیکٹ کی منصوبہ بندی کر رہے ہیں؟",
    bn: "আমরা হেলথকেয়ার, কালচারাল হেরিটেজ, আবাসিক, কমার্শিয়াল ও রিটেইল, হসপিটালিটি ও রেস্টুরেন্ট এবং ইন্ডাস্ট্রিয়াল প্রজেক্টে কাজ করি। আপনি কী ধরনের প্রজেক্ট পরিকল্পনা করছেন?",
    roman: "Amra healthcare, cultural heritage, residential, commercial ar retail, hospitality ar restaurant, ar industrial project e kaj kori. Apni ki type er project plan kortesen?",
  },
  greeting: {
    en: "Hello, welcome to QMEP. Are you looking for MEP, interior fit-out, maintenance, or a quotation?",
    ar: "مرحبا بك في QMEP. هل تبحث عن أعمال MEP أم تشطيبات داخلية أم صيانة أم عرض سعر؟",
    ur: "QMEP میں خوش آمدید۔ آپ MEP، انٹیریئر فٹ آؤٹ، مینٹیننس یا کوٹیشن چاہتے ہیں؟",
    bn: "QMEP-তে স্বাগতম। আপনি কি MEP, ইন্টেরিয়র ফিট-আউট, মেইনটেন্যান্স নাকি কোটেশন খুঁজছেন?",
    roman: "QMEP te welcome. Apni ki MEP, interior fit-out, maintenance naki quotation khujtesen?",
  },
};

function has(s: string, words: string[]) {
  return words.some((w) => s.includes(w));
}

/** Instant, high-confidence answers for common questions. Returns null for
 * anything nuanced so the AI model handles it with conversation context. */
export function localChatAnswer(text: string): string | null {
  const raw = text.trim();
  if (!raw) return null;
  const lang = detectChatLang(raw);
  const s = raw.toLowerCase();
  const pick = (key: string) => A[key]![lang];

  if (has(s, ["client name", "project name", "consultant name", "contractor name", "licence", "license number", "bank detail", "confidential", "اسم العميل", "اسم المشروع", "کلائنٹ کا نام", "پراجیکٹ کا نام", "ক্লায়েন্টের নাম", "প্রজেক্টের নাম", "client er naam", "project er naam"])) return pick("private");
  if (/^(hi|hello|hey|assalamu alaikum|salam|مرحبا|السلام عليكم|ہیلو|হ্যালো|আসসালামু আলাইকুম)[!. ]*$/i.test(raw)) return pick("greeting");
  if (raw.length > 180) return null;

  const complex = has(s, ["why", "compare", "difference", "recommend", "best option", "should i", "problem", "not working", "broken", "leaking", "noise", "overheating", "কেন", "সমস্যা", "keno", "problem ase"]);
  if (complex) return null;

  if (/\b(rate|dam)\b/.test(s) || has(s, ["price", "cost", "quotation", "quote", "how much", "سعر", "تكلفة", "عرض سعر", "قیمت", "کوٹیشن", "দাম", "কোটেশন", "koto taka", "koto lagbe"])) return pick("price");
  if (/\bcall\b/.test(s) || has(s, ["whatsapp", "phone", "contact", "email", "واتساب", "هاتف", "تواصل", "بريد", "رابطہ", "فون", "ای میل", "যোগাযোগ", "ফোন", "ইমেইল", "jogajog", "number ta", "number ki"])) return pick("contact");
  if (has(s, ["opening hour", "office hour", "working hour", "when open", "ساعات العمل", "مواعيد", "دفتر کے اوقات", "অফিসের সময়", "koytay khole", "koyta theke"])) return pick("hours");
  if (has(s, ["address", "office location", "where is your office", "where are you located", "عنوان", "موقع المكتب", "دفتر کہاں", "অফিস কোথায়", "office kothay", "office ta kothay"])) return pick("address");
  if (has(s, ["established", "founded", "how many years", "years of experience", "تأسست", "سنوات الخبرة", "کب قائم", "কত বছরের অভিজ্ঞতা", "kobe established", "koto bochor"])) return pick("established");
  if (/\b(job|cv)\b/.test(s) || has(s, ["career", "vacancy", "hiring", "وظيفة", "وظائف", "نوکری", "চাকরি", "job ase"])) return pick("careers");
  if (has(s, ["amc", "annual maintenance", "maintenance contract", "عقد صيانة", "صيانة سنوية", "مینٹیننس کنٹریکٹ", "মেইনটেন্যান্স কন্ট্রাক্ট", "maintenance lagbe"])) return pick("amc");
  if (has(s, ["hvac", "air conditioning", "chilled water", "ventilation", "تكييف", "تهوية", "ایئر کنڈیشننگ", "এয়ার কন্ডিশনিং"])) return pick("hvac");
  if (has(s, ["electrical", "power distribution", "earthing", "lightning protection", "كهرباء", "تأريض", "الیکٹریکل", "ইলেকট্রিক্যাল"])) return pick("electrical");
  if (has(s, ["plumbing", "drainage", "sanitary", "سباكة", "صرف", "پلمبنگ", "ড্রেনেজ", "প্লাম্বিং"])) return pick("plumbing");
  if (has(s, ["fire alarm", "firefighting", "fire protection", "sprinkler", "إنذار الحريق", "إطفاء", "فائر الارم", "ফায়ার অ্যালার্ম"])) return pick("fire");
  if (has(s, ["elv", "cctv", "access control", "bms", "intercom", "gate barrier", "كاميرات", "تحكم بالدخول", "سی سی ٹی وی", "সিসিটিভি"])) return pick("elv");
  if (has(s, ["interior", "fit-out", "fit out", "joinery", "تصميم داخلي", "تشطيبات", "انٹیریئر", "ইন্টেরিয়র", "ফিট-আউট"])) return pick("interior");
  if (has(s, ["which areas", "areas do you", "operate in", "abu dhabi", "مناطق", "أبوظبي", "ابوظہبی", "কোন এলাকায়", "abu dhabi te"])) return pick("areas");
  if (has(s, ["lifecycle", "process", "how do you work", "turnkey", "دورة الحياة", "مراحل العمل", "لائف سائیکل", "লাইফসাইকেল", "কীভাবে কাজ"])) return pick("process");
  if (has(s, ["sector", "industries", "type of project", "قطاعات", "شعبے", "সেক্টর"])) return pick("sectors");
  if (has(s, ["service", "services", "what do you do", "mep", "خدمات", "خدماتكم", "سروسز", "সার্ভিস", "service gula", "ki ki service"])) return pick("services");
  return null;
}

export function fallbackChatAnswer(text: string): string {
  const lang = detectChatLang(text);
  const local = localChatAnswer(text);
  if (local) return local;
  const generic: Record<ChatLang, string> = {
    en: `I can help with QMEP services, maintenance, fit-out or a quotation. For a quick detailed reply, WhatsApp ${company.mobile} or call ${company.phone}.`,
    ar: `يمكنني المساعدة في خدمات QMEP والصيانة والتشطيبات وعروض الأسعار. لرد مفصل سريع، راسلنا على واتساب ${company.mobile} أو اتصل على ${company.phone}.`,
    ur: `میں QMEP سروسز، مینٹیننس، فٹ آؤٹ یا کوٹیشن میں مدد کر سکتا ہوں۔ تفصیلی جواب کے لیے واٹس ایپ ${company.mobile} یا کال ${company.phone} کریں۔`,
    bn: `QMEP সার্ভিস, মেইনটেন্যান্স, ফিট-আউট বা কোটেশনে সাহায্য করতে পারি। বিস্তারিত দ্রুত উত্তরের জন্য WhatsApp ${company.mobile} বা কল ${company.phone} করুন।`,
    roman: `QMEP service, maintenance, fit-out ba quotation e help korte pari. Detailed fast reply er jonno WhatsApp ${company.mobile} ba call ${company.phone} koren.`,
  };
  return generic[lang];
}
