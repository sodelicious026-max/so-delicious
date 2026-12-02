(function(){
const A={
h_k:"مجموعة مطاعم وحدائق · أربيل",h_t:"حيث تلتقي الضيافة الفاخرة بدفء العائلة",
h_p:"فرعان في أربيل، أكثر من 250 صنفاً، وأمسيات طرب يومية. اختر الفرع والوقت وشاهد المكان كما هو.",
sw_b1:"الفرع الأول",sw_b1s:"شارع 40",sw_b2:"الفرع الثاني",sw_b2s:"طريق كويه",live_n:"الوقت الآن ليل في أربيل",live_d:"الوقت الآن نهار في أربيل",
mq:["أمسيات طرب يومية","قاعات VIP","أعياد الميلاد","مطبخ شرقي وعالمي","حدائق عائلية","فرنشايز ووكالات"],
mf_k:"بيان سو دليشز",mf_t:"نؤمن أن الطعام الجيد يبدأ من الاحترام. احترام المكوّن، واحترام الوقت، واحترام الضيف الذي اختارنا ليقضي معنا أجمل لحظاته مع عائلته. لهذا نبني كل تفصيلة بعناية، من الطبق إلى الضوء إلى الابتسامة.",
pl:[["الضيافة","كل ضيف يُستقبل كأنه الأول."],["الجودة","معايير ثابتة ومراجعة يومية."],["العائلة","أجواء آمنة ومبهجة للجميع."],["الابتكار","تجربة رقمية وأفكار متجددة."]],
rm_k:"خارطة الطريق",rm_t:"من أربيل إلى كل المحافظات",
rm:[["2023","الانطلاقة","افتتاح الفرع الأول في شارع 40.",1],["2025","التوسع","افتتاح الفرع الثاني على طريق كويه.",1],["2026","شهادة الجودة","العمل على شهادة الجودة للمنشآت السياحية.",0],["التالي","الفرنشايز","وكلاء وفروع جديدة في المحافظات.",0]],
done:"منجز",prog:"قيد التنفيذ",
g_sig:"أطباق التوقيع",g_main:"الأطباق",g_sweet:"الحلويات",g_drink:"المشروبات",g_shisha:"الأركيلة",items:"صنف",open:"استعرض",close:"إغلاق",sig_t:"توقيع سو دليشز",sig_p:"أطباق ابتكرها مطبخنا وتحمل اسمنا.",
rv_k:"آراء ضيوفنا",rv_t:"تقييمات خمس نجوم من Google",rv_p:"كلمات حقيقية كتبها ضيوفنا على خرائط Google.",rv_tr:"مترجم من العربية",rv_w1:"قيّم الفرع الأول",rv_w2:"قيّم الفرع الثاني",
tonight:"الليلة",ev_live:"أمسية الليلة تبدأ مع العشاء"
};
const E={
h_k:"Restaurants & Gardens · Erbil",h_t:"Where five-star hospitality meets family warmth",
h_p:"Two branches in Erbil, 250+ dishes and live music every night. Pick a branch and a time of day and see the place as it really is.",
sw_b1:"Branch 1",sw_b1s:"40 Street",sw_b2:"Branch 2",sw_b2s:"Koya Road",live_n:"It's night in Erbil right now",live_d:"It's daytime in Erbil right now",
mq:["Live music every night","VIP halls","Birthdays","Oriental & international kitchen","Family gardens","Franchise & agencies"],
mf_k:"The So Delicious manifesto",mf_t:"We believe good food starts with respect. Respect for the ingredient, for time, and for the guest who chose to spend their best moments with family at our table. That is why every detail is built with care, from the plate to the light to the smile.",
pl:[["Hospitality","Every guest is welcomed like the first."],["Quality","Fixed standards, checked every day."],["Family","A safe, joyful atmosphere for all."],["Innovation","A digital experience and fresh ideas."]],
rm_k:"Roadmap",rm_t:"From Erbil to every governorate",
rm:[["2023","The start","First branch opens on 40 Street.",1],["2025","Growth","Second branch opens on Koya Road.",1],["2026","Quality certificate","Working on the tourism-establishment quality certificate.",0],["Next","Franchise","Agents and new branches across the governorates.",0]],
done:"Done",prog:"In progress",
g_sig:"Signature",g_main:"Dishes",g_sweet:"Desserts",g_drink:"Drinks",g_shisha:"Shisha",items:"items",open:"Explore",close:"Close",sig_t:"The So Delicious signature",sig_p:"Dishes created by our kitchen that carry our name.",
rv_k:"Guest voices",rv_t:"Five-star reviews from Google",rv_p:"Real words our guests wrote on Google Maps.",rv_tr:"Translated from Arabic",rv_w1:"Review Branch 1",rv_w2:"Review Branch 2",
tonight:"Tonight",ev_live:"Tonight's evening starts with dinner"
};
const K={
h_k:"گرووپی چێشتخانە و باخچەکان · هەولێر",h_t:"لەو شوێنەی میوانداریی لوکس و گەرمیی خێزان یەکدەگرن",
h_p:"دوو لق لە هەولێر، زیاتر لە ٢٥٠ جۆر خواردن و گۆرانیی زیندوو هەموو شەوێک. لق و کاتەکە هەڵبژێرە و شوێنەکە وەک خۆی ببینە.",
sw_b1:"لقی یەکەم",sw_b1s:"شەقامی ٤٠",sw_b2:"لقی دووەم",sw_b2s:"ڕێگای کۆیە",live_n:"ئێستا لە هەولێر شەوە",live_d:"ئێستا لە هەولێر ڕۆژە",
mq:["گۆرانیی زیندوو هەموو شەوێک","هۆڵەکانی VIP","ڕۆژی لەدایکبوون","چێشتی ڕۆژهەڵاتی و جیهانی","باخچەی خێزانی","فرانچایز و بریکاری"],
mf_k:"بەیاننامەی سۆ دلیشز",mf_t:"باوەڕمان وایە خواردنی باش لە ڕێزەوە دەست پێدەکات. ڕێز بۆ پێکهاتەکان، بۆ کات، و بۆ ئەو میوانەی هەڵیبژاردووین تا جوانترین ساتەکانی لەگەڵ خێزانەکەی لای ئێمە بەسەر ببات. بۆیە هەموو وردەکارییەک بە وریاییەوە دروست دەکەین، لە قاپەوە بۆ ڕووناکی بۆ زەردەخەنە.",
pl:[["میوانداری","هەر میوانێک وەک یەکەم پێشوازی لێدەکرێت."],["کوالیتی","پێوەری جێگیر و پشکنینی ڕۆژانە."],["خێزان","کەشێکی ئارام و دڵخۆشکەر بۆ هەمووان."],["داهێنان","ئەزموونی دیجیتاڵی و بیرۆکەی نوێ."]],
rm_k:"نەخشەی ڕێگا",rm_t:"لە هەولێرەوە بۆ هەموو پارێزگاکان",
rm:[["2023","دەستپێک","کردنەوەی لقی یەکەم لە شەقامی ٤٠.",1],["2025","فراوانبوون","کردنەوەی لقی دووەم لە ڕێگای کۆیە.",1],["2026","بڕوانامەی کوالیتی","کار بۆ بڕوانامەی کوالیتی دامەزراوە گەشتیارییەکان.",0],["داهاتوو","فرانچایز","بریکار و لقی نوێ لە پارێزگاکان.",0]],
done:"تەواوبوو",prog:"لە جێبەجێکردندایە",
g_sig:"خواردنە تایبەتەکان",g_main:"خواردنەکان",g_sweet:"شیرینی",g_drink:"خواردنەوەکان",g_shisha:"نێرگەلە",items:"جۆر",open:"سەیرکردن",close:"داخستن",sig_t:"مۆری سۆ دلیشز",sig_p:"خواردنگەلێک کە چێشتخانەکەمان دایهێناون و ناوی ئێمە هەڵدەگرن.",
rv_k:"دەنگی میوانەکانمان",rv_t:"هەڵسەنگاندنی پێنج ئەستێرە لە Google",rv_p:"قسەی ڕاستەقینەی میوانەکانمان لەسەر نەخشەی Google.",rv_tr:"وەرگێڕدراو لە عەرەبییەوە",rv_w1:"هەڵسەنگاندنی لقی یەکەم",rv_w2:"هەڵسەنگاندنی لقی دووەم",
tonight:"ئەمشەو",ev_live:"ئێوارەی ئەمشەو لەگەڵ ژەمی ئێوارە دەست پێدەکات"
};
/* reviews: [name, branch(1|2), arabic original, english, kurdish] — 5-star only, quoted from Google Maps (… marks shortened text) */
const R=[
["Dana Bayazed Kamal",1,"تجربة ممتازة لقضاء أمسية رائعة. الأطباق كانت لذيذة للغاية والخدمة ودودة ومحترفة… أنصح به لمن يبحث عن أكل طيب وأمسية ممتعة في أربيل.","An excellent experience for a wonderful evening. The dishes were extremely delicious and the service friendly and professional… I recommend it to anyone looking for good food and a pleasant evening in Erbil.","ئەزموونێکی نایاب بۆ ئێوارەیەکی خۆش. خواردنەکان زۆر بەتام بوون و خزمەتگوزاری میهرەبان و پرۆفیشناڵ بوو… پێشنیاری دەکەم بۆ هەر کەسێک بەدوای خواردنی خۆش و ئێوارەیەکی چێژبەخشدا بگەڕێت لە هەولێر."],
["Saba adel Taher",2,"أقيّم هالمطعم من أرقى الأماكن الي زرتهم من حيث الترتيب وجودة الطعام واحترافية الكادر… ضيافة ممتازة وتعامل راقي، أكيد أنصح بالمكان وسيكون مكاني المفضل دوماً.","I rate this restaurant among the finest places I have visited for its order, food quality and professional staff… Excellent hospitality and refined treatment. I definitely recommend it, and it will always be my favourite place.","ئەم چێشتخانەیە بە یەکێک لە باشترین شوێنەکان دادەنێم کە سەردانم کردوون، لە ڕووی ڕێکوپێکی و کوالیتی خواردن و پرۆفیشناڵیی ستافەوە… میوانداریی نایاب و مامەڵەی بەرز. بێگومان پێشنیاری دەکەم و هەمیشە شوێنی دڵخوازم دەبێت."],
["mohammed adnan",1,"الأكل لذيذ، الاستقبال والعاملين أكثر من رائعين، حلويات وشاي وفواكه ضيافة. تجربة لازم تتكرر وجداً أنصح به.","Delicious food, and the welcome and staff are more than wonderful, with complimentary sweets, tea and fruit. An experience worth repeating; highly recommended.","خواردنەکە بەتامە، پێشوازی و کارمەندان لە نایاب زیاترن، شیرینی و چا و میوەی میوانداری. ئەزموونێکە دەبێت دووبارە بکرێتەوە و زۆر پێشنیاری دەکەم."],
["Noor _ 21",1,"جربنا الفطور الصباحي وجانت كل الأصناف طيبة.","We tried the breakfast and every item was delicious.","نانی بەیانیمان تاقیکردەوە و هەموو جۆرەکان بەتام بوون."],
["احمد الحسناوي",2,"مطعم ساحر… الأكل رائع ولذيذ جداً.","A magical restaurant… the food is wonderful and very delicious.","چێشتخانەیەکی سەرسوڕهێنەر… خواردنەکە نایاب و زۆر بەتامە."]
];
Object.assign(T.ar,A,{reviews:R.map(r=>[r[0],r[1],r[2],0])});
Object.assign(T.en,E,{reviews:R.map(r=>[r[0],r[1],r[3],1])});
Object.assign(T.ku,K,{reviews:R.map(r=>[r[0],r[1],r[4],1])});
})();
