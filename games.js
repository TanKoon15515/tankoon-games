/* รูปแบบแต่ละบรรทัด: ชื่อ|ประเภท|ปี|ผู้พัฒนา|แพลตฟอร์ม|คำอธิบาย|เว็บทางการ(ไม่ใส่ก็ได้)
   แพลตฟอร์ม: s=Steam  e=Epic Games  m=มือถือ (Google Play)  ว่าง=ใช้ตัวติดตั้งจากเว็บทางการ */
const GENRES={A:"แอ็กชัน/ผจญภัย",R:"RPG",F:"เกมยิง",S:"เอาชีวิตรอด/แซนด์บ็อกซ์",M:"ออนไลน์/MOBA",C:"แข่งรถ/กีฬา",T:"กลยุทธ์/จำลอง",H:"สยองขวัญ",B:"ต่อสู้",I:"อินดี้/พัซเซิล"};
const HUE={A:20,R:275,F:350,S:130,M:195,C:45,T:165,H:300,B:0,I:225};
const RAW=`
Minecraft|S|2011|Mojang Studios|m|สร้างโลกจากบล็อก ขุดเหมือง สร้างบ้าน และเอาชีวิตรอดจากมอนสเตอร์|https://www.minecraft.net
Terraria|S|2011|Re-Logic|sm|ผจญภัยขุดเจาะแบบ 2D สร้างฐาน สู้บอส ในโลกที่สุ่มสร้างใหม่ทุกครั้ง|
Don't Starve Together|S|2016|Klei Entertainment|s|เอาชีวิตรอดในโลกการ์ตูนสุดลึกลับ เล่นร่วมกับเพื่อนได้|
Rust|S|2018|Facepunch Studios|s|เอาชีวิตรอดบนเซิร์ฟเวอร์ออนไลน์ เก็บของ สร้างฐาน และสู้กับผู้เล่นอื่น|
ARK: Survival Evolved|S|2017|Studio Wildcard|se|เอาชีวิตรอดบนเกาะไดโนเสาร์ ล่า เลี้ยง และขี่ไดโนเสาร์|
Valheim|S|2021|Iron Gate Studio|s|ผจญภัยในโลกไวกิ้ง สร้างฐาน ล่าบอส และสำรวจร่วมกับเพื่อน|
Subnautica|S|2018|Unknown Worlds|se|สำรวจมหาสมุทรของดาวต่างดาว และสร้างฐานใต้น้ำเพื่อเอาชีวิตรอด|
The Forest|S|2018|Endnight Games|s|เครื่องบินตกลงกลางป่าลึกที่มีสิ่งมีชีวิตน่ากลัว ต้องสร้างที่พักและเอาตัวรอด|
Palworld|S|2024|Pocketpair|s|จับ เลี้ยง และใช้งานสัตว์ประหลาด "พาล" เพื่อสร้างฐานและเอาชีวิตรอด|
Roblox|S|2006|Roblox Corporation|m|แพลตฟอร์มรวมเกมที่ผู้เล่นสร้างกันเอง มีเกมให้เลือกเล่นนับล้านเกม|https://www.roblox.com
Satisfactory|S|2024|Coffee Stain Studios|se|สร้างโรงงานอัตโนมัติขนาดใหญ่บนดาวต่างดาว ในมุมมองบุคคลที่หนึ่ง|
Raft|S|2022|Redbeet Interactive|s|ลอยคออยู่กลางทะเล เก็บขยะมาต่อแพ และเอาชีวิตรอดจากฉลาม|
Project Zomboid|S|2013|The Indie Stone|s|เอาชีวิตรอดจากซอมบี้ในโลกที่สมจริงและโหดสุดๆ|
No Man's Sky|S|2016|Hello Games|s|สำรวจจักรวาลที่มีดาวนับพันล้านดวง บินยาน ค้าขาย และสร้างฐาน|
Counter-Strike 2|F|2023|Valve|s|เกมยิงทีมสุดคลาสสิก วางระเบิดและกู้ระเบิดแบบ 5 ต่อ 5|
Valorant|F|2020|Riot Games||เกมยิงยุทธวิธี 5 ต่อ 5 ที่ตัวละครแต่ละตัวมีสกิลพิเศษ|https://playvalorant.com
Apex Legends|F|2019|Respawn Entertainment|se|Battle Royale ที่ตัวละครมีสกิล เคลื่อนที่เร็ว เล่นเป็นทีมสามคน|
PUBG: Battlegrounds|F|2017|Krafton|s|Battle Royale ตัวจริง กระโดดร่ม เก็บอาวุธ และเป็นคนสุดท้ายที่รอด|
Call of Duty: Warzone|F|2020|Activision|s|Battle Royale ฟรีจากซีรีส์ Call of Duty แผนที่ใหญ่และเกมเพลย์เร็ว|https://www.callofduty.com
Overwatch 2|F|2022|Blizzard Entertainment|s|เกมยิงทีม 5 ต่อ 5 ที่มีฮีโร่หลากหลายบทบาท เล่นฟรี|https://overwatch.blizzard.com
Rainbow Six Siege|F|2015|Ubisoft|s|เกมยิงยุทธวิธี ทีมรุกต้องบุกพังกำแพง ทีมรับต้องเสริมจุดป้องกัน|
Team Fortress 2|F|2007|Valve|s|เกมยิงทีมสุดฮา ตัวละครการ์ตูน 9 คลาส เล่นฟรี|
Left 4 Dead 2|F|2009|Valve|s|ร่วมมือกัน 4 คนสู้ฝูงซอมบี้ เกมคลาสสิกที่เล่นสนุกกับเพื่อน|
DOOM Eternal|F|2020|id Software|s|ยิงปีศาจสุดมันส์ เกมเพลย์เร็ว ดุเดือด และเร้าใจ|
Fortnite|F|2017|Epic Games|e|Battle Royale ที่สร้างสิ่งก่อสร้างได้ระหว่างสู้ และมีโหมดสร้างแมพเอง|https://www.fortnite.com
Garena Free Fire|F|2017|Garena|m|Battle Royale บนมือถือ แมตช์สั้นๆ ประมาณ 10 นาที|https://ff.garena.com
PUBG MOBILE|F|2018|Tencent Games / Krafton|m|Battle Royale บนมือถือ แผนที่กว้างและภาพสวย|
Call of Duty: Mobile|F|2019|TiMi Studio Group|m|ยิงมันส์บนมือถือ รวมแผนที่คลาสสิกจากซีรีส์ Call of Duty|
Destiny 2|F|2017|Bungie|s|ยิงผจญภัยไซไฟแนว MMO ร่วมมือกันสู้กับศัตรูและบอสใหญ่|
Helldivers 2|F|2024|Arrowhead Game Studios|s|ร่วมมือกัน 4 คนปกป้องกาแล็กซีจากฝูงมอนสเตอร์ ระวังยิงโดนเพื่อน|
League of Legends|M|2009|Riot Games||MOBA ชื่อดัง 5 ต่อ 5 ทำลายฐานของฝ่ายตรงข้าม|https://www.leagueoflegends.com
Dota 2|M|2013|Valve|s|MOBA ที่ลึกซึ้งและซับซ้อน เล่นฟรี มีฮีโร่กว่า 100 ตัว|
Mobile Legends: Bang Bang|M|2016|Moonton|m|MOBA บนมือถือ 5 ต่อ 5 แมตช์สั้นและเล่นง่าย|
Garena RoV|M|2016|Tencent Games / Garena|m|MOBA บนมือถือยอดนิยมในไทย ชื่อเดิมคือ Arena of Valor|
League of Legends: Wild Rift|M|2020|Riot Games|m|LoL เวอร์ชันมือถือ แผนที่เล็กลงและแมตช์เร็วขึ้น|
Pokémon UNITE|M|2021|TiMi Studio Group|m|MOBA ธีมโปเกมอน ทีม 5 ต่อ 5 แย่งกันทำคะแนน|
Brawl Stars|M|2018|Supercell|m|ต่อสู้แบบทีมสั้นๆ ตัวละครการ์ตูนหลากหลาย มีหลายโหมดให้เล่น|
Clash Royale|M|2016|Supercell|m|ลงการ์ดต่อสู้แบบเรียลไทม์ ทำลายหอคอยของคู่ต่อสู้|
Clash of Clans|M|2012|Supercell|m|สร้างหมู่บ้าน ฝึกกองทัพ และบุกยึดทรัพยากรจากผู้เล่นอื่น|
Among Us|M|2018|InnerSloth|sm|จับคนทรยศบนยานอวกาศ เล่นกับเพื่อน 4-15 คน|
Fall Guys|M|2020|Mediatonic|se|วิ่งฝ่าด่านสุดป่วนร่วมกับผู้เล่น 60 คน เพื่อเป็นผู้ชนะคนเดียว|
Warframe|M|2013|Digital Extremes|se|ยิงต่อสู้แบบร่วมมือ เล่นเป็นนินจาอวกาศ ฟรีและมีเนื้อหาเยอะ|
Genshin Impact|R|2020|HoYoverse|em|RPG โลกเปิดสไตล์อนิเมะ สำรวจ ต่อสู้ และสะสมตัวละคร|https://genshin.hoyoverse.com
Honkai: Star Rail|R|2023|HoYoverse|em|RPG แบบผลัดกันเล่นในจักรวาลไซไฟ เนื้อเรื่องเข้มข้น|https://hsr.hoyoverse.com
The Witcher 3: Wild Hunt|R|2015|CD PROJEKT RED|s|เป็นนักล่าปีศาจ เกอรอลต์ ในโลกเปิดที่เนื้อเรื่องยอดเยี่ยม|
Cyberpunk 2077|R|2020|CD PROJEKT RED|se|RPG โลกเปิดในเมืองอนาคตที่เต็มไปด้วยเทคโนโลยีและอาชญากรรม|
Elden Ring|R|2022|FromSoftware|s|RPG โลกเปิดสุดท้าทายจากผู้สร้าง Dark Souls|
Baldur's Gate 3|R|2023|Larian Studios|s|RPG แบบผลัดกันเดินในสไตล์ D&D เลือกได้อิสระและเนื้อเรื่องแตกกิ่งเยอะ|
The Elder Scrolls V: Skyrim|R|2011|Bethesda Game Studios|s|ผจญภัยในแดนมังกร อิสระสูงสุดและมีม็อดให้เล่นเยอะมาก|
Fallout 4|R|2015|Bethesda Game Studios|s|ผจญภัยในโลกหลังสงครามนิวเคลียร์ สร้างที่พักและเก็บของได้|
Diablo IV|R|2023|Blizzard Entertainment|s|ฮัคแอนด์สแลชโทนมืดหม่น ฟาร์มของและสู้ปีศาจ|https://diablo4.blizzard.com
World of Warcraft|R|2004|Blizzard Entertainment||MMORPG ระดับตำนาน โลกกว้างใหญ่และมีผู้เล่นมากมาย|https://worldofwarcraft.blizzard.com
Final Fantasy XIV|R|2013|Square Enix|s|MMORPG ที่เนื้อเรื่องยอดเยี่ยม มีช่วงทดลองเล่นฟรีให้เล่นได้เยอะ|
Persona 5 Royal|R|2022|Atlus|s|RPG แนววัยรุ่น แบ่งเวลาระหว่างเรียนกับการต่อสู้ในฐานะโจรปล้นหัวใจ|
Monster Hunter: World|R|2018|Capcom|s|ออกล่ามอนสเตอร์ยักษ์ ทำอาวุธและเกราะจากชิ้นส่วนที่ได้|
Monster Hunter Wilds|R|2025|Capcom|s|ภาคล่าสุดของซีรีส์ ล่ามอนสเตอร์ในโลกเปิดที่สภาพอากาศเปลี่ยนไปเรื่อยๆ|
Path of Exile|R|2013|Grinding Gear Games|s|ฮัคแอนด์สแลชที่ลึกซึ้ง เล่นฟรี และสร้างตัวละครได้หลากหลาย|
Lost Ark|R|2022|Smilegate RPG|s|ARPG มุมมองด้านบน แอ็กชันมันส์และมีกิจกรรมให้ทำมาก|
Wuthering Waves|R|2024|Kuro Games|em|RPG แอ็กชันโลกเปิดสไตล์อนิเมะ การต่อสู้ลื่นไหล|https://wutheringwaves.kurogames.com
Zenless Zone Zero|R|2024|HoYoverse|em|ARPG ในเมืองโลกหลังหายนะ ต่อสู้เร็วและสไตล์สุดเท่|https://zenless.hoyoverse.com
Grand Theft Auto V|A|2013|Rockstar Games|se|โลกเปิดสุดยิ่งใหญ่ในลอสซานโตส เนื้อเรื่องสามตัวละคร|
Red Dead Redemption 2|A|2018|Rockstar Games|se|คาวบอยโลกเปิดที่ละเอียดสุดๆ กับเนื้อเรื่องของอาร์เธอร์ มอร์แกน|
Hogwarts Legacy|A|2023|Avalanche Software|se|เรียนเวทมนตร์ที่ฮอกวอตส์ในศตวรรษที่ 19 แบบโลกเปิด|
Marvel's Spider-Man Remastered|A|2018|Insomniac Games|se|แกว่งใยไปทั่วนิวยอร์กในฐานะสไปเดอร์แมน|
God of War|A|2018|Santa Monica Studio|se|เครโทสพาลูกชายเดินทางผ่านแดนเทพนอร์ส ต่อสู้หนักหน่วง|
Sekiro: Shadows Die Twice|A|2019|FromSoftware|s|นินจาซามูไรต่อสู้ด้วยดาบสุดท้าทาย|
Hades|A|2020|Supergiant Games|se|หนีออกจากยมโลกในเกมโรกไลก์ ต่อสู้มันส์และเนื้อเรื่องเยี่ยม|
Hollow Knight|A|2017|Team Cherry|s|เมโทรดวาเนียมือวาด สำรวจอาณาจักรใต้ดินและสู้บอสสุดโหด|
Black Myth: Wukong|A|2024|Game Science|se|แอ็กชัน RPG จากตำนานไซอิ๋ว เล่นเป็นราชาวานร|
Assassin's Creed Odyssey|A|2018|Ubisoft|s|ผจญภัยในกรีกโบราณ เลือกเส้นทางได้และสำรวจเกาะต่างๆ|
EA SPORTS FC 25|C|2024|EA Sports|se|เกมฟุตบอลที่มีทีมและนักเตะจริงจากลีกทั่วโลก|
Forza Horizon 5|C|2021|Playground Games|s|แข่งรถโลกเปิดในเม็กซิโก มีรถหลายร้อยคันและภาพสวยงาม|
Rocket League|C|2015|Psyonix|e|เตะฟุตบอลด้วยรถยนต์ เกมเรียบง่ายแต่เล่นแล้วติด|
eFootball|C|2021|Konami|sm|เกมฟุตบอลสมจริงที่เล่นฟรีและมีโหมดออนไลน์|
Asphalt 9: Legends|C|2018|Gameloft|m|แข่งรถบนมือถือสุดมันส์ รถหรูและฉากแอ็กชัน|
F1 24|C|2024|Codemasters|s|แข่งรถฟอร์มูล่าวัน ทีมและนักแข่งตามฤดูกาลจริง|
Sid Meier's Civilization VI|T|2016|Firaxis Games|se|สร้างอารยธรรมจากยุคโบราณสู่อนาคต|
Age of Empires II: Definitive Edition|T|2019|Forgotten Empires|s|วางแผนสร้างเมืองและกองทัพยุคกลางสุดคลาสสิก|
StarCraft II|T|2010|Blizzard Entertainment||กลยุทธ์เรียลไทม์ในอวกาศ เล่นฟรีได้|https://starcraft2.blizzard.com
Cities: Skylines|T|2015|Colossal Order|s|วางผังและบริหารเมืองให้เจริญก้าวหน้า|
The Sims 4|T|2014|Maxis|se|สร้างตัวละครและใช้ชีวิตจำลอง ปรับแต่งบ้านได้เต็มที่|
Resident Evil 4|H|2023|Capcom|s|รีเมกเกมสยองขวัญแอ็กชัน เลออนต้องช่วยลูกสาวประธานาธิบดี|
Dead by Daylight|H|2016|Behaviour Interactive|sem|ฆาตกรไล่ล่าผู้รอดชีวิต 4 คน เกมสยองขวัญแบบไม่สมมาตร|
Phasmophobia|H|2020|Kinetic Games|s|ล่าผีกับเพื่อน ใช้ไมค์พูดและอุปกรณ์สืบหาผี|
Five Nights at Freddy's|H|2014|Scott Cawthon|sm|เฝ้ายามกลางคืนในร้านพิซซ่าที่หุ่นยนต์จะมาไล่ฆ่า|
Resident Evil Village|H|2021|Capcom|s|เอธาน วินเทอร์ส ผจญภัยในหมู่บ้านลึกลับที่มีสัตว์ประหลาด|
Lethal Company|H|2023|Zeekerz|s|ทีมเก็บของในดาวร้างที่มีสัตว์ประหลาด ต้องหนีให้ทันเวลา|
Street Fighter 6|B|2023|Capcom|s|เกมต่อสู้ระดับตำนาน เรียนรู้ง่ายและมีโหมดโลกเปิดด้วย|
Tekken 8|B|2024|Bandai Namco|s|เกมต่อสู้ 3D สุดดุเดือด เอฟเฟกต์ตระการตา|
Mortal Kombat 1|B|2023|NetherRealm Studios|s|เกมต่อสู้เลือดสาด เริ่มต้นจักรวาลใหม่และมีฟินิชสุดโหด|
Stardew Valley|I|2016|ConcernedApe|sm|เกมทำฟาร์มสบายๆ ปลูกผัก เลี้ยงสัตว์ และผูกมิตรกับชาวบ้าน|
Celeste|I|2018|Maddy Makes Games|se|ไต่ภูเขาสุดท้าทายแบบแพลตฟอร์มเมอร์ พร้อมเนื้อเรื่องซึ้งๆ|
Undertale|I|2015|tobyfox|s|RPG ที่ไม่ต้องฆ่าใครก็จบเกมได้ เนื้อเรื่องและเพลงน่าจดจำ|
Portal 2|I|2011|Valve|s|ไขปริศนาด้วยปืนสร้างประตูมิติ ตลกและฉลาด|
Vampire Survivors|I|2022|poncle|sm|เอาชีวิตรอดจากฝูงศัตรูนับร้อย เกมมินิมอลที่เล่นแล้วเพลิน|
Slay the Spire|I|2019|Mega Crit|sm|สร้างเด็คไต่หอคอย เกมการ์ดแบบโรกไลก์|
Cuphead|I|2017|Studio MDHR|s|ยิงบอสสุดโหดในสไตล์การ์ตูนยุค 1930|
Plants vs. Zombies|I|2009|PopCap Games|sm|ปลูกพืชป้องกันบ้านจากฝูงซอมบี้ ทาวเวอร์ดีเฟนส์สุดคลาสสิก|
Geometry Dash|I|2013|RobTop Games|sm|เกมกระโดดตามจังหวะเพลง เล่นง่ายแต่ท้าทาย|
Balatro|I|2024|LocalThunk|sm|เกมโป๊กเกอร์โรกไลก์ ผสมโจ๊กเกอร์เพื่อสร้างคะแนนสุดบ้า|
`;
const GAMES=RAW.trim().split("\n").map((l,i)=>{const[n,g,y,d,p,t,u]=l.split("|");return{id:i+1,n,g,y,d,p:p||"",t,u:u||""}});

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const cover=g=>{const ini=g.n.replace(/[^A-Za-z0-9 ]/g,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase()||g.n[0];
return `<div class="cover" style="--c:${g.c||"#2f6bff"}"><i class="ic">${typeof ICONS!=="undefined"?ICONS[g.g]:""}</i><span>${esc(ini)}</span></div>`};

document.head.insertAdjacentHTML("beforeend",'<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600&family=Press+Start+2P&display=swap" rel="stylesheet">');
document.body.insertAdjacentHTML("afterbegin",`<header class="top"><div class="wrap"><a class="logo" href="index.html">TANKOON GAMES</a>
<nav><a href="index.html">หน้าแรก</a><a href="index.html#types">ประเภทเกม</a><a href="index.html#all">เกมทั้งหมด</a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap">ข้อมูลเกมจัดทำเพื่อแนะนำเท่านั้น ชื่อและเครื่องหมายการค้าเป็นของเจ้าของเกมนั้นๆ ราคาและเงื่อนไขอาจเปลี่ยนแปลง โปรดตรวจสอบที่ร้านค้าทางการ</div></footer>`);
