// Festival Calendar data: one record per festival (Greek, Roman, Norse, Celtic).
// Fields: id, name, pantheon (greco-roman|norse|celtic), calendar, deities (names as
// shown, in the festival's own tradition), entries (matching Greek deity entries, by
// position, only where different), dateType (fixed|lunar|season|sabbat|monthly|none),
// date fields for that type, cycle {every, olympiadYear, label}, status
// (attested|modern|mixed), note.
(function (global) {
  const ATHENIAN_MONTHS = ["Hekatombaion","Metageitnion","Boedromion","Pyanepsion","Maimakterion","Poseideon","Gamelion","Anthesterion","Elaphebolion","Mounichion","Thargelion","Skirophorion"];

  const PANTHEONS = {
    "greco-roman": { label: "Greco-Roman", letter: "G", pill: "gold" },
    "norse": { label: "Norse", letter: "N", pill: "teal" },
    "celtic": { label: "Celtic", letter: "C", pill: "rose" }
  };

  const FESTIVALS = [
    // Greco-Roman: Greek and Athenian
    {id:"olympic-games",name:"Olympic Games",pantheon:"greco-roman",calendar:"olympic",deities:["Zeus"],dateType:"season",months:[7,8],approx:"mid-summer, at a full moon",cycle:{every:4,olympiadYear:1},status:"attested"},
    {id:"heraia",name:"Heraia",pantheon:"greco-roman",calendar:"olympic",deities:["Hera"],dateType:"none",cycle:{every:4},status:"attested",note:"Footraces for girls at Olympia; position in the cycle uncertain (possibly just before or after the Olympics)."},
    {id:"poseideia",name:"Poseideia",pantheon:"greco-roman",calendar:"athenian",deities:["Poseidon"],dateType:"lunar",month:"Poseideon",months:[12,1],status:"attested"},
    {id:"eleusinian-mysteries",name:"Eleusinian Mysteries",pantheon:"greco-roman",calendar:"athenian",deities:["Demeter","Persephone"],dateType:"lunar",month:"Boedromion",approx:"mid-month",months:[9,10],status:"attested"},
    {id:"thesmophoria",name:"Thesmophoria",pantheon:"greco-roman",calendar:"athenian",deities:["Demeter","Persephone"],dateType:"lunar",month:"Pyanepsion",day:11,endDay:13,months:[10],status:"attested",note:"A women's festival."},
    {id:"panathenaia",name:"Panathenaia",pantheon:"greco-roman",calendar:"athenian",deities:["Athena"],dateType:"lunar",month:"Hekatombaion",day:28,months:[7,8],cycle:{every:4,olympiadYear:3,label:"Great Panathenaia"},status:"attested",note:"Held every year; the Great Panathenaia every fourth year."},
    {id:"thargelia",name:"Thargelia",pantheon:"greco-roman",calendar:"athenian",deities:["Apollo","Artemis"],dateType:"lunar",month:"Thargelion",day:6,endDay:7,months:[5],status:"attested",note:"Birthdays of Apollo and Artemis."},
    {id:"pyanopsia",name:"Pyanopsia",pantheon:"greco-roman",calendar:"athenian",deities:["Apollo"],dateType:"lunar",month:"Pyanepsion",day:7,months:[10,11],status:"attested"},
    {id:"pythian-games",name:"Pythian Games",pantheon:"greco-roman",calendar:"delphic",deities:["Apollo"],dateType:"season",months:[8],approx:"about August",cycle:{every:4,olympiadYear:3},status:"attested",note:"Held at Delphi."},
    {id:"mounichia",name:"Mounichia",pantheon:"greco-roman",calendar:"athenian",deities:["Artemis"],dateType:"lunar",month:"Mounichion",day:16,months:[4,5],status:"attested"},
    {id:"brauronia",name:"Brauronia",pantheon:"greco-roman",calendar:"athenian",deities:["Artemis"],dateType:"none",cycle:{every:4},status:"attested",note:"Held at Brauron; every four years in the 5th century, possibly annual earlier."},
    {id:"adonia",name:"Adonia",pantheon:"greco-roman",calendar:"athenian",deities:["Aphrodite"],dateType:"season",months:[6,7,8],approx:"summer",status:"attested",note:"A women's festival for Adonis; exact date uncertain."},
    {id:"chalkeia",name:"Chalkeia",pantheon:"greco-roman",calendar:"athenian",deities:["Hephaestus","Athena"],dateType:"lunar",month:"Pyanepsion",approx:"end of the month",months:[10,11],status:"attested"},
    {id:"lenaia",name:"Lenaia",pantheon:"greco-roman",calendar:"athenian",deities:["Dionysus"],dateType:"lunar",month:"Gamelion",months:[1,2],status:"attested"},
    {id:"anthesteria",name:"Anthesteria",pantheon:"greco-roman",calendar:"athenian",deities:["Dionysus"],dateType:"lunar",month:"Anthesterion",day:11,endDay:13,months:[2,3],status:"attested",note:"A wine festival."},
    {id:"city-dionysia",name:"City Dionysia",pantheon:"greco-roman",calendar:"athenian",deities:["Dionysus"],dateType:"lunar",month:"Elaphebolion",day:10,endDay:16,months:[3,4],status:"attested",note:"The theater festival; dates approximate."},
    {id:"kronia",name:"Kronia",pantheon:"greco-roman",calendar:"athenian",deities:["Cronus"],dateType:"lunar",month:"Hekatombaion",day:12,months:[7,8],status:"attested"},
    {id:"halieia",name:"Halieia",pantheon:"greco-roman",calendar:"rhodian",deities:["Helios"],dateType:"none",status:"attested",note:"Held on Rhodes."},
    {id:"asklepieia",name:"Asklepieia",pantheon:"greco-roman",calendar:"athenian",deities:["Asclepius"],dateType:"none",status:"attested",note:"Held at his healing sanctuaries."},
    {id:"plynteria",name:"Plynteria",pantheon:"greco-roman",calendar:"athenian",deities:["Athena"],dateType:"lunar",month:"Thargelion",day:25,months:[5,6],status:"attested",note:"Her statue was washed; some sources give the 21st."},
    {id:"skira",name:"Skira",pantheon:"greco-roman",calendar:"athenian",deities:["Demeter","Persephone"],dateType:"lunar",month:"Skirophorion",day:12,months:[6,7],status:"attested",note:"A women's festival."},
    {id:"diasia",name:"Diasia",pantheon:"greco-roman",calendar:"athenian",deities:["Zeus"],dateType:"lunar",month:"Anthesterion",day:23,months:[2,3],status:"attested",note:"For Zeus Meilichios."},
    {id:"haloa",name:"Haloa",pantheon:"greco-roman",calendar:"athenian",deities:["Demeter","Persephone","Dionysus","Poseidon"],dateType:"lunar",month:"Poseideon",months:[12,1],status:"attested",note:"Sources differ on which gods it honors."},
    {id:"rural-dionysia",name:"Rural Dionysia",pantheon:"greco-roman",calendar:"athenian",deities:["Dionysus"],dateType:"lunar",month:"Poseideon",months:[12,1],status:"attested"},
    {id:"oschophoria",name:"Oschophoria",pantheon:"greco-roman",calendar:"athenian",deities:["Dionysus"],dateType:"lunar",month:"Pyanepsion",day:7,months:[10,11],status:"attested",note:"The day is uncertain."},
    {id:"hyakinthia",name:"Hyakinthia",pantheon:"greco-roman",calendar:"spartan",deities:["Apollo","Hyakinthos"],dateType:"season",months:[6,7],approx:"early summer",status:"attested",note:"A three-day Spartan festival; sources differ on its exact month."},
    {id:"karneia",name:"Karneia",pantheon:"greco-roman",calendar:"spartan",deities:["Apollo"],dateType:"season",months:[8],approx:"about August",status:"attested",note:"A nine-day Spartan festival; the Spartan month could fall a month earlier or later."},

    // Greco-Roman: Roman (fixed dates; Roman names)
    {id:"agonalia",name:"Agonalia",pantheon:"greco-roman",calendar:"roman",deities:["Janus"],dateType:"fixed",month:1,day:9,status:"attested"},
    {id:"compitalia",name:"Compitalia",pantheon:"greco-roman",calendar:"roman",deities:["Lares"],dateType:"season",months:[1],approx:"early January; movable, often Jan 3–5",status:"attested"},
    {id:"lupercalia",name:"Lupercalia",pantheon:"greco-roman",calendar:"roman",deities:["Faunus"],entries:["Pan"],dateType:"fixed",month:2,day:15,status:"attested",note:"Linked with Pan."},
    {id:"parentalia",name:"Parentalia",pantheon:"greco-roman",calendar:"roman",deities:[],dateType:"fixed",month:2,day:13,endMonth:2,endDay:21,status:"attested",note:"Honors family ancestors; ends with the Feralia on Feb 21. The Caristia family banquet follows on Feb 22."},
    {id:"quirinalia",name:"Quirinalia",pantheon:"greco-roman",calendar:"roman",deities:["Quirinus"],dateType:"fixed",month:2,day:17,status:"attested"},
    {id:"terminalia",name:"Terminalia",pantheon:"greco-roman",calendar:"roman",deities:["Terminus"],dateType:"fixed",month:2,day:23,status:"attested"},
    {id:"equirria",name:"Equirria",pantheon:"greco-roman",calendar:"roman",deities:["Mars"],entries:["Ares"],dateType:"fixed",month:2,day:27,also:[{month:3,day:14}],status:"attested",note:"Two days: Feb 27 and Mar 14."},
    {id:"matronalia",name:"Matronalia",pantheon:"greco-roman",calendar:"roman",deities:["Juno Lucina"],entries:["Hera"],dateType:"fixed",month:3,day:1,status:"attested"},
    {id:"liberalia",name:"Liberalia",pantheon:"greco-roman",calendar:"roman",deities:["Liber"],entries:["Dionysus"],dateType:"fixed",month:3,day:17,status:"attested",note:"Liber, identified with Dionysus (Bacchus)."},
    {id:"quinquatria",name:"Quinquatria",pantheon:"greco-roman",calendar:"roman",deities:["Minerva","Mars"],entries:["Athena","Ares"],dateType:"fixed",month:3,day:19,status:"attested"},
    {id:"veneralia",name:"Veneralia",pantheon:"greco-roman",calendar:"roman",deities:["Venus"],entries:["Aphrodite"],dateType:"fixed",month:4,day:1,status:"attested"},
    {id:"megalesia",name:"Megalesia",pantheon:"greco-roman",calendar:"roman",deities:["Magna Mater (Cybele)"],entries:["Rhea"],dateType:"fixed",month:4,day:4,endMonth:4,endDay:10,status:"attested",note:"Rhea is merged with Cybele."},
    {id:"cerealia",name:"Cerealia",pantheon:"greco-roman",calendar:"roman",deities:["Ceres"],entries:["Demeter"],dateType:"fixed",month:4,day:12,endMonth:4,endDay:19,status:"attested"},
    {id:"fordicidia",name:"Fordicidia",pantheon:"greco-roman",calendar:"roman",deities:["Tellus"],entries:["Gaia"],dateType:"fixed",month:4,day:15,status:"attested"},
    {id:"parilia",name:"Parilia",pantheon:"greco-roman",calendar:"roman",deities:["Pales"],dateType:"fixed",month:4,day:21,status:"attested",note:"A shepherds' festival; also Rome's founding day."},
    {id:"vinalia",name:"Vinalia",pantheon:"greco-roman",calendar:"roman",deities:["Jupiter","Venus"],entries:["Zeus","Aphrodite"],dateType:"fixed",month:4,day:23,also:[{month:8,day:19}],status:"attested",note:"Two wine festivals: Vinalia Priora (Apr 23) and Vinalia Rustica (Aug 19). Originally for Jupiter, later linked with Venus."},
    {id:"robigalia",name:"Robigalia",pantheon:"greco-roman",calendar:"roman",deities:["Robigus"],dateType:"fixed",month:4,day:25,status:"attested",note:"Protects crops from blight."},
    {id:"floralia",name:"Floralia",pantheon:"greco-roman",calendar:"roman",deities:["Flora"],dateType:"fixed",month:4,day:27,endMonth:5,endDay:3,status:"attested",note:"Began Apr 27 (28 in some calendars); extended to May 3 under the Empire."},
    {id:"lemuria",name:"Lemuria",pantheon:"greco-roman",calendar:"roman",deities:[],dateType:"fixed",month:5,day:9,also:[{month:5,day:11},{month:5,day:13}],status:"attested",note:"Rites to appease restless spirits of the dead."},
    {id:"mercuralia",name:"Mercuralia",pantheon:"greco-roman",calendar:"roman",deities:["Mercury"],entries:["Hermes"],dateType:"fixed",month:5,day:15,status:"attested"},
    {id:"vestalia",name:"Vestalia",pantheon:"greco-roman",calendar:"roman",deities:["Vesta"],entries:["Hestia"],dateType:"fixed",month:6,day:7,endMonth:6,endDay:15,status:"attested"},
    {id:"fors-fortuna",name:"Fors Fortuna",pantheon:"greco-roman",calendar:"roman",deities:["Fortuna"],entries:["Tyche"],dateType:"fixed",month:6,day:24,status:"attested"},
    {id:"ludi-apollinares",name:"Ludi Apollinares",pantheon:"greco-roman",calendar:"roman",deities:["Apollo"],dateType:"fixed",month:7,day:6,endMonth:7,endDay:13,status:"attested"},
    {id:"neptunalia",name:"Neptunalia",pantheon:"greco-roman",calendar:"roman",deities:["Neptune"],entries:["Poseidon"],dateType:"fixed",month:7,day:23,status:"attested"},
    {id:"nemoralia",name:"Nemoralia",pantheon:"greco-roman",calendar:"roman",deities:["Diana"],entries:["Artemis"],dateType:"fixed",month:8,day:13,status:"attested"},
    {id:"consualia",name:"Consualia",pantheon:"greco-roman",calendar:"roman",deities:["Consus"],dateType:"fixed",month:8,day:21,status:"attested"},
    {id:"vulcanalia",name:"Vulcanalia",pantheon:"greco-roman",calendar:"roman",deities:["Vulcan"],entries:["Hephaestus"],dateType:"fixed",month:8,day:23,status:"attested"},
    {id:"ludi-romani",name:"Ludi Romani",pantheon:"greco-roman",calendar:"roman",deities:["Jupiter"],entries:["Zeus"],dateType:"fixed",month:9,day:5,endMonth:9,endDay:19,status:"attested"},
    {id:"armilustrium",name:"Armilustrium",pantheon:"greco-roman",calendar:"roman",deities:["Mars"],entries:["Ares"],dateType:"fixed",month:10,day:19,status:"attested"},
    {id:"faunalia",name:"Faunalia",pantheon:"greco-roman",calendar:"roman",deities:["Faunus"],entries:["Pan"],dateType:"fixed",month:12,day:5,status:"attested"},
    {id:"saturnalia",name:"Saturnalia",pantheon:"greco-roman",calendar:"roman",deities:["Saturn"],entries:["Cronus"],dateType:"fixed",month:12,day:17,endMonth:12,endDay:23,status:"attested"},
    {id:"opalia",name:"Opalia",pantheon:"greco-roman",calendar:"roman",deities:["Ops"],entries:["Rhea"],dateType:"fixed",month:12,day:19,status:"attested"},
    {id:"larentalia",name:"Larentalia",pantheon:"greco-roman",calendar:"roman",deities:["Acca Larentia"],dateType:"fixed",month:12,day:23,status:"attested"},

    // Greco-Roman: monthly observances (Athenian; Greek names)
    {id:"noumenia",name:"Noumenia",pantheon:"greco-roman",calendar:"athenian",deities:["Selene"],dateType:"monthly",rule:"new-moon",status:"attested"},
    {id:"deipnon",name:"Hecate's Deipnon",pantheon:"greco-roman",calendar:"athenian",deities:["Hecate"],dateType:"monthly",rule:"dark-moon",status:"mixed",note:"Food left at a crossroads. The ancient practice is attested; most details of how it is done today are modern revival."},
    {id:"hekateia",name:"Hekateia",pantheon:"greco-roman",calendar:"athenian",deities:["Hecate"],dateType:"monthly",rule:"lunar-day",days:[29,30],status:"attested",note:"Shared with the dead."},
    {id:"day-3",name:"Athena's day",pantheon:"greco-roman",calendar:"athenian",deities:["Athena"],dateType:"monthly",rule:"lunar-day",days:[3],status:"attested",note:"Her birthday."},
    {id:"day-4",name:"Day of Aphrodite, Hermes, Eros and Heracles",pantheon:"greco-roman",calendar:"athenian",deities:["Aphrodite","Hermes","Eros","Heracles"],dateType:"monthly",rule:"lunar-day",days:[4],status:"attested"},
    {id:"day-6",name:"Artemis's day",pantheon:"greco-roman",calendar:"athenian",deities:["Artemis"],dateType:"monthly",rule:"lunar-day",days:[6],status:"attested",note:"Her birthday."},
    {id:"day-7",name:"Apollo's day",pantheon:"greco-roman",calendar:"athenian",deities:["Apollo"],dateType:"monthly",rule:"lunar-day",days:[7],status:"attested",note:"His birthday."},
    {id:"day-8",name:"Poseidon's day",pantheon:"greco-roman",calendar:"athenian",deities:["Poseidon"],dateType:"monthly",rule:"lunar-day",days:[8],status:"attested",note:"Shared with Theseus."},
    {id:"day-9",name:"Day of Rhea and the Muses",pantheon:"greco-roman",calendar:"athenian",deities:["Rhea","Calliope","Clio","Euterpe","Terpsichore","Erato","Melpomene","Thalia","Polyhymnia","Urania"],dateType:"monthly",rule:"lunar-day",days:[9],status:"attested"},

    // Norse
    {id:"yule",name:"Yule",pantheon:"norse",calendar:"norse",deities:["Odin","Freyr"],dateType:"season",months:[12,1],approx:"midwinter",status:"mixed",note:"Modern practice sets it on the winter solstice; historical timing is debated. Late folk tradition ties Odin to the Wild Hunt; an oath was sworn on a sacred boar (Freyr)."},
    {id:"thorrablot",name:"Thorrablot",pantheon:"norse",calendar:"norse",deities:["Thor"],dateType:"season",months:[1,2],approx:"month of Thorri, late January to February",status:"mixed",note:"The modern Icelandic Thorrablot is a 19th-century revival."},
    {id:"disablot",name:"Dísablót",pantheon:"norse",calendar:"norse",deities:["The dísir"],dateType:"season",months:[10,2,3],approx:"at Winter Nights; some sources say February or the spring equinox",status:"attested",note:"Sources disagree on the timing."},
    {id:"alfablot",name:"Álfablót",pantheon:"norse",calendar:"norse",deities:[],dateType:"season",months:[10,11],approx:"start of winter",status:"attested",note:"A sacrifice to the elves or ancestral spirits."},
    {id:"winter-nights",name:"Winter Nights",pantheon:"norse",calendar:"norse",deities:[],modernDeities:["Freya"],dateType:"season",months:[10],approx:"about mid-October",status:"attested",note:"Modern practice honors Freya at Winter Nights (a modern association)."},
    {id:"sigrblot",name:"Sigrblot",pantheon:"norse",calendar:"norse",deities:[],dateType:"season",months:[4],approx:"start of summer, about April",status:"attested",note:"One of the three great sacrifices named in the sagas."},
    {id:"freyfaxi",name:"Freyfaxi",pantheon:"norse",calendar:"norse",deities:["Freyr"],dateType:"season",months:[8,9],approx:"end of summer",status:"mixed",note:"A harvest rite known from one saga; modern Heathens hold it around the end of summer."},
    {id:"bragafull",name:"Bragafull",pantheon:"norse",calendar:"norse",deities:["Bragi"],dateType:"none",status:"attested",note:"A cup drunk in his name at funeral feasts."},
    {id:"skadi-late-winter",name:"Skadi in late winter",pantheon:"norse",calendar:"norse",deities:["Skadi"],dateType:"season",months:[2,3],approx:"late winter",status:"modern"},

    // Celtic
    {id:"imbolc",name:"Imbolc",pantheon:"celtic",calendar:"celtic",deities:["Brigid","The Cailleach"],dateType:"sabbat",sabbat:"imbolc",status:"mixed",note:"Brigid's crosses are woven from rushes. The Cailleach gathers firewood; a sunny Imbolc means a long winter (folk tradition, recorded in the 1800s)."},
    {id:"beltane",name:"Beltane / Calan Mai",pantheon:"celtic",calendar:"celtic",deities:["Gwyn ap Nudd","The Cailleach"],dateType:"sabbat",sabbat:"beltane",status:"mixed",note:"Calan Mai: Gwyn ap Nudd and Gwythyr fight each May Day (Culhwch and Olwen). The Cailleach's season ends (folk tradition)."},
    {id:"lughnasadh",name:"Lughnasadh",pantheon:"celtic",calendar:"celtic",deities:["Lugh","Lleu"],entries:["Lugh","Lleu Llaw Gyffes"],dateType:"sabbat",sabbat:"lughnasadh",status:"mixed",note:"Lugh founded the games for his foster-mother Tailtiu. Lleu's link is uncertain."},
    {id:"samhain",name:"Samhain / Calan Gaeaf",pantheon:"celtic",calendar:"celtic",deities:["The Dagda","The Morrigan","The Cailleach","Gwyn ap Nudd"],entries:["The Dagda","The Morrigan, Badb and Macha","The Cailleach","Gwyn ap Nudd"],dateType:"sabbat",sabbat:"samhain",status:"mixed",note:"The Dagda meets the Morrigan at a river before the battle. Calan Gaeaf (Nov 1): later folk tradition has the Wild Hunt ride."},
    {id:"midsummer-eve",name:"Midsummer Eve",pantheon:"celtic",calendar:"celtic",deities:["Aine"],dateType:"fixed",month:6,day:23,status:"mixed",note:"Torches carried around her hill at Knockainey (a folk custom recorded in later centuries)."},
    {id:"epona-day",name:"Epona's day",pantheon:"celtic",calendar:"roman",deities:["Epona"],dateType:"fixed",month:12,day:18,status:"attested",note:"Dated in the Roman calendar."}
  ];

  // Extra lines for deity entries, shown after the generated festival lines.
  const EXTRA_LINES = {
    "Hestia": ["No major Greek festival known; honored first and last at every household offering"]
  };

  global.FestivalsData = { ATHENIAN_MONTHS, PANTHEONS, FESTIVALS, EXTRA_LINES };
})(typeof window !== "undefined" ? window : globalThis);
