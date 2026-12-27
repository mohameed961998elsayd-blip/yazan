{let b=function(n){const t=o("lnc"),e=o("lng");if(e.className="",e.innerHTML="",t.innerHTML="",p==null){t.innerHTML='<p style="font-size:19px;margin:6px 0 4px">البطل عنده كام سنة؟</p>'+L.map((l,u)=>`<button class="nw" data-a="${u}" style="padding:20px 14px"><span style="font-size:40px;text-align:center">${l[0]}</span><span><b style="font-size:25px">${l[1]}</b>${l[2]}</span></button>`).join("")+`<p style="margin-top:16px;font-size:19px">معاك ${g} ⭐</p>`,t.querySelectorAll("[data-a]").forEach(l=>l.onclick=()=>{p=+l.dataset.a,f.set("age",p),b(),scrollTo(0,0)});return}if(!c){t.innerHTML=C(L[p][0]+" "+L[p][1])+`<div class="kd">${L[p][3].map(l=>`<button data-s="${l}"><u>${T[l][0]}</u>${T[l][1]}</button>`).join("")}</div>`,o("lnbk").textContent="غيّر السن",U(),t.querySelectorAll("[data-s]").forEach(l=>l.onclick=()=>{const u=l.dataset.s;if(u==="st"){YZ.setLv(p),location.hash="stories";return}c=u,b(!["play","su","qz"].includes(u)),scrollTo(0,0)});return}if(t.innerHTML=C(T[c][0]+" "+T[c][1])+(window.LG||!window.VK||c==="su"||c==="en"?"":`<div class="tabs" id="kvw">${[["m","👩 ماما"],["b","👨 بابا"]].map(l=>`<button data-v="${l[0]}" aria-pressed="${N()===l[0]}">${l[1]}</button>`).join("")}</div>`)+'<div id="lnx"></div>',U(),o("kvw")&&(o("kvw").onclick=l=>{const u=l.target.closest("[data-v]");if(!u)return;f.set("vw",u.dataset.v),o("kvw").querySelectorAll("button").forEach(B=>B.setAttribute("aria-pressed",B===u));const $=o("lnb");$&&$.click()}),c==="play")return q();if(c==="su")return v();if(c==="qz")return S();const a=P(),i=z[c]||0,[s,r]=a[i];o("lnx").innerHTML=`<button id="lnb" class="${F()?"wd":""}" aria-label="اسمع">${s}<small style="margin-top:6px">🔊 اضغط واسمع</small></button><div class="row sp" style="margin-top:10px"><button class="btn" id="lnp" ${i?"":'disabled style="opacity:.4"'}>اللي قبله</button><button class="btn" id="lnn">اللي بعده</button></div>`,e.className=F()?"w":"",e.innerHTML=a.map((l,u)=>`<button data-i="${u}" aria-pressed="${u===i}">${l[2]}</button>`).join(""),o("lnb").onclick=()=>y(r),o("lnp").onclick=()=>{z[c]=i-1,b(1)},o("lnn").onclick=()=>{z[c]=(i+1)%a.length,b(1)},n&&y(r)},v=function(n){const t=o("lnx"),e=YZ.Q;if(!e)return t.innerHTML="<p>لحظة، المصحف بيتحمّل…</p>";if(!n){const i=Object.values(k).filter(Boolean).length;t.innerHTML=`<p style="margin:6px 0">حفظت ${i} من ${K.length}</p><div class="kd">${K.map(s=>`<button data-n="${s[0]}"><u>${k[s[0]]?"⭐":s[1]}</u>${e[s[0]-1].n}<small>${e[s[0]-1].v.length} آيات</small></button>`).join("")}</div>`,t.querySelectorAll("[data-n]").forEach(s=>s.onclick=()=>{v(+s.dataset.n),scrollTo(0,0)});return}const a=e[n-1];t.innerHTML=`<div class="card" style="margin-top:10px;text-align:center"><h3 style="font-size:26px">سورة ${a.n}</h3>${n!==1?`<p class="q">${e[0].v[0]}</p>`:""}<p class="q" style="font-size:30px">${a.v.map((i,s)=>`${i} <span style="color:var(--pom)">﴿${Z(s+1)}﴾</span>`).join(" ")}</p></div><button class="btn" id="suh" style="width:100%;margin-top:12px;font-size:20px;min-height:58px">🔊 اسمع الشيخ وردّد وراه</button><button class="btn alt" id="suk" style="width:100%;margin-top:8px;font-size:20px;min-height:58px">${k[n]?"⭐ حافظها، ما شاء الله":"أنا حفظتها"}</button><button class="btn alt" id="sul" style="width:100%;margin-top:8px">كل السور</button>`,o("suh").onclick=()=>{const i=YZ.recs();let s,r;for(const l of i){const u=l.m.find($=>/معلم/.test($.n||"")&&(!$.l||$.l.includes(n)));u&&(!s||/الحصري|المنشاوي/.test(l.n))&&(s=l,r=u)}s||(s=i.find(l=>/الحصري/.test(l.n))||i[0],r=s.m[0]),YZ.play(s.n,r.s,n)},o("suk").onclick=()=>{k[n]=!k[n],k[n]&&(g+=5,f.set("ks",g),y([["ما شاء الله، أحسنت","ar"]])),f.set("hfz",k),v(n)},o("sul").onclick=()=>v()},q=function(n){if(!d||n){const a=M(p?3:2),i=a===0?H.map(r=>[r[0],"حرف ال"+r[1],[r[1],"ar"]]):a===1?j.slice(0,10).map((r,l)=>[l+1,"رقم "+r,[r,"ar"]]):Y.map(r=>[r[0],"حرف "+r[0]+" الإنجليزي",[r[0],"en"]]),s=R(i,p?4:2);d={P:i,o:s,a:s[M(s.length)],k:a}}const t=d.P[d.a],e=()=>y([[d.k===1?"أين رقم":"أين حرف","ar"],t[2]]);o("lnx").innerHTML=`<button id="lnb"><b>${d.k===2&&window.speechSynthesis?"فين الحرف اللي سمعته؟":"فين "+t[1]+"؟"}</b><small>🔊 اضغط واسمع تاني</small></button><p style="text-align:center;font-size:20px;margin-top:10px" aria-live="polite" id="lns">معاك ${g} ⭐</p>`,o("lng").className="p",o("lng").innerHTML=d.o.map(a=>`<button data-g="${a}">${d.P[a][0]}</button>`).join(""),o("lnb").onclick=e,e()},S=function(n){if(!w||n){const a=KQUIZ[M(KQUIZ.length)],i=a[1].map((s,r)=>[s,r]).sort(()=>Math.random()-.5);w={x:a,o:i}}const{x:t,o:e}=w;o("lnx").innerHTML=`<button id="lnb"><b>${x(t[0])}</b><small>🔊 اضغط واسمع</small></button><p style="text-align:center;font-size:19px;margin-top:10px" aria-live="polite" id="lns">معاك ${g} ⭐</p>`,o("lng").className="w",o("lng").innerHTML=e.map(([a,i])=>`<button data-q="${i}">${x(a)}</button>`).join(""),o("lnb").onclick=()=>y([[t[0],"ar"]]),y([[t[0],"ar"]])};var draw=b,surah=v,game=q,quiz=S;const{$:o,mem:f,ay:W,esc:x,open:J}=YZ,Z=n=>String(n).replace(/\d/g,t=>"٠١٢٣٤٥٦٧٨٩"[t]),h=n=>n.trim().split(`
`).map(t=>t.split("|")),H="أ|ألف|أسد|🦁,ب|باء|بطة|🦆,ت|تاء|تفاحة|🍎,ث|ثاء|ثعلب|🦊,ج|جيم|جمل|🐪,ح|حاء|حصان|🐴,خ|خاء|خروف|🐑,د|دال|دجاجة|🐔,ذ|ذال|ذرة|🌽,ر|راء|رسالة|✉️,ز|زاي|زرافة|🦒,س|سين|سمكة|🐟,ش|شين|شمس|☀️,ص|صاد|صاروخ|🚀,ض|ضاد|ضفدع|🐸,ط|طاء|طائرة|✈️,ظ|ظاء|ظبي|🦌,ع|عين|عنب|🍇,غ|غين|غيمة|☁️,ف|فاء|فيل|🐘,ق|قاف|قمر|🌙,ك|كاف|كتاب|📖,ل|لام|ليمون|🍋,م|ميم|مسجد|🕌,ن|نون|نحلة|🐝,ه|هاء|هدية|🎁,و|واو|وردة|🌹,ي|ياء|يد|✋".split(",").map(n=>n.split("|")),Y="A|Apple|🍎|تفاحة,B|Ball|⚽|كرة,C|Cat|🐱|قطة,D|Duck|🦆|بطة,E|Elephant|🐘|فيل,F|Fish|🐟|سمكة,G|Grapes|🍇|عنب,H|Horse|🐴|حصان,I|Ice cream|🍦|آيس كريم,J|Juice|🥤|عصير,K|Key|🔑|مفتاح,L|Lion|🦁|أسد,M|Moon|🌙|قمر,N|Nose|👃|أنف,O|Orange|🍊|برتقالة,P|Pen|🖊️|قلم,Q|Quran|📖|قرآن,R|Rocket|🚀|صاروخ,S|Sun|☀️|شمس,T|Tree|🌳|شجرة,U|Umbrella|☂️|شمسية,V|Van|🚐|عربية فان,W|Water|💧|ماء,X|Box|📦|صندوق,Y|Yellow|💛|أصفر,Z|Zebra|🦓|حمار وحشي".split(",").map(n=>n.split("|")),j="واحد|اثنان|ثلاثة|أربعة|خمسة|ستة|سبعة|ثمانية|تسعة|عشرة|أحد عشر|اثنا عشر|ثلاثة عشر|أربعة عشر|خمسة عشر|ستة عشر|سبعة عشر|ثمانية عشر|تسعة عشر|عشرون".split("|"),E="One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen|Seventeen|Eighteen|Nineteen|Twenty".split("|"),A={1:"ربنا واحد",2:"عندنا عيدين: الفطر والأضحى",5:"بنصلي 5 صلوات كل يوم",7:"بنطوف حوالين الكعبة 7 مرات",12:"السنة فيها 12 شهر"},I={me:h(`☝️|من ربك؟|الله ربي|خلقني وخلق كل شيء
💚|من نبيك؟|محمد ﷺ نبيي|علّمنا كل خير
📖|ما كتابك؟|القرآن كتابي|كلام الله
🕌|ما دينك؟|الإسلام ديني|دين السلام
🕋|فين قبلتك؟|الكعبة قبلتي|في مكة المكرمة
🤲|بتقول إيه لربنا؟|الحمد لله|على كل حاجة حلوة`),d1:h(`🍽️|قبل الأكل|بسم الله|
😋|بعد الأكل|الحمد لله|
🤧|لما أعطس|الحمد لله|
👋|لما أقابل حد|السلام عليكم|
🎁|لما حد يساعدني|جزاك الله خيرًا|
🌙|قبل النوم|باسمك اللهم أموت وأحيا|`),d2:h(`🍽️|قبل الأكل|بسم الله|ولو نسيت: بسم الله أوله وآخره
😋|بعد الأكل|الحمد لله|
🌙|قبل النوم|باسمك اللهم أموت وأحيا|
🌅|لما أصحى|الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور|
🚪|وأنا خارج من البيت|بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله|
🕌|وأنا داخل المسجد|اللهم افتح لي أبواب رحمتك|أدخل برجلي اليمين
🚿|قبل دخول الحمّام|اللهم إني أعوذ بك من الخبث والخبائث|أدخل برجلي الشمال
🌧️|لما المطر ينزل|اللهم صيّبًا نافعًا|
👨‍👩‍👦|لأبي وأمي|رب ارحمهما كما ربياني صغيرًا|
📚|قبل المذاكرة|رب زدني علمًا|`),isl:h(`☝️|1. الشهادتان|أشهد أن لا إله إلا الله، وأشهد أن محمدًا رسول الله|
🕌|2. الصلاة|أصلي 5 مرات كل يوم|
💰|3. الزكاة|نساعد الفقير من مالنا|
🌙|4. صوم رمضان|نصوم من الفجر إلى المغرب|لما أكبر أصوم الشهر كله
🕋|5. الحج|نزور بيت الله لمن استطاع|مرة في العمر`),iman:h(`☝️|1. الإيمان بالله|الله واحد، لا شريك له|
✨|2. الملائكة|خلقهم الله من نور، ويطيعونه دائمًا|
📖|3. الكتب|أنزل الله كتبًا، آخرها القرآن|والتوراة والإنجيل والزبور
🌟|4. الرسل|أرسل الله رسلًا، آخرهم محمد ﷺ|
🌅|5. اليوم الآخر|يحاسبنا الله، ويكافئ من عمل خيرًا|
🤍|6. القدر|كل شيء بعلم الله وتقديره|نرضى ونقول: الحمد لله`),wudu:h(`🤍|1|أنوي بقلبي، وأقول: بسم الله|
🤲|2|أغسل كفيّ 3 مرات|
👄|3|أتمضمض 3 مرات|الماء يلف في فمي وأخرجه
👃|4|أستنشق الماء 3 مرات|بالراحة، وأخرجه
🙂|5|أغسل وجهي 3 مرات|
💪|6|أغسل يديّ إلى المرفقين 3 مرات|اليمين الأول
💆|7|أمسح رأسي وأذنيّ مرة واحدة|
🦶|8|أغسل قدميّ إلى الكعبين 3 مرات|اليمين الأول
☝️|بعد الوضوء|أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله|`),sal:h(`🕋|1|أقف ناحية القبلة، وأنوي بقلبي|
🙌|2|أرفع يديّ وأقول: الله أكبر|
📖|3|أقرأ سورة الفاتحة، وبعدها سورة قصيرة|
🙇|4|أركع وأقول: سبحان ربي العظيم، 3 مرات|
🧍|5|أقوم وأقول: سمع الله لمن حمده، ربنا ولك الحمد|
🕌|6|أسجد وأقول: سبحان ربي الأعلى، 3 مرات|أقرب ما أكون من ربنا وأنا ساجد
🪑|7|أجلس وأقول: رب اغفر لي|ثم أسجد مرة ثانية
🔁|8|أقوم للركعة الثانية، وأعمل نفس الشيء|
☝️|9|أجلس بعد الركعتين وأقرأ التشهد|وفي آخر الصلاة أصلي على النبي ﷺ
👋|10|ألتفت يمينًا ثم شمالًا: السلام عليكم ورحمة الله|`),rak:h(`🌅|الفجر|ركعتان|
☀️|الظهر|4 ركعات|
🌤️|العصر|4 ركعات|
🌇|المغرب|3 ركعات|
🌙|العشاء|4 ركعات|`),adab:h(`🗣️|الصدق|أقول الصدق دائمًا، حتى لو غلطت|
👨‍👩‍👧|بر الوالدين|أسمع كلام أبي وأمي، وأبوس إيديهم|
🤝|السلام|أبدأ أنا بالسلام على الناس|
🍽️|الأكل|آكل بيدي اليمين ومن قدامي|وأقول بسم الله
🧹|النظافة|أحافظ على بيتي وشارعي نظيف|
🐈|الرحمة|أرحم الحيوان، وأسقيه، ولا أؤذيه|
🤲|الأمانة|أرجّع الحاجة لصاحبها|
👵|احترام الكبير|أحترم الكبير، وأعطف على الصغير|
🤐|الكلمة الطيبة|لا أشتم ولا أسخر من أحد|
🎁|المشاركة|أشارك ألعابي مع إخوتي وأصحابي|`),nabi:h(`🌙|وُلد في مكة|وُلد نبينا محمد ﷺ في مكة عام الفيل|أبوه عبد الله، وأمه آمنة
🤍|كان يتيمًا|رباه جده عبد المطلب، ثم عمه أبو طالب|
🐑|رعى الغنم|وعمل بالتجارة، وكان الصادق الأمين|
⛰️|غار حراء|جاءه جبريل بأول آية: اقرأ|وعمره أربعون سنة
💪|الصبر|آذاه الناس، فصبر ودعا لهم|
✨|الإسراء والمعراج|سافر في ليلة إلى المسجد الأقصى، ثم صعد إلى السماء|وفُرضت الصلاة
🐪|الهجرة|هاجر إلى المدينة مع أبي بكر|
🕌|المسجد النبوي|بنى المسجد مع أصحابه بيديه|
👶|حبه للأطفال|كان يسلّم عليهم ويلاعبهم|
🕋|فتح مكة|رجع إلى مكة منتصرًا، وعفا عن الناس|`),asma:h(`💚|الرحمن الرحيم|الله يرحمنا ويحبنا|
🌍|الخالق|خلق كل شيء في الدنيا|
🍞|الرزّاق|يرزقنا الأكل والشرب وكل خير|
👂|السميع|يسمع دعائي حتى لو همست|
👁️|البصير|يرى كل شيء|
🤍|الغفور|يسامحنا لما نقول: أستغفر الله|
🛡️|الحفيظ|يحفظنا ونحن نائمون|
💛|الودود|يحب عباده الصالحين|
🎁|الكريم|يعطينا كثيرًا كثيرًا|
☮️|السلام|منه السلام والأمان|`),hij:"محرم|صفر|ربيع الأول|ربيع الآخر|جمادى الأولى|جمادى الآخرة|رجب|شعبان|رمضان|شوال|ذو القعدة|ذو الحجة".split("|").map((n,t)=>["🌙","الشهر "+(t+1),n,{0:"فيه عاشوراء، يوم 10",2:"وُلد فيه النبي ﷺ على المشهور",8:"شهر الصيام والقرآن",9:"أوله عيد الفطر",11:"فيه الحج وعيد الأضحى"}[t]||""])},K=[[112,"😊"],[108,"😊"],[103,"😊"],[110,"😊"],[113,"😊"],[114,"😊"],[1,"🌟"],[111,"💪"],[106,"💪"],[105,"💪"],[109,"💪"],[107,"💪"],[97,"🏆"],[94,"🏆"],[95,"🏆"],[99,"🏆"],[93,"🏆"],[87,"🏆"]],T={me:["☝️","أنا مسلم"],ar:["🔤","الحروف"],nu:["🔢","الأرقام"],en:["🅰️","ABC"],d1:["🤲","أدعية صغيرة"],d2:["🤲","أدعيتي"],isl:["🕌","أركان الإسلام"],iman:["✨","أركان الإيمان"],wudu:["💧","أتعلم الوضوء"],sal:["🧎","أتعلم الصلاة"],rak:["🕐","كام ركعة؟"],su:["📖","أحفظ القرآن"],adab:["🌷","أخلاق المسلم"],nabi:["💚","حبيبي النبي ﷺ"],asma:["💛","أسماء الله"],hij:["🌙","الشهور الهجرية"],st:["⛵","قصص الأنبياء"],play:["🎯","العب"],qz:["🏆","تحدّي الأسئلة"]},L=[["🧸","من 2 لـ 4 سنين","صور وأصوات وكلام قليل",["me","ar","nu","d1","st","play"]],["🎒","من 5 لـ 7 سنين","نتعلم ونحفظ ونلعب",["ar","nu","en","isl","wudu","d2","su","adab","st","play"]],["📚","من 8 لـ 12 سنة","نفهم ونحفظ ونتحدّى",["sal","rak","wudu","iman","isl","su","d2","nabi","asma","hij","adab","en","st","qz"]]];let p=f.get("age",null),c=null,z={},d=null,g=f.get("ks",0),k=f.get("hfz",{}),w=null;const m=new Audio,O=n=>{if(window.LG||!window.VK)return null;const t=s=>String(s).replace(/[ﷺ ]/g,""),e=n.filter(s=>s[0]),a=t(e.map(s=>s[0]).join("|"));if(VK[a]!=null)return[VK[a]];const i=[];for(const[s,r]of e){if(r==="en")return null;let l=VK[t(s)];if(l==null&&(l=VK[t({"أين رقم":"أين الرقم؟","أين حرف":"أين الحرف؟","ما شاء الله، أحسنت":"أحسنت"}[s]||"-")]),l==null){const u=Object.keys(VK).find($=>$.split("|")[0]===t(s)||$.split(".")[0]===t(s));l=u==null?null:VK[u]}if(l==null)return null;i.push(l)}return i},N=()=>f.get("vw","")||(window.UIC||{}).vw||"m",y=n=>{const t=O(n);if(m.onended=m.onerror=null,m.pause(),t&&t.length){try{window.speechSynthesis&&speechSynthesis.cancel(),YZ.hush&&YZ.hush(),navigator.audioSession&&(navigator.audioSession.type="playback")}catch(i){}let e=0;const a=()=>{e>=t.length||(m.src=`audio/k${N()}${t[e++]}.mp3?c5`,m.onended=a,m.onerror=()=>{m.onerror=null,V(n)},m.play().catch(()=>{}))};a();return}V(n)},V=n=>{try{if(!window.speechSynthesis)return;speechSynthesis.cancel(),YZ.hush&&YZ.hush(),YZ.wake&&YZ.wake();const t=speechSynthesis.getVoices();n.filter(e=>e[0]).forEach(([e,a])=>{const i=new SpeechSynthesisUtterance(String(e).replace(/ﷺ/g,"صلى الله عليه وسلم"));i.lang=a==="en"?"en-US":"ar-EG";const s=a==="ar"?YZ.voice():t.find(r=>r.lang.toLowerCase().startsWith("en"));s&&(i.voice=s),i.rate=p?.82:.72,speechSynthesis.speak(i)})}catch(t){}},C=n=>`<button class="btn alt" id="lnbk">رجوع</button><h2 style="margin-top:12px">${n}</h2>`,U=()=>{o("lnbk").onclick=()=>{m.onended=null,m.pause();try{speechSynthesis.cancel()}catch(n){}c?c=null:p=null,d=w=null,b(),scrollTo(0,0)}},P=()=>c==="ar"?H.map(n=>[`<i>${n[0]}</i><u>${n[3]}</u><b>${n[2]}</b><small>حرف ال${n[1]}</small>`,[[n[1],"ar"],[n[2],"ar"]],n[0]]):c==="en"?Y.map(n=>[`<i dir="ltr">${n[0]}${n[0].toLowerCase()}</i><u>${n[2]}</u><b dir="ltr">${n[1]}</b><small>${n[3]}</small>`,[[n[0],"en"],[n[1],"en"],[n[3],"ar"]],n[0]]):c==="nu"?j.slice(0,p?20:10).map((n,t)=>{const e=t+1;return[`<i>${e} <span style="opacity:.75">${Z(e)}</span></i><u style="font-size:${e>10?24:34}px;max-width:320px">${"⭐".repeat(e)}</u><b>${n}</b>${p?`<small dir="ltr">${E[t]}</small>`:""}${A[e]?`<small>${A[e]}</small>`:""}`,[[n,"ar"],p?[E[t],"en"]:["","ar"]],e]}):I[c].map(n=>[`<u>${n[0]}</u><small style="font-size:19px">${n[1]}</small><b>${n[2]}</b>${n[3]?`<small>${n[3]}</small>`:""}`,[[/^\d+$/.test(n[1])?"":n[1].replace(/^\d+\. /,""),"ar"],[n[2],"ar"]],n[0]+" "+(/^\d+$/.test(n[1])?n[1]+". "+n[2]:n[1])]),F=()=>!["ar","en","nu"].includes(c),M=n=>Math.floor(Math.random()*n),R=(n,t=4)=>{const e=[];for(;e.length<t;){const a=M(n.length);e.includes(a)||e.push(a)}return e},G=(n,t,e)=>{n.classList.add("ok"),g++,f.set("ks",g),o("lns").textContent=t+` معاك ${g} ⭐`,y([["أحسنت","ar"]]);const a=c;setTimeout(()=>c===a&&e(1),e===S?3200:1600)},Q=n=>{n.classList.add("no"),o("lns").textContent="جرّب تاني يا بطل"};o("lng").onclick=n=>{const t=n.target.closest("button");if(!t)return;const e=t.dataset;if(e.i)z[c]=+e.i,b(1),o("lnx").scrollIntoView({behavior:"smooth",block:"center"});else if(e.g){if(!d||d.done)return;+e.g===d.a?(d.done=1,G(t,"شاطر!",q)):Q(t)}else if(e.q){if(!w||w.done)return;+e.q==0?(w.done=1,G(t,"صح! "+w.x[2],S)):Q(t)}};const D=YZ.view;YZ.view=n=>{D(n),n==="learn"&&b()},location.hash==="#learn"&&b()}
