// Persona picks for each stage. Picks come from published guides, dates come from matching their levels to each fight.
const GUIDES={S:'Samurai Gamers',G:'Game8',D:'Dot Esports',K:'Sportskeeda',R:'GameRiv'};
// date, aim for level, what the fight asks for, picks [persona, job, why, guides]
const STAGES=[
['5-9',10,'Fire hits hardest and Ice does nothing to the boss. Her helpers fall to Slash, Pierce, Ice, Elec or Wind.',[
 ['Lilim','Fire and Elec','Agi for the boss, Zio for the Skeptical Tiara. Weak only to Light.','SR'],
 ['Valkyrie','Slash','Power Slash hits the Despairing Tiara\'s weakness. Good for ordinary floors too.','G'],
 ['Jack Frost','Ice','Best early Ice for climbing and for the Skeptical Tiara. Swap out for the boss.','SGR']]],
['6-8',16,'Each target has one weakness at a time and it moves, so bring every element between these four.',[
 ['Oberon','Elec and healing','Zio plus Media for the party. Nulls Elec, resists Light and Dark.','SGR'],
 ['Jack-o\'-Lantern','Fire','Agi and Maragi, and he nulls Fire.','SGR'],
 ['Fortuna','Ice and Wind','Bufu and Garu cover the other two elements.','DR'],
 ['Berith','Slash and Pierce','Power Slash and Single Shot for the partner that nulls magic.','S']]],
['7-7',24,'No weaknesses. Lean on Slash, Strike, Ice and Wind, and be ready to cure Charm.',[
 ['Leanan Sidhe','Healing and Charm cure','Diarama and Media, Me Patra at 24, Null Charm at 26.','SG'],
 ['Shiisaa','Ice and Strike','Mabufu and Assault Dive both land at full strength.','S'],
 ['High Pixie','Ice','High Magic. Learns Bufula at 22 and Tarukaja at 23.','G']]],
['8-6',33,'One target needs magic and the other needs physical hits.',[
 ['Flauros','Both jobs','Agilao for one, Swift Strike for the other.','D'],
 ['Oni','Physical','Very high Strength and no weaknesses. Swift Strike at 32.','G'],
 ['King Frost','Ice magic','Bufula at once, Mabufula at 35. Also feeds Black Frost next month.','G']]],
['9-5',39,'Hits hard with Elec, and nulls Elec, Wind and Dark.',[
 ['Black Frost','Fire and Ice','Agidyne at 38 and Bufudyne at 40, both of which land.','D'],
 ['Thoth','Elec shield','Nulls Elec and heals with Diarama. Megido at 44 cannot be resisted.','GKR'],
 ['Naga Raja','Elec shield','Nulls Elec and hits with Cruel Attack. At level 43 he is a stretch goal here, but he is worth it next month too.','S']]],
['10-4',47,'Magic for the first target, then Strike or Elec for the second. Expect ailments.',[
 ['Naga Raja','Elec','Mazionga hits the second target\'s weakness.','S'],
 ['Cu Chulainn','Buffs and Wind','Matarukaja and Dekaja at once, Magarula at 44.','KR'],
 ['Hariti','Healing','Mediarama and Me Patra for the roulette turns, Diarahan at 50.','G']]],
['11-3',55,'Avoid Fire, Dark and Strike. Slash, Ice, Elec, Wind and Light all work on the last fight.',[
 ['Siegfried','Slash','Charge into a heavy Slash skill. Nulls Slash himself.','G'],
 ['Titania','Ice and Wind','Concentrate at 53, Mabufudyne at 55.','GKR'],
 ['Atropos','Elec and Wind','Ziodyne at 57 and Garudyne at 59, just above the target level.','G']]],
['12-31',68,'No set boss. These carry the December climb.',[
 ['Norn','Wind and healing','Magarudyne now, Mediarahan at 68, Salvation at 72.','D'],
 ['Thor','Elec and Strike','Ziodyne and Gigantic Fist. God\'s Hand at 71.','SG'],
 ['Alice','Clearing floors','Die For Me! at 69 wipes groups that don\'t block Dark.','S']]],
['1-31',76,'The last fight changes what it blocks, so bring magic, physical and full healing.',[
 ['Odin','Elec magic','Thunder Reign at 75, Concentrate at 78.','S'],
 ['Futsunushi','Physical','Vorpal Blade and Brave Blade, with Matarukaja at 75.','G'],
 ['Norn','Healing','Keep her from December. Salvation heals and cures everyone.','D']]]
];
