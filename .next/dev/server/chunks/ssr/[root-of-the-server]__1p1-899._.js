module.exports = [
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/app/firebaseConfig.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
// Import the functions you need from the SDKs you need
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm2017.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
;
;
// Your web app's real Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD6IxYWc_fDeGpQmX2fqEenUuvCgj8OUHQ",
    authDomain: "sol-undetermined.firebaseapp.com",
    projectId: "sol-undetermined",
    storageBucket: "sol-undetermined.firebasestorage.app",
    messagingSenderId: "687754779669",
    appId: "1:687754779669:web:c74836142f0ec488bf021c",
    measurementId: "G-2DKDQVNHT1"
};
// Initialize Firebase App
const app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["initializeApp"])(firebaseConfig);
// Initialize Firestore Database and export it for page.js to use
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFirestore"])(app);
;
}),
"[project]/src/data/starsData.json.[json].cjs [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"title\":\"Welcome to the Archive\",\"theme\":\"Astronomy\",\"date\":\"2025-06-09\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/reel/DKrvz0Pv-GU/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#PIANOMAN —— what do you mean i can’t be both a criminologist and an astronaut in the same life?\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nthis account is for me to share my interests in lots and lots of vastly different areas (and showing how they all connect).\\nim a big fan of astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, crytozoology, and area-51 coded stuff! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you've ever looked at mars and wondered \\\"who owns that?\\\" or read about icarus and saw him not as foolish but as brave, then this is for you!! idk.\\nwelcome to the archive.\",\"imageName\":\"star1.png\",\"x\":28,\"y\":74},{\"title\":\"SuperSymmetry\",\"theme\":\"Astronomy\",\"date\":\"2025-06-10\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DKuSCbjPdjJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SUPERSYMMETRY —— my favourite theory ever… i even wrote poetry about it…\\n\\na) please pretend the formatting errors don't exist\\nb) correction on slide 3: dark matter and dark energy make up about 95% of universal mass, not 85%! apologies!\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nthis account is for me to share my interests in lots and lots of vastly different areas.\\nwelcome to the archive.\",\"imageName\":\"star2.png\",\"x\":65,\"y\":32},{\"title\":\"My Top Four Greek Myth Retellings\",\"theme\":\"Mythology\",\"date\":\"2025-06-12\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DKyUlpPPGhZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#RETELLINGS —— ah yes, the pieces of media that made me cry the most, ranked in order of most to least traumatic.\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nthis account is for me to share my interests in lots and lots of vastly different areas.\\nwelcome to the archive.\",\"imageName\":\"star3.png\",\"x\":42,\"y\":81},{\"title\":\"Borders\",\"theme\":\"Politics\",\"date\":\"2025-06-14\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DK4vBkKvv42/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#BORDERS —— share your thoughts and questions! do you think borders protect or divide? as someone who has always loved books and poetry sharing their stories, i believe strongly in refugee, indigenous peoples, and stateless people’s rights and always have.\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star4.png\",\"x\":19,\"y\":55},{\"title\":\"The Fermi Paradox and the Possibilities\",\"theme\":\"Unsolved\",\"date\":\"2025-06-17\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLASwqVPWwz/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#FERMIPARADOX —— do you believe in aliens? tell me in the comments!\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star5.png\",\"x\":78,\"y\":21},{\"title\":\"The Voyager Golden Records\",\"theme\":\"Astronomy\",\"date\":\"2025-06-22\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLMmVaVv7cG/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#VOYAGERGOLDENRECORD —— i watched “ELIO” a couple days ago, and then i remembered i have extensive knowledge on carl sagan so this happened. if you'd like to know, you can take a look at the mission information and status of the voyager spacecrafts at science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/ !! have fun!!\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nthis account is for me to share my interests in lots and lots of vastly different areas (and showing how they all connect).\\nwelcome to the archive.\",\"imageName\":\"star6.png\",\"x\":55,\"y\":66},{\"title\":\"My Top Five World War 2 Novels\",\"theme\":\"Literature\",\"date\":\"2025-06-23\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLP6av5PSSs/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#BOOKS —— @johnboyneauthor please notice me i love your books with my whole heart (from your 14 year old superfan)\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star7.png\",\"x\":33,\"y\":44},{\"title\":\"Opportunity and Spirit\",\"theme\":\"Astronomy\",\"date\":\"2025-06-28\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLaa5AIP3az/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#MARSROVER — my battery is low (8%) and it’s getting dark… (it’s 01:35 for me.)\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star8.png\",\"x\":82,\"y\":79},{\"title\":\"The Enigma Code\",\"theme\":\"History\",\"date\":\"2025-07-01\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLkZmKkPLFu/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#ENIGMA —— if you really like stuff like this, i highly recommend the imitation game! it’s a film inspired by alan turing and his team’s story!\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star9.png\",\"x\":21,\"y\":18},{\"title\":\"Criminal Rehabilitation\",\"theme\":\"Law & Justice\",\"date\":\"2025-07-06\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DLxQ0WUPYol/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#REHABILITATION —— this was really cool to research about, i hope you find it interesting as well!\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star10.png\",\"x\":49,\"y\":38},{\"title\":\"Military Government\",\"theme\":\"Politics\",\"date\":\"2025-07-21\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DMX1ZesPlfK/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#MILITARYGOVERNMENT — i find this topic really intriguing to research! (gov enthusiasts, this one is for you :0)\\n\\nWRITTEN BY PENELOPE J. CHUA (founder)\\n\\n☆~(12)\\nhi! i'm p★-14 based in singapore; and permanently living in some weird unknown that my mind came up with years ago.\\nwelcome to the archive.\",\"imageName\":\"star11.png\",\"x\":71,\"y\":52},{\"title\":\"The Looking Glass Self Theory\",\"theme\":\"Psychology\",\"date\":\"2025-08-08\",\"author\":\"Zelene M.\",\"link\":\"https://www.instagram.com/p/DNFmjgXvYOc/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#LOOKINGGLASSSELFTHEORY — what happens when you start to see yourself though the mirror of everyone else?\\nread this incredibly well written log entry by our staff writer, ZELENE M.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star12.png\",\"x\":16,\"y\":84},{\"title\":\"Afterthought\",\"theme\":\"Literature\",\"date\":\"2025-08-13\",\"author\":\"IU-RIAR\",\"link\":\"https://www.instagram.com/p/DNSuVhFxa9j/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#AFTERTHOUGHT — we are made of nothing and everything. an afterthought of the universe, spirit or science or whatever you please. and really, what’s the point of being here, if not to live?\\nread this poem, written by our staff writer IU-RIAR!\\n\\nmarketing partner: @wrenbrandz\\nimage credit: The Road to Vetheuil, Claude Monet, 1879 (public domain)\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star13.png\",\"x\":61,\"y\":19},{\"title\":\"What is Soft Power?\",\"theme\":\"Politics\",\"date\":\"2025-08-14\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DNVtj3OPKT9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SOFTPOWER —— when the government turns to ballet instead of bullets. (i worked hard on that caption lol.)\\nread this log entry by sol undetermined's founder, PENELOPE C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star14.png\",\"x\":38,\"y\":61},{\"title\":\"Silla To Balhae\",\"theme\":\"History\",\"date\":\"2025-08-18\",\"author\":\"Casitas\",\"link\":\"https://www.instagram.com/p/DNfrU7WPCKW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SILLATOBALHAE — back in 668 CE, Korea was divided into 3 main kingdoms: Goguryeo in the north, Baekje in the southwest, and Silla in the southeast, often clashed for territory and influence. after Silla formed an alliance with Tang China, defeating both Baekje and Goguryeo, Tang tried to assert direct control. Silla resisted, pushing them out, and the parts of Goguryeo’s northern territory eventually formed the state of Balhae.\\nread this poem, written by our staff writer CASITAS!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star15.png\",\"x\":84,\"y\":47},{\"title\":\"History’s Greatest Weapon: Propaganda\",\"theme\":\"History\",\"date\":\"2025-08-21\",\"author\":\"Clara C.\",\"link\":\"https://www.instagram.com/p/DNnhIlCvFRi/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#PROPAGANDA —— misleading promotion is a weapon more powerful than the military.\\nread this insightful log entry by our department head for non-fiction, CLARA C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star16.png\",\"x\":25,\"y\":29},{\"title\":\"The Disappearance Of Flight MH370\",\"theme\":\"Unsolved\",\"date\":\"2025-08-24\",\"author\":\"Anonymous\",\"link\":\"https://www.instagram.com/p/DNu-IJD3nUr/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#MH370 —— how can a boeing 777 simply disappear off the face of the earth? + introducing the UNSOLVED series, where we break down mysteries, conspiracies, and more!\\nread about the world’s greatest aviation mystery in this post by our founder, PENELOPE C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star17.png\",\"x\":58,\"y\":83},{\"title\":\"Saint Of Sacrilege\",\"theme\":\"Literature\",\"date\":\"2025-08-27\",\"author\":\"Cycnus\",\"link\":\"https://www.instagram.com/p/DN2Ke1Q3u2K/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SAINTOFSACRILEGE — Cassandra, Troy’s greatest prophet — who was cursed with being left unheard. When faith and dignity cross and conflict, which is one to choose? When it comes down it, would you choose faith, to save both you and your country, or dignity, which comes at an all too high price: sacrilege, against the only light you’ve ever known. Would you let the world go dark?\\nread this piece, written by our department head for fiction, CYCNUS!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star18.png\",\"x\":47,\"y\":15},{\"title\":\"Aspiring Quantum Physicist’s Handbook\",\"theme\":\"Sciences & Medicine\",\"date\":\"2025-08-30\",\"author\":\"Tilly I.\",\"link\":\"https://www.instagram.com/p/DN-kXO9D-R3/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#QUANTUMMECHANICS —— quantum physics: one of our world’s greatest fundamental mysteries.\\nread this incredible log entry by our non-fiction writer, “TILLY”I. !!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star19.png\",\"x\":76,\"y\":68},{\"title\":\"3 Things\",\"theme\":\"Literature\",\"date\":\"2025-08-31\",\"author\":\"YT\",\"link\":\"https://www.instagram.com/p/DOBHbdjDwRI/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#3THINGS — tw: suicidal ideation and self-harming behaviours.\\nread this piece about the importance of trans rights by our fiction writer, YT\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star20.png\",\"x\":31,\"y\":57},{\"title\":\"Queer Historical Fiction Book Recs\",\"theme\":\"Literature\",\"date\":\"2025-09-01\",\"author\":\"Lee E.\",\"link\":\"https://www.instagram.com/p/DODsNwxj_ph/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#BOOKRECS — ah yes, queer historical fiction, otherwise known as one of the best sub-genres in existence.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star21.png\",\"x\":68,\"y\":24},{\"title\":\"The Vanishing Of Amelia Heart\",\"theme\":\"Unsolved\",\"date\":\"2025-09-05\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DOON0MPjyJJ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#AMELIAEARHART — the flight over the pacific, and the loss of two incredible minds.\\nread this UNSOLVED post about one of north america’s greatest mysteries by sol’s founder, PENELOPE C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star22.png\",\"x\":22,\"y\":60},{\"title\":\"What is Communism\",\"theme\":\"Politics\",\"date\":\"2025-09-08\",\"author\":\"Katheriene L.\",\"link\":\"https://www.instagram.com/p/DOVz4e5D4GW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#COMMUNISM — from the utopian fantasy to the controversial reality.\\ntake a look at this log entry by our non-fiction writer, KATHERINE L.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star23.png\",\"x\":34,\"y\":75},{\"title\":\"Kintsugi\",\"theme\":\"Literature\",\"date\":\"2025-09-10\",\"author\":\"Caspian\",\"link\":\"https://www.instagram.com/p/DOa_Mx7jwa7/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#KINTSUGI — tw: self-harming behaviour, homophobia, trauma.\\nread this creative piece on the struggles with queer identity by our fiction writer, CASPIAN.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star24.png\",\"x\":80,\"y\":20},{\"title\":\"Statue Of Limitations\",\"theme\":\"Law & Justice\",\"date\":\"2025-09-16\",\"author\":\"Alycia T.\",\"link\":\"https://www.instagram.com/p/DOqdHvcj82n/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#STATUTEOFLIMITATIONS — when time can be a proven adversary to justice.\\nread this log entry by our non-fiction writer, ALYCIA T.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star25.png\",\"x\":45,\"y\":85},{\"title\":\"Wings and Labyrinth\",\"theme\":\"Mythology\",\"date\":\"2025-09-20\",\"author\":\"YT\",\"link\":\"https://www.instagram.com/p/DO01Z9aDxle/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#ICARUS — the fear in the fall over the glee in ascent.\\nread this creative piece by our fiction writer, YT!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star26.png\",\"x\":60,\"y\":40},{\"title\":\"The Crew of the Mary Celeste\",\"theme\":\"Unsolved\",\"date\":\"2025-09-22\",\"author\":\"Clara C.\",\"link\":\"https://www.instagram.com/p/DO5-J9pD9hS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#VANISHING — a crew’s disappearance at sea, forever haunting, forever unanswered.\\nread this unsolved mystery by our non-fiction writer, CLARA C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star27.png\",\"x\":18,\"y\":50},{\"title\":\"Medical Horror\",\"theme\":\"Sciences & Medicine\",\"date\":\"2025-09-24\",\"author\":\"Caspian\",\"link\":\"https://www.instagram.com/p/DO_GJw4jz8q/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#MEDICALHORROR — can you imagine waking up on an operating table?\\nread this piece about a real medical anomaly by our fiction writer, CASPIAN!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star28.png\",\"x\":70,\"y\":70},{\"title\":\"Why Do Most Murders Remain Unsolved?\",\"theme\":\"Law & Justice\",\"date\":\"2025-09-26\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DPEY7dgD903/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#HOMICIDES — why do so many homicide cases run cold?\\nread this log entry by our founder, PENELOPE C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star29.png\",\"x\":25,\"y\":30},{\"title\":\"To the Unknown Codex\",\"theme\":\"Literature\",\"date\":\"2025-09-30\",\"author\":\"IU RIAR\",\"link\":\"https://www.instagram.com/p/DPOiXgGD3-m/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#UNKNOWN — the allure of a manuscript, its art an unsolved puzzle.\\nread this poem by our fiction writer, IU RIAR !\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star30.png\",\"x\":82,\"y\":55},{\"title\":\"Can Someone be Born Evil?\",\"theme\":\"Psychology\",\"date\":\"2025-10-02\",\"author\":\"Lee E.\",\"link\":\"https://www.instagram.com/p/DPTww2_D_5f/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#CRIMINOLOGY — the nuanced reasoning behind evil intent and action.\\nread this log entry by our non-fiction writer, LEE E. !\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star31.png\",\"x\":50,\"y\":20},{\"title\":\"My Crops in Need\",\"theme\":\"Mythology\",\"date\":\"2025-10-04\",\"author\":\"Tilly I.\",\"link\":\"https://www.instagram.com/p/DPYw7ytD04z/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#PERSEPHONE — facing the barren land in the aftermath of Spring’s abduction.\\nread this creative piece by our fiction and non-fiction writer, TILLY I.!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star32.png\",\"x\":35,\"y\":65},{\"title\":\"Persephone and Stockholm Syndrome\",\"theme\":\"Psychology\",\"date\":\"2025-10-08\",\"author\":\"Casitas C.\",\"link\":\"https://www.instagram.com/p/DPjGKmojxAd/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#STOCKHOLMSYNDROME — the psychological misconception behind one of the world’s most renowned myths.\\nread this log entry by our non-fiction writer, CASITAS C.!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star33.png\",\"x\":75,\"y\":45},{\"title\":\"Bennington Triangle Disappearances\",\"theme\":\"Unsolved\",\"date\":\"2025-10-12\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DPtnVoVj-e2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#BENNINGTON — the speculation surrounding the mystery of 5 missing persons in vermont\\nread this UNSOLVED post about an eerie forest in the united states by sol’s founder, PENELOPE C.\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star34.png\",\"x\":40,\"y\":30},{\"title\":\"The Significance of Constellations\",\"theme\":\"Astronomy\",\"date\":\"2025-10-14\",\"author\":\"Cycnus\",\"link\":\"https://www.instagram.com/p/DPyznHxj_7C/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#CONSTELLATIONS — at first glance, they’re just groups of stars. in reality, they are not only symbols of culture, but represent our history and innovation.\\nread this log entry by our department head of fiction, CYCNUS!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star35.png\",\"x\":20,\"y\":80},{\"title\":\"The Social Learning Theory\",\"theme\":\"Psychology\",\"date\":\"2025-10-23\",\"author\":\"Zelene M.\",\"link\":\"https://www.instagram.com/p/DQJxEwvD_sx/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SOCIALLEARNING — how exactly do people learn new behaviours by observing others? how do we affect the behaviours of those around us?\\nread this log entry by our staff writer, ZELENE M. !\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star36.png\",\"x\":65,\"y\":80},{\"title\":\"Sweet Cressida\",\"theme\":\"Sciences & Medicine\",\"date\":\"2026-10-26\",\"author\":\"Casitas\",\"link\":\"https://www.instagram.com/p/DQRiSDLD1-j/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#BIOLUMINESCENCE — cressida, a name given to anglerfish, deep-sea fish known for the rod projecting from their head\\nread this poem by our fiction writer, CASITAS C.!\\n\\nmarketing partner: @wrenbrandz\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star37.png\",\"x\":85,\"y\":35},{\"title\":\"The American Dream in Literature\",\"theme\":\"Literature\",\"date\":\"2025-10-31\",\"author\":\"Clara C.\",\"link\":\"https://www.instagram.com/p/DQeKmurD8_E/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#AMERICANDREAM — a wishful utopia or a doomed hope impossible to ever attain?\\nread this log entry by our head of non fiction, CLARA C. !\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star38.png\",\"x\":30,\"y\":45},{\"title\":\"Armistice Day Lest We Forget\",\"theme\":\"History\",\"date\":\"2025-11-11\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DQ6w3I6D1qU/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#LESTWEFORGET — today, the 11th of november, is remembrance day / armistice day / veterans day. may their dreams become our tomorrow, and may we never forget what they gave us.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star39.png\",\"x\":55,\"y\":55},{\"title\":\"The Princes in the Tower\",\"theme\":\"Unsolved\",\"date\":\"2025-11-16\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DRHgwo-j0z5/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#THEPRINCESINTHETOWER — taking a stroll down medieval lane, here’s the story of two princes who disappeared out of sight, never to be seen again.\\nread this UNSOLVED post about two royal brothers vanishing out of the public eye by sol’s founder, PENELOPE C.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star40.png\",\"x\":45,\"y\":70},{\"title\":\"The Theories of Astrophysics\",\"theme\":\"Astronomy\",\"date\":\"2025-11-23\",\"author\":\"Katheriene L.\",\"link\":\"https://www.instagram.com/p/DRZhTrMkRIK/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#ASTROPHYSICS — the study of astronomical objects and phenomenon, rooted in questions and theories.\\nread this log entry by our staff writer, KATHERINE L.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star41.png\",\"x\":88,\"y\":15},{\"title\":\"The Philippine-American War\",\"theme\":\"History\",\"date\":\"2025-12-06\",\"author\":\"Zelene M.\",\"link\":\"https://www.instagram.com/p/DR7FSjaD264/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#PHILIPPINEAMERICANWAR — a war that altered the lives of many across continents.\\nread this log entry by our staff writer, ZELENE M.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star42.png\",\"x\":12,\"y\":65},{\"title\":\"The Importance of Gender-Affirming Care\",\"theme\":\"Psychology\",\"date\":\"2025-12-21\",\"author\":\"Lee E.\",\"link\":\"https://www.instagram.com/p/DSfeXuGD-dc/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#GENDERAFFIRMINGCARE — trans rights are human rights, and here’s why care for trans individuals are so important!\\nread this log entry by our staff writer, LEE E.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star43.png\",\"x\":42,\"y\":90},{\"title\":\"Which Solundetermined aesthetic are you?\",\"theme\":\"Literature\",\"date\":\"2025-12-28\",\"author\":\"@fountainof.pen\",\"link\":\"https://www.instagram.com/p/DSzxfPAj1Ih/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#SOLUNDETERMINED — hey there, did you miss us? we’re back again with a fun post on the many ways of seeing sol undetermined! comment which aesthetic you think you are :D\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star44.png\",\"x\":75,\"y\":85},{\"title\":\"The Environmental Impacts of Gen AI\",\"theme\":\"Sciences & Medicine\",\"date\":\"2026-01-25\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DT76kVhj-jQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#GENERATIVEAI — and in case we didn’t make it clear enough, F*CK gen ai, and F*CK ai art.\\nread this log entry by our founder, PENELOPE C.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star45.png\",\"x\":28,\"y\":25},{\"title\":\"Escapism and the line in-between\",\"theme\":\"Psychology\",\"date\":\"2026-02-18\",\"author\":\"Clara C.\",\"link\":\"https://www.instagram.com/p/DU5hbkNj1R9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#ESCAPISM — when does escapism escalate to a point of no return?\\nread this log entry by our head of non-fiction, CLARA C.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star46.png\",\"x\":62,\"y\":35},{\"title\":\"Media Recommendations\",\"theme\":\"Literature\",\"date\":\"2026-03-22\",\"author\":\"@em.is.a.rockstar\",\"link\":\"https://www.instagram.com/p/DWL2XeVj3hZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#MEDIARECS — aka, pieces of media that inspired our founder to create sol undetermined! + get the last hint to a very special announcement coming out very soon!\\n\\nLIST OF MEDIA\\n> the x files (series)\\n> stand by me (movie)\\n> don’t let the forest in (book)\\n> stranger things (series)\\n> twin peaks (series)\\n\\npost design: @em.is.a.rockstar\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star47.png\",\"x\":92,\"y\":50},{\"title\":\"The Significance of Egyptians Astronomy\",\"theme\":\"History\",\"date\":\"2026-04-10\",\"author\":\"Lee E.\",\"link\":\"https://www.instagram.com/p/DW9DNyAD4a8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#EGYPTIANASTRONOMY — the egyptians have done multitudes for us, from math to natural sciences to philosophy. now, let’s take a look how they’ve impacted us through their astronomy!\\nread this log entry by our non-fiction writer, LEE E.\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star48.png\",\"x\":15,\"y\":45},{\"title\":\"Mags and Orgs as Cryptids\",\"theme\":\"Unsolved\",\"date\":\"2026-04-21\",\"author\":\"Sol Undetermined\",\"link\":\"https://www.instagram.com/p/DXZZsLLD7qv/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#CRYPTIDS — what’s this? is sol undetermined starting a series? and it’s showcasing other mags? and its cryptid related? COMMENT FOR YOUR MAG TO BE FEATURED NEXT! like this? submit your work to us based on the theme “north star”!\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star49.png\",\"x\":55,\"y\":10},{\"title\":\"Happy Pride Month\",\"theme\":\"Psychology\",\"date\":\"2026-06-02\",\"author\":\"Penelope C.\",\"link\":\"https://www.instagram.com/p/DZBvS2uj7Un/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==\",\"caption\":\"#PRIDE — HAPPY PRIDE MONTH TO ALL! here at sol undetermined, you are seen, valued, and respected. love is love is love! post by PENELOPE ! @fountainof.pen\\n\\n☆〜（ゝ。∂）\\nhi there! you’ve reached sol undetermined, a group of teens permanently living in some weird unknown that the human mind came up with centuries ago.\\nthis project seeks to create an interdisciplinary space where all can share interests in lots and lots of vastly different areas (and showing how they all connect).\\nliterally everything: astronomy, cognitive science, political science, ethics and human rights, history, classics and mythology, literature, cryptozoology, area-51 coded stuff, and everything in between and out of the box! so this is part observatory, part myth institute and part graveyard for questions about the jersey devil and nessie.\\nso if you’ve ever looked at mars and wondered “who owns that?” or read about icarus and saw him not as foolish but as brave, then this is for you!!\\n— come as you are, and look up.\\nwelcome to the archive.\",\"imageName\":\"star50.png\",\"x\":38,\"y\":75}]");
}),
"[project]/src/app/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$firebaseConfig$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/firebaseConfig.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$starsData$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/starsData.json.[json].cjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
// 1. Deterministic map to prevent silent React hydration errors
const validStars = Array.isArray(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$starsData$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]) ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$starsData$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"] : [];
const INITIAL_POSTS = validStars.map((star, index)=>{
    // SAFETY NET 1: Deterministic math instead of Math.random()
    const fallbackX = 10 + index * 17 % 80;
    const fallbackY = 10 + index * 23 % 80;
    const safeX = star.x !== undefined ? `${star.x}%` : `${fallbackX}%`;
    const safeY = star.y !== undefined ? `${star.y}%` : `${fallbackY}%`;
    const safeTopic = star.theme ? star.theme.trim() : "Unknown";
    return {
        id: `local-${index + 1}`,
        title: star.title || "Unknown Record",
        author: star.author || "Archive Admin",
        date: star.date || "Unknown Date",
        topic: safeTopic,
        galaxyX: safeX,
        galaxyY: safeY,
        topicX: safeX,
        topicY: safeY,
        instagramLink: star.link || "#",
        localImageUrl: star.imageName ? `/${star.imageName}` : null,
        localCaption: star.caption || ""
    };
});
const TOPICS_LIST = [
    'Astronomy',
    'Mythology',
    'Law & Justice',
    'History',
    'Literature',
    'Politics',
    'Unsolved',
    'Sciences & Medicine',
    'Technology',
    'Psychology',
    'Community',
    'Philosophy & Ethics',
    'Cryptozoology'
];
const CUSTOM_CONSTELLATION_BLUEPRINT = [
    {
        x: '15%',
        y: '25%'
    },
    {
        x: '55%',
        y: '15%'
    },
    {
        x: '18%',
        y: '38%'
    },
    {
        x: '72%',
        y: '22%'
    },
    {
        x: '22%',
        y: '50%'
    },
    {
        x: '85%',
        y: '18%'
    },
    {
        x: '35%',
        y: '20%'
    },
    {
        x: '62%',
        y: '35%'
    },
    {
        x: '42%',
        y: '28%'
    },
    {
        x: '78%',
        y: '40%'
    },
    {
        x: '50%',
        y: '25%'
    },
    {
        x: '88%',
        y: '30%'
    },
    {
        x: '65%',
        y: '40%'
    },
    {
        x: '12%',
        y: '60%'
    },
    {
        x: '75%',
        y: '45%'
    },
    {
        x: '28%',
        y: '55%'
    },
    {
        x: '82%',
        y: '35%'
    },
    {
        x: '40%',
        y: '48%'
    },
    {
        x: '30%',
        y: '70%'
    },
    {
        x: '68%',
        y: '52%'
    },
    {
        x: '40%',
        y: '75%'
    },
    {
        x: '82%',
        y: '58%'
    },
    {
        x: '50%',
        y: '80%'
    },
    {
        x: '15%',
        y: '82%'
    },
    {
        x: '70%',
        y: '65%'
    },
    {
        x: '32%',
        y: '85%'
    },
    {
        x: '80%',
        y: '70%'
    },
    {
        x: '58%',
        y: '72%'
    },
    {
        x: '88%',
        y: '60%'
    },
    {
        x: '48%',
        y: '60%'
    },
    {
        x: '20%',
        y: '15%'
    },
    {
        x: '60%',
        y: '28%'
    },
    {
        x: '10%',
        y: '35%'
    },
    {
        x: '92%',
        y: '12%'
    },
    {
        x: '30%',
        y: '38%'
    },
    {
        x: '67%',
        y: '18%'
    },
    {
        x: '52%',
        y: '42%'
    },
    {
        x: '25%',
        y: '48%'
    },
    {
        x: '90%',
        y: '48%'
    },
    {
        x: '15%',
        y: '52%'
    },
    {
        x: '73%',
        y: '58%'
    },
    {
        x: '38%',
        y: '62%'
    },
    {
        x: '84%',
        y: '78%'
    },
    {
        x: '63%',
        y: '65%'
    },
    {
        x: '22%',
        y: '72%'
    },
    {
        x: '77%',
        y: '85%'
    },
    {
        x: '45%',
        y: '88%'
    },
    {
        x: '12%',
        y: '90%'
    },
    {
        x: '50%',
        y: '12%'
    },
    {
        x: '35%',
        y: '30%'
    },
    {
        x: '58%',
        y: '48%'
    },
    {
        x: '28%',
        y: '22%'
    },
    {
        x: '80%',
        y: '25%'
    },
    {
        x: '42%',
        y: '18%'
    },
    {
        x: '70%',
        y: '32%'
    },
    {
        x: '18%',
        y: '65%'
    },
    {
        x: '85%',
        y: '65%'
    },
    {
        x: '35%',
        y: '78%'
    },
    {
        x: '62%',
        y: '82%'
    },
    {
        x: '55%',
        y: '92%'
    }
];
function Home() {
    const [isAdminUnlocked, setIsAdminUnlocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cannonTopic, setCannonTopic] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('History');
    const [cannonTitle, setCannonTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cannonSourceUrl, setCannonSourceUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cannonImageUrl, setCannonImageUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cannonCaption, setCannonCaption] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [blueprintIndex, setBlueprintIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [posts, setPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(INITIAL_POSTS);
    const [hoveredPost, setHoveredPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedPost, setSelectedPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeTopic, setActiveTopic] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const activePosts = posts.filter((post)=>post.topic === activeTopic);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleSecretLogin = (e)=>{
            if (e.key.toLowerCase() === 's' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                if (isAdminUnlocked) {
                    setIsAdminUnlocked(false);
                    return;
                }
                const password = window.prompt("RESTRICTED: Enter Archive Admin Key.");
                if (password === "s0L-uNdeterm1ed#") {
                    setIsAdminUnlocked(true);
                } else if (password !== null) {
                    alert("Access Denied. Archival tools remain locked.");
                }
            }
        };
        window.addEventListener('keydown', handleSecretLogin);
        return ()=>window.removeEventListener('keydown', handleSecretLogin);
    }, [
        isAdminUnlocked
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchCloudStars = async ()=>{
            try {
                const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$firebaseConfig$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], "stars"));
                const cloudStars = querySnapshot.docs.map((doc)=>({
                        ...doc.data(),
                        id: doc.id
                    }));
                setPosts([
                    ...INITIAL_POSTS,
                    ...cloudStars
                ]);
                if (cloudStars.length > 0) {
                    setBlueprintIndex(cloudStars.length);
                }
            } catch (error) {
                console.error("Error fetching from Firebase:", error);
            }
        };
        fetchCloudStars();
    }, []);
    const fireCannon = async ()=>{
        if (!cannonSourceUrl || !cannonImageUrl) {
            alert("Requires both a Destination Link and an Image URL!");
            return;
        }
        let coords;
        if (blueprintIndex < CUSTOM_CONSTELLATION_BLUEPRINT.length) {
            coords = CUSTOM_CONSTELLATION_BLUEPRINT[blueprintIndex];
        } else {
            const dynamicX = Math.floor(Math.random() * 80 + 10) + '%';
            const dynamicY = Math.floor(Math.random() * 80 + 10) + '%';
            coords = {
                x: dynamicX,
                y: dynamicY
            };
        }
        const newArchiveStar = {
            title: cannonTitle.trim() || `Archived Discovery #${blueprintIndex + 1}`,
            author: "Archive Admin",
            date: "2026 ERA",
            topic: cannonTopic,
            galaxyX: coords.x,
            galaxyY: coords.y,
            topicX: coords.x,
            topicY: coords.y,
            instagramLink: cannonSourceUrl.trim(),
            localImageUrl: cannonImageUrl.trim(),
            localCaption: cannonCaption.trim()
        };
        try {
            const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$firebaseConfig$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], "stars"), newArchiveStar);
            setPosts([
                ...posts,
                {
                    ...newArchiveStar,
                    id: docRef.id
                }
            ]);
            setCannonTitle('');
            setCannonSourceUrl('');
            setCannonImageUrl('');
            setCannonCaption('');
            setBlueprintIndex(blueprintIndex + 1);
        } catch (error) {
            console.error("Firebase write error:", error);
            alert(`Error saving to Firebase: ${error.message}`);
        }
    };
    const deleteStar = async (id)=>{
        if (id === 1 || id === 2) {
            alert("Cannot delete core structural architecture.");
            return;
        }
        if (!window.confirm("Are you absolutely certain you want to erase this star node permanently from the cloud database?")) {
            return;
        }
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$firebaseConfig$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["db"], "stars", id));
            setPosts(posts.filter((post)=>post.id !== id));
            setBlueprintIndex((prev)=>Math.max(0, prev - 1));
            setSelectedPost(null);
        } catch (error) {
            console.error("Firebase deletion failed:", error);
            alert(`Error purging object data: ${error.message}`);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        style: {
            backgroundColor: '#05050A',
            color: '#DEFF9A',
            minHeight: '100vh',
            display: 'flex',
            fontFamily: 'serif'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes twinkle {
          0%, 100% { box-shadow: 0 0 15px #DEFF9A, 0 0 30px rgba(222, 255, 154, 0.4); opacity: 1; }
          50% { box-shadow: 0 0 5px #DEFF9A, 0 0 10px rgba(222, 255, 154, 0.1); opacity: 0.6; }
        }
        @keyframes fadeInLine {
          from { opacity: 0; stroke-dashoffset: 100; }
          to { opacity: 0.4; stroke-dashoffset: 0; }
        }
        .orientation-shield { display: none; }
        @media (max-width: 900px) and (orientation: portrait) {
          .orientation-shield { display: flex !important; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: #05050A; z-index: 9999; flex-direction: column; justify-content: center; align-items: center; padding: 40px; text-align: center; }
          .main-archive-interface { display: none !important; }
        }
      `
            }, void 0, false, {
                fileName: "[project]/src/app/page.js",
                lineNumber: 194,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "orientation-shield",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: '1.5rem',
                            letterSpacing: '6px',
                            color: '#DEFF9A',
                            marginBottom: '20px',
                            fontWeight: 'bold'
                        },
                        children: "SOL UNDETERMINED"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 211,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: '#FFF',
                            fontSize: '1rem',
                            fontFamily: 'sans-serif',
                            opacity: 0.8
                        },
                        children: "Please rotate your device horizontally."
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.js",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "main-archive-interface",
                style: {
                    display: 'flex',
                    width: '100%',
                    minHeight: '100vh',
                    position: 'relative'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        style: {
                            flex: 1,
                            position: 'relative',
                            borderRight: '1px solid rgba(222, 255, 154, 0.1)',
                            zIndex: 10
                        },
                        children: [
                            !activeTopic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'absolute',
                                    width: '100%',
                                    textAlign: 'center',
                                    top: '40%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    pointerEvents: 'none',
                                    zIndex: 1
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            color: 'rgba(222, 255, 154, 0.12)',
                                            fontSize: '6rem',
                                            letterSpacing: '40px',
                                            fontWeight: 'bold'
                                        },
                                        children: "SOL"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 221,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            color: 'rgba(222, 255, 154, 0.12)',
                                            fontSize: '3rem',
                                            letterSpacing: '18px',
                                            marginTop: '40px'
                                        },
                                        children: "UNDETERMINED"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 222,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this),
                            activeTopic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    setActiveTopic(null);
                                },
                                style: {
                                    position: 'absolute',
                                    top: '30px',
                                    left: '30px',
                                    backgroundColor: 'rgba(5, 5, 10, 0.8)',
                                    border: '1px solid #DEFF9A',
                                    color: '#DEFF9A',
                                    padding: '8px 18px',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    fontSize: '0.8rem',
                                    letterSpacing: '2px',
                                    zIndex: 100
                                },
                                children: "← BACK TO GALAXY"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 227,
                                columnNumber: 13
                            }, this),
                            activeTopic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                style: {
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    pointerEvents: 'none',
                                    zIndex: 2
                                },
                                children: activePosts.map((post, index)=>{
                                    if (index === activePosts.length - 1) return null;
                                    const nextPost = activePosts[index + 1];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: post.topicX,
                                        y1: post.topicY,
                                        x2: nextPost.topicX,
                                        y2: nextPost.topicY,
                                        stroke: "#DEFF9A",
                                        strokeWidth: "0.75",
                                        strokeDasharray: "6 6",
                                        style: {
                                            animation: 'fadeInLine 1.5s ease-out forwards'
                                        }
                                    }, post.id, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 238,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 233,
                                columnNumber: 13
                            }, this),
                            posts.map((post)=>{
                                const isFaded = activeTopic && post.topic !== activeTopic;
                                const currentX = activeTopic ? post.topicX : post.galaxyX;
                                const currentY = activeTopic ? post.topicY : post.galaxyY;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    onMouseEnter: ()=>setHoveredPost(post),
                                    onMouseLeave: ()=>setHoveredPost(null),
                                    onClick: (e)=>{
                                        e.stopPropagation();
                                        setSelectedPost(post);
                                    },
                                    style: {
                                        position: 'absolute',
                                        top: currentY,
                                        left: currentX,
                                        width: '8px',
                                        height: '8px',
                                        backgroundColor: '#DEFF9A',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        transition: 'top 0.9s, left 0.9s, transform 0.3s, opacity 0.5s',
                                        transform: hoveredPost?.id === post.id ? 'scale(2)' : 'scale(1)',
                                        opacity: isFaded ? 0 : 1,
                                        pointerEvents: isFaded ? 'auto' : 'auto',
                                        zIndex: 5,
                                        animation: isFaded ? 'none' : `twinkle 4s ease-in-out infinite alternate`
                                    }
                                }, post.id, false, {
                                    fileName: "[project]/src/app/page.js",
                                    lineNumber: 250,
                                    columnNumber: 15
                                }, this);
                            }),
                            hoveredPost && !selectedPost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: 'absolute',
                                    top: `calc(${activeTopic ? hoveredPost.topicY : hoveredPost.galaxyY} - 70px)`,
                                    left: `calc(${activeTopic ? hoveredPost.topicX : hoveredPost.galaxyX} + 25px)`,
                                    backgroundColor: 'rgba(5, 5, 10, 0.85)',
                                    backdropFilter: 'blur(8px)',
                                    border: '1px solid rgba(222, 255, 154, 0.25)',
                                    padding: '12px 16px',
                                    borderRadius: '2px',
                                    width: '240px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.6)',
                                    pointerEvents: 'none',
                                    zIndex: 50,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            fontSize: '0.65rem',
                                            letterSpacing: '2px',
                                            color: 'rgba(222, 255, 154, 0.6)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: hoveredPost.topic ? hoveredPost.topic.toUpperCase() : "UNKNOWN"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.js",
                                                lineNumber: 270,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: hoveredPost.date
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/page.js",
                                                lineNumber: 270,
                                                columnNumber: 95
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 269,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            color: '#FFF',
                                            fontSize: '1.1rem',
                                            fontFamily: 'serif',
                                            lineHeight: '1.2'
                                        },
                                        children: hoveredPost.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 272,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 268,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        style: {
                            width: '280px',
                            padding: '60px 40px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: '24px',
                            zIndex: 1,
                            position: 'relative'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                style: {
                                    fontSize: '0.75rem',
                                    letterSpacing: '4px',
                                    color: 'rgba(222, 255, 154, 0.4)',
                                    marginBottom: '10px'
                                },
                                children: "EXPLORE ARCHIVE"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 278,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '20px',
                                    overflowY: 'auto',
                                    maxHeight: '70vh'
                                },
                                children: TOPICS_LIST.map((topic)=>{
                                    const isActive = activeTopic === topic;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActiveTopic(isActive ? null : topic),
                                        style: {
                                            background: 'none',
                                            border: 'none',
                                            color: isActive ? '#FFFFFF' : '#DEFF9A',
                                            textAlign: 'left',
                                            fontSize: '1.3rem',
                                            fontFamily: 'serif',
                                            cursor: 'pointer',
                                            transition: 'all 0.4s',
                                            opacity: isActive ? 1 : 0.45,
                                            transform: isActive ? 'translateX(8px)' : 'translateX(0px)',
                                            fontWeight: isActive ? 'bold' : 'normal'
                                        },
                                        children: topic
                                    }, topic, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 283,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 279,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 277,
                        columnNumber: 9
                    }, this),
                    selectedPost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(3, 3, 6, 0.95)',
                            backdropFilter: 'blur(12px)',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            zIndex: 100
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                backgroundColor: '#0A0E17',
                                border: '1px solid rgba(222, 255, 154, 0.15)',
                                width: '1000px',
                                height: '80vh',
                                display: 'flex',
                                overflow: 'hidden',
                                boxShadow: '0 30px 70px rgba(0,0,0,0.8)',
                                position: 'relative'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setSelectedPost(null),
                                    style: {
                                        position: 'absolute',
                                        top: '25px',
                                        right: '30px',
                                        background: 'none',
                                        border: 'none',
                                        color: 'rgba(222, 255, 154, 0.6)',
                                        fontSize: '1rem',
                                        letterSpacing: '2px',
                                        cursor: 'pointer',
                                        fontFamily: 'sans-serif',
                                        zIndex: 110
                                    },
                                    children: "CLOSE ESC //"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.js",
                                    lineNumber: 299,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: '1.2',
                                        backgroundColor: '#020205',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '30px',
                                        position: 'relative'
                                    },
                                    children: selectedPost.localImageUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: selectedPost.instagramLink || '#',
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        style: {
                                            width: '100%',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: 'pointer',
                                            position: 'relative'
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: selectedPost.localImageUrl,
                                            alt: selectedPost.title,
                                            style: {
                                                maxWidth: '100%',
                                                maxHeight: '100%',
                                                objectFit: 'contain',
                                                border: '1px solid rgba(222, 255, 154, 0.2)'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.js",
                                            lineNumber: 304,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 303,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            width: '80%',
                                            height: '80%',
                                            border: '1px dashed rgba(222, 255, 154, 0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: '0.75rem',
                                                letterSpacing: '3px',
                                                color: 'rgba(222, 255, 154, 0.3)'
                                            },
                                            children: "[ LOCAL VISUAL RECORD NOT ATTACHED ]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.js",
                                            lineNumber: 308,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 307,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.js",
                                    lineNumber: 301,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: '0.8',
                                        padding: '50px 40px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        overflowY: 'auto',
                                        borderLeft: '1px solid rgba(222, 255, 154, 0.1)',
                                        justifyContent: 'space-between'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        gap: '15px',
                                                        fontSize: '0.75rem',
                                                        letterSpacing: '3px',
                                                        color: '#DEFF9A',
                                                        marginBottom: '20px'
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: selectedPost.topic ? selectedPost.topic.toUpperCase() : "UNKNOWN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/page.js",
                                                        lineNumber: 316,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.js",
                                                    lineNumber: 315,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    style: {
                                                        color: '#FFF',
                                                        fontSize: '2rem',
                                                        fontFamily: 'serif',
                                                        lineHeight: '1.2',
                                                        marginBottom: '15px',
                                                        fontWeight: 'normal'
                                                    },
                                                    children: selectedPost.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.js",
                                                    lineNumber: 319,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        color: 'rgba(255, 255, 255, 0.85)',
                                                        fontSize: '0.95rem',
                                                        fontFamily: 'sans-serif',
                                                        lineHeight: '1.6',
                                                        whiteSpace: 'pre-line'
                                                    },
                                                    children: selectedPost.localCaption || "No narrative text compiled yet."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.js",
                                                    lineNumber: 320,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/page.js",
                                            lineNumber: 314,
                                            columnNumber: 17
                                        }, this),
                                        isAdminUnlocked && !String(selectedPost.id).startsWith('local-') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>deleteStar(selectedPost.id),
                                            style: {
                                                background: 'none',
                                                border: '1px solid #FF5555',
                                                color: '#FF5555',
                                                padding: '10px',
                                                fontSize: '0.7rem',
                                                letterSpacing: '2px',
                                                cursor: 'pointer',
                                                fontFamily: 'sans-serif',
                                                transition: 'all 0.3s',
                                                marginTop: '30px',
                                                textTransform: 'uppercase'
                                            },
                                            onMouseEnter: (e)=>{
                                                e.target.style.background = '#FF5555';
                                                e.target.style.color = '#000';
                                            },
                                            onMouseLeave: (e)=>{
                                                e.target.style.background = 'none';
                                                e.target.style.color = '#FF5555';
                                            },
                                            children: "[ // PURGE STAR FROM GALAXY ]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/page.js",
                                            lineNumber: 326,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/page.js",
                                    lineNumber: 313,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.js",
                            lineNumber: 297,
                            columnNumber: 14
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 296,
                        columnNumber: 11
                    }, this),
                    isAdminUnlocked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'fixed',
                            bottom: '25px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 100,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px',
                            backgroundColor: '#0A0E17',
                            padding: '20px',
                            borderRadius: '6px',
                            border: '1px solid #DEFF9A',
                            boxShadow: '0px 0px 35px rgba(222, 255, 154, 0.15)',
                            width: '500px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    gap: '10px',
                                    alignItems: 'center'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: '0.7rem',
                                            color: '#DEFF9A',
                                            letterSpacing: '2px',
                                            fontWeight: 'bold'
                                        },
                                        children: "TARGET SECTOR:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 344,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: cannonTopic,
                                        onChange: (e)=>setCannonTopic(e.target.value),
                                        style: {
                                            background: '#05050A',
                                            color: '#DEFF9A',
                                            border: '1px solid rgba(222, 255, 154, 0.4)',
                                            padding: '4px 8px',
                                            fontFamily: 'sans-serif',
                                            fontSize: '0.75rem',
                                            outline: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            flex: 1
                                        },
                                        children: TOPICS_LIST.map((topic)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: topic,
                                                children: topic.toUpperCase()
                                            }, topic, false, {
                                                fileName: "[project]/src/app/page.js",
                                                lineNumber: 349,
                                                columnNumber: 43
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.js",
                                        lineNumber: 345,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 343,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Star Node Name / Title...",
                                value: cannonTitle,
                                onChange: (e)=>setCannonTitle(e.target.value),
                                style: {
                                    background: '#05050A',
                                    border: '1px solid rgba(222,255,154,0.2)',
                                    padding: '8px 12px',
                                    color: '#FFF',
                                    fontSize: '0.8rem',
                                    outline: 'none',
                                    fontFamily: 'sans-serif'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 353,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Paste GitHub Image Link...",
                                value: cannonImageUrl,
                                onChange: (e)=>setCannonImageUrl(e.target.value),
                                style: {
                                    background: '#05050A',
                                    border: '1px solid rgba(222,255,154,0.2)',
                                    padding: '8px 12px',
                                    color: '#FFF',
                                    fontSize: '0.8rem',
                                    outline: 'none',
                                    fontFamily: 'sans-serif'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 367,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                placeholder: "Paste Captions / Explanatory Text Records Here...",
                                value: cannonCaption,
                                onChange: (e)=>setCannonCaption(e.target.value),
                                style: {
                                    background: '#05050A',
                                    border: '1px solid rgba(222,255,154,0.2)',
                                    padding: '8px 12px',
                                    color: '#FFF',
                                    fontSize: '0.8rem',
                                    outline: 'none',
                                    fontFamily: 'sans-serif',
                                    height: '60px',
                                    resize: 'none'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 381,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                placeholder: "Target Link Destination URL...",
                                value: cannonSourceUrl,
                                onChange: (e)=>setCannonSourceUrl(e.target.value),
                                style: {
                                    background: '#05050A',
                                    border: '1px solid rgba(222,255,154,0.2)',
                                    padding: '8px 12px',
                                    color: '#FFF',
                                    fontSize: '0.8rem',
                                    outline: 'none',
                                    fontFamily: 'sans-serif'
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 397,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: fireCannon,
                                style: {
                                    background: '#DEFF9A',
                                    color: '#05050A',
                                    border: 'none',
                                    padding: '12px',
                                    fontSize: '0.85rem',
                                    fontWeight: 'bold',
                                    letterSpacing: '2px',
                                    cursor: 'pointer',
                                    marginTop: '5px'
                                },
                                children: "FIRE CANNON & SAVE STAR"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.js",
                                lineNumber: 411,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.js",
                        lineNumber: 341,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.js",
                lineNumber: 215,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.js",
        lineNumber: 192,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1p1-899._.js.map