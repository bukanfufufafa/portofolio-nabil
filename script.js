/* ============ DATA: edit teks, link, dan gambar di sini ============ */
const SKILLS=["Unity","Godot","C#","GDScript","JavaScript","C++","Java","Python","Laravel","React.js","Node.js","Tailwind CSS","Git","Blender","Figma"];

const TOOLS=[
 {name:"Unity",img:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Official_unity_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"},
 {name:"Godot",img:"https://upload.wikimedia.org/wikipedia/commons/5/5a/Godot_logo.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original"},
 {name:"Laravel",img:"https://diengcyber.com/wp-content/uploads/2026/01/laravel-logo.png"},
 {name:"React",img:"https://mobylab.docs.crescdi.pub.ro/img/web-programming/react.png"},
 {name:"Node.js",img:"https://www.svgrepo.com/download/303360/nodejs-logo.svg"},
 {name:"Tailwind CSS",img:"https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fcdn.hashnode.com%2Fres%2Fhashnode%2Fimage%2Fupload%2Fv1704991705704%2Fj3mKi4WwO.png%3Fauto%3Dformat"},
 {name:"Git",img:"https://wp.logos-download.com/wp-content/uploads/2021/01/Git_Logo_full.png?dl"},
 {name:"Blender",img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Blender_Logo.svg/3840px-Blender_Logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail"},
 {name:"Figma",img:"https://1000logos.net/wp-content/uploads/2024/09/Figma-Logo.png"}
];

const PROJECTS=[
 {type:"game",big:true,title:"The Falling Order",tech:"Godot, GDScript",
  tag:{id:"Most Favorite Game GIMJAM 2026",en:"Most Favorite Game GIMJAM 2026"},
  img:"images/projects/falling order.png",url:"https://zenn4artz.itch.io/the-falling-order",
  desc:{id:"Game arcade puzzle: Carissa terjebak di dalam permainan Tetris dan harus meraih skor tinggi agar bisa kembali ke dunia nyata. Saya berperan sebagai UI programmer dalam tim 15 orang (Main Menu, Pause Menu, UI In-Game, Game Over).",
        en:"Arcade puzzle game: Carissa is trapped inside a Tetris world and must reach a high score to return to reality. I served as UI programmer in a 15-person team (Main Menu, Pause Menu, In-Game UI, Game Over)."}},
 {type:"game",title:"Rushour Daycare",tech:"Unity, C#",
  img:"images/projects/rushour daycare.png",url:"https://lazy-work-studio.itch.io/rushour-daycare",
  desc:{id:"Game party bergaya Overcooked: ganti popok, beri susu, ajak bermain, dan tidurkan balita. Dikerjakan sendiri untuk IGI Compfest 2025.",
        en:"Overcooked-style party game: change diapers, feed milk, play, and put toddlers to sleep. Built solo for IGI Compfest 2025."}},
 {type:"game",title:"Match Set",tech:"Unity, C#",
  img:"images/projects/match set.png",url:"https://lazy-work-studio.itch.io/match-set",
  desc:{id:"Game puzzle untuk tugas Matematika Diskrit: cocokkan tiga kartu dengan satu atribut yang sama. Dikerjakan sendiri, termasuk logika pencocokan dan generator kartu.",
        en:"Puzzle game for Discrete Mathematics: match three cards sharing one attribute. Built solo, including matching logic and card generator."}},
 {type:"game",title:"No Alarm Please",tech:"Unity, C#",
  img:"images/projects/no alarm please.png",url:"https://lazy-work-studio.itch.io/no-alarm-please",
  desc:{id:"Matikan ponsel orang-orang agar tidur mereka tidak terganggu, bisa dimainkan dua pemain dalam satu keyboard. Dikerjakan sendiri.",
        en:"Turn off people's phones so their sleep isn't disturbed, playable by two players on one keyboard. Built solo."}},
 {type:"game",title:"Surfer Escape",tech:"Unity, C#",
  img:"images/projects/surfer escape.png",url:"https://rizky13.itch.io/surfer-escape",
  desc:{id:"Game endless runner bertema selancar: hindari rintangan laut dan kumpulkan skor setinggi mungkin.",
        en:"Surfing-themed endless runner game: dodge ocean obstacles and reach the highest score."}},
 {type:"game",title:"The Cost of Bakso",tech:"Unity, C#",
  img:"images/projects/cost of bakso.png",url:"https://lazy-work-studio.itch.io/the-cost-of-bakso",
  desc:{id:"Game simulasi & aksi bertema pedagang bakso dengan tantangan manajemen waktu dan pelanggan.",
        en:"Action & simulation game about a bakso vendor featuring time and customer management challenges."}},
 {type:"game",title:"Gyro Party",tech:"Unity, C#",
  img:"https://img.itch.zone/aW1nLzMwMTU2NTE5LnBuZw==/315x250%23c/9Y7K0o.png",url:"https://lazy-work-studio.itch.io/gyro-party",
  desc:{id:"Game party seru dengan kontrol giroskop dan mini-game kompetitif bersama teman.",
        en:"Fun party game featuring gyroscope controls and competitive mini-games with friends."}},
 {type:"web",tag:{id:"Proyek klien nyata",en:"Real client project"},title:"Website Yayasan Geliyat",tech:"Laravel Blade, Node.js, Tailwind CSS",
  img:"images/projects/geliyat.png",url:"https://geliyat.or.id/",
  desc:{id:"Front-end website resmi yayasan bersama tim 8 orang: beranda, profil, bidang, kegiatan, dan berita dengan dukungan dua bahasa (ID/EN). Sudah diserahkan dan digunakan mitra.",
        en:"Official foundation front-end website with an 8-person team: home, profile, divisions, activities, and news with bilingual (ID/EN) support. Delivered and used by the partner."}},
 {type:"web",tag:{id:"Proyek klien nyata",en:"Real client project"},title:"Vermillion ERP",tech:"React.js, Laravel Blade",
  img:"images/projects/vermillion.png",url:"https://www.figma.com/proto/FukfeaPgqxeULY5qEtSmX6/Cairan-Adiktif?node-id=785-515&t=bGcYIfioxdTfsVVM-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A4&starting-point-node-id=785-515&show-proto-sidebar=1",
  desc:{id:"Modul ERP untuk peran Host dan Finance, dari front-end sampai back-end, bersama tim 4 orang. Sistem sudah digunakan mitra.",
        en:"ERP module for Host and Finance roles, from front-end to back-end, built with a 4-person team. System is actively used by the partner."}},
 {type:"web",tag:{id:"Proyek edukasi",en:"Educational project"},title:"Kabiru Blockly",tech:"JavaScript, Blockly",
  img:"images/projects/kabiru-blockly.png",url:"https://bukanfufufafa.github.io/gamifikasi-kabiru/#jenjang=sd-akhir",
  desc:{id:"Platform gamifikasi pembelajaran pemrograman visual berbasis Blockly untuk jenjang SD hingga SMP.",
        en:"Gamified visual programming learning platform powered by Blockly for elementary to middle school students."}}
];

const TIMELINE=[
 {date:"Jan 2026",kind:"org",
  title:{id:"Ketua Departemen Minat dan Bakat",en:"Head of Interest & Talent Department"},
  place:"HIMARPL 2026, UPI",
  desc:{id:"Memimpin 8 anggota dan merancang 7 program kerja, termasuk Workshop, Funmatch E-Sport, Lomba IT, Podcast, dan Komunitas RPL.",
        en:"Leading 8 members and designing 7 work programs, including Workshops, E-Sport Funmatch, IT Competition, Podcast, and RPL Community."}},
 {date:"Mei 2025",kind:"org",
  title:{id:"Ketua Pelaksana Workshop HIMARPL 2025",en:"Chief Executive of HIMARPL 2025 Workshop"},
  place:"HIMARPL, UPI",
  desc:{id:"Memimpin 37 panitia untuk workshop pemrograman dan UI/UX yang diikuti 30 peserta.",
        en:"Led 37 committee members for a programming and UI/UX workshop attended by 30 participants."}},
 {date:"Jan 2025",kind:"org",
  title:{id:"Staff Departemen Pengembangan Diri",en:"Staff of Self-Development Department"},
  place:"HIMARPL 2025, UPI",
  desc:{id:"Mendukung program pengembangan diri mahasiswa RPL, seperti workshop, konten tips dan trik, serta informasi beasiswa dan lomba.",
        en:"Supported student self-development programs, such as workshops, tips & tricks content, and scholarship/competition info."}},
 {date:"2024 - sekarang",kind:"edu",
  title:{id:"S1 Rekayasa Perangkat Lunak",en:"B.Sc. in Software Engineering"},
  place:"Universitas Pendidikan Indonesia",
  desc:{id:"IPK 3,68. Estimasi lulus 2028.",en:"GPA 3.68. Expected graduation 2028."}},
 {date:"2021 - 2024",kind:"edu",
  title:{id:"Teknik Komputer dan Jaringan",en:"Computer and Network Engineering"},
  place:"SMKS Smart Ar-Rahman",desc:{id:"",en:""}}
];

const CERTS=[
 {title:"ODWH 2025 — Ketua Divisi Logistik",note:"2025",img:"images/sertifikat-proker/one day with hima-2025-ketua divisi logistik.png"},
 {title:"Mabim RPL 2025 — Ketua Divisi Logistik",note:"2025",img:"images/sertifikat-proker/Masa-Bimbingan-RPL-2025-ketua-divisi-logistik.png"},
 {title:"Mabim RPL 2026 — Ketua Divisi Transportasi & Logistik",note:"2026",img:"images/sertifikat-proker/Masa-Bimbingan-RPL-2026-ketua-divisi-transportas-logistik.jpg"},
 {title:"Workshop HIMARPL 2025 — Ketua Pelaksana",note:"Mei 2025",img:"images/sertifikat-proker/workshop-2025-ketua-pelaksana.png"},
 {title:"Workshop HIMARPL 2026 — Steering Committee",note:"2026",img:"images/sertifikat-proker/workshop-2026-steering comittee.png"},
 {title:"Dies Natalis RPL ke-6 — Sponsor",note:"2025",img:"images/sertifikat-proker/Dies-Natalis-RPL-6-2025-sponsor.png"}
];

const AWARDS=[
 {title:"Most Favorite Game - GIMJAM 2026",note:"Februari 2026 | Ganesha Interactive Media, ITB",img:"images/sertifikat-kompetisi/most favorite-gimjam 2026.png",
  desc:{id:"Berkontribusi sebagai programmer dalam tim 15 orang lewat game The Falling Order, dan terpilih sebagai game terfavorit dari 77 game peserta.",
        en:"Contributed as a programmer in a 15-person team for The Falling Order, selected as Most Favorite Game out of 77 entries."}}
];

const ICONS={
 LinkedIn:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
 GitHub:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`,
 "itch.io":`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.283 24 5.98V4.95c-.02-.622-2.08-2.99-3.13-3.612-3.226-.135-6.64-.135-8.87-.135-2.23 0-5.644 0-8.87.135zM9.42 9.477c-.72 0-1.36.44-1.69 1.08H6.15v2.05h1.58c.33.64.97 1.08 1.69 1.08h5.16c.72 0 1.36-.44 1.69-1.08h1.58v-2.05h-1.58c-.33-.64-.97-1.08-1.69-1.08H9.42zm-6.1 1.48c-.66 0-1.2.54-1.2 1.2v6.63c0 1.66 1.34 3 3 3h13.76c1.66 0 3-1.34 3-3v-6.63c0-.66-.54-1.2-1.2-1.2-.66 0-1.2.54-1.2 1.2v6.63c0 .33-.27.6-.6.6H5.12c-.33 0-.6-.27-.6-.6v-6.63c0-.66-.54-1.2-1.2-1.2z"/></svg>`
};

const CONTACTS=[
 {label:"nabilrizky249@gmail.com",url:"mailto:nabilrizky249@gmail.com",primary:true},
 {label:"LinkedIn",url:"https://linkedin.com/in/nabil-rizky"},
 {label:"GitHub",url:"https://github.com/bukanfufufafa"},
 {label:"itch.io",url:"https://lazy-work-studio.itch.io/"}
];

const I18N={
 id:{
  "nav.profil":"Profil","nav.project":"Project","nav.pengalaman":"Pengalaman","nav.sertifikat":"Sertifikat","nav.award":"Award","nav.kontak":"Kontak",
  "hero.bio":"Saya Nabil, seorang Game Developer yang berfokus pada pemrograman dan pengembangan mekanisme permainan, dengan mengutamakan pengalaman bermain yang interaktif, fungsional, dan menarik.",
  "hero.btnProject":"Lihat project","hero.btnContact":"Hubungi saya",
  "sec.profil":"Profil","sec.project":"Project","sec.pengalaman":"Pengalaman & Pendidikan","sec.sertifikat":"Sertifikat","sec.award":"Award","sec.kontak":"Kontak",
  "profil.p1":"Saya merupakan mahasiswa S1 Rekayasa Perangkat Lunak Universitas Pendidikan Indonesia dengan fokus pada game development, khususnya programming. Saya memiliki pengalaman menggunakan Unity (C#) dan Godot (GDScript), serta menerapkan prinsip software engineering seperti arsitektur kode modular, manajemen state, dan version control menggunakan Git dalam proses pengembangan game.",
  "profil.p2":"Selain game development, saya juga memiliki pengalaman mengembangkan aplikasi web dan sistem ERP menggunakan Laravel, React.js, dan Node.js. Saya terus mengembangkan kemampuan teknis serta kolaborasi tim untuk mempersiapkan diri menghadapi tantangan dan kebutuhan pengembangan perangkat lunak di industri.",
  "facts.kampus":"Kampus","facts.kampusVal":"Universitas Pendidikan Indonesia, Rekayasa Perangkat Lunak",
  "facts.ipk":"IPK","facts.ipkVal":"3,68 (estimasi lulus 2028)",
  "facts.fokus":"Fokus","facts.fokusVal":"Gameplay dan UI programming",
  "facts.lokasi":"Lokasi","facts.lokasiVal":"Bandung, Jawa Barat",
  "project.lead":"Game yang saya buat dan proyek web untuk klien nyata.",
  "pengalaman.lead":"Perjalanan organisasi dan pendidikan saya, dari yang terbaru.",
  "sertifikat.lead":"Sertifikat dari program kerja organisasi yang saya ikuti dan pimpin. Klik gambar untuk memperbesar.",
  "award.lead":"Penghargaan dari kompetisi yang saya menangkan.",
  "kontak.lead":"Sedang membutuhkan bantuan untuk pengembangan game, website, atau sistem aplikasi? Saya sangat terbuka untuk berdiskusi dan siap membantu mewujudkan proyek Anda. Silakan hubungi saya melalui email atau kontak di bawah ini.",
  skillsPrefix:"Teknologi yang saya gunakan",
  filters:[["all","Semua"],["game","Game"],["web","Proyek web"]],
  expTabs:[["edu","Pendidikan"],["org","Organisasi"]],
  visitGame:"Mainkan di itch.io",
  visitWeb:"Lihat proyek"
 },
 en:{
  "nav.profil":"Profile","nav.project":"Projects","nav.pengalaman":"Experience","nav.sertifikat":"Certificates","nav.award":"Award","nav.kontak":"Contact",
  "hero.bio":"I am Nabil, a Game Developer focused on programming and game mechanics development, prioritizing interactive, functional, and engaging player experiences.",
  "hero.btnProject":"View projects","hero.btnContact":"Contact me",
  "sec.profil":"Profile","sec.project":"Projects","sec.pengalaman":"Experience & Education","sec.sertifikat":"Certificates","sec.award":"Award","sec.kontak":"Contact",
  "profil.p1":"As an undergraduate Software Engineering student at UPI, I apply core software engineering principles—such as modular code architecture, state management, and Git version control—to game development using Unity (C#) and Godot (GDScript), from early prototypes to competition entries.",
  "profil.p2":"Beyond games, I put software engineering practices into action by building web applications and ERP systems with Laravel, React.js, and Node.js for real clients, while honing teamwork and leadership in the student association.",
  "facts.kampus":"University","facts.kampusVal":"Universitas Pendidikan Indonesia, Software Engineering",
  "facts.ipk":"GPA","facts.ipkVal":"3.68 (expected graduation 2028)",
  "facts.fokus":"Focus","facts.fokusVal":"Gameplay and UI programming",
  "facts.lokasi":"Location","facts.lokasiVal":"Bandung, West Java",
  "project.lead":"Games I have built and web projects for real clients.",
  "pengalaman.lead":"My organizational and educational journey, from most recent.",
  "sertifikat.lead":"Certificates from organizational programs I joined and led. Click an image to enlarge.",
  "award.lead":"Awards from competitions I have won.",
  "kontak.lead":"Looking for help with a game, website, or application project? I would love the opportunity to collaborate and contribute—feel free to reach out via email or any of the channels below.",
  skillsPrefix:"Technologies I use",
  filters:[["all","All"],["game","Games"],["web","Web projects"]],
  expTabs:[["edu","Education"],["org","Organization"]],
  visitGame:"Play on itch.io",
  visitWeb:"View project"
 }
};
/* ====================== akhir DATA ====================== */

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function ph(e){e.onerror=null;const t=esc(e.alt||"Gambar").slice(0,40);
 e.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#151c1d"/><text x="400" y="310" font-family="sans-serif" font-size="28" fill="#8e9b9b" text-anchor="middle">${t}</text></svg>`);}
const im=(src,alt)=>`<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="ph(this)">`;
const $=id=>document.getElementById(id);

let lang="id",cur="all",expKind="edu";

$("foto").innerHTML=im("images/foto-profil.png","Foto Nabil");

/* Tools marquee (duplikasi 2x untuk loop mulus kiri -> kanan) */
const toolHtml=TOOLS.map(t=>`<div class="tool-item"><img src="${esc(t.img)}" alt="${esc(t.name)}" loading="lazy" onerror="this.style.display='none'"><span>${esc(t.name)}</span></div>`).join("");
$("tools-track").innerHTML=toolHtml+toolHtml;

function drawProjects(){
 const t=I18N[lang];
 $("filters").innerHTML=t.filters.map(([k,l])=>`<button data-f="${k}" aria-pressed="${k===cur}">${l}</button>`).join("");
 $("projects").innerHTML=PROJECTS.filter(p=>cur==="all"||p.type===cur).map(p=>{
  const tag=p.tag?(typeof p.tag==="object"?p.tag[lang]:p.tag):"";
  const desc=typeof p.desc==="object"?p.desc[lang]:p.desc;
  const linkLabel=p.type==="game"?t.visitGame:t.visitWeb;
  return `<article class="proj${p.big&&cur==="all"?" big":""}">
   <div class="im">${im(p.img,"Gambar "+p.title)}</div>
   <h3>${esc(p.title)}</h3>${tag?`<div class="tag">${esc(tag)}</div>`:""}<div class="meta">${esc(p.tech)}</div><p>${esc(desc)}</p>
   ${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(linkLabel)}</a>`:""}
  </article>`;
 }).join("");
 reveal();
}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){cur=b.dataset.f;drawProjects();}});

function drawTimelineData(){
 const t=I18N[lang];
 $("exp-tabs").innerHTML=t.expTabs.map(([k,l])=>`<button data-exp="${k}" aria-pressed="${k===expKind}">${l}</button>`).join("");
 const list=TIMELINE.filter(item=>item.kind===expKind);
 $("timeline").innerHTML=list.map(item=>{
  const title=typeof item.title==="object"?item.title[lang]:item.title;
  const desc=typeof item.desc==="object"?item.desc[lang]:item.desc;
  return `<li><time>${esc(item.date)}</time><div><h3>${esc(title)}</h3><div class="meta">${esc(item.place)}</div>${desc?`<p>${esc(desc)}</p>`:""}</div></li>`;
 }).join("");
 reveal();
 drawTimeline();
}
$("exp-tabs").addEventListener("click",e=>{const b=e.target.closest("[data-exp]");if(b){expKind=b.dataset.exp;drawTimelineData();}});

function drawAwards(){
 $("awards").innerHTML=AWARDS.map(a=>{
  const desc=typeof a.desc==="object"?a.desc[lang]:a.desc;
  return `<article class="award"><button class="zoom" data-img="${esc(a.img)}" data-cap="${esc(a.title)}">${im(a.img,"Sertifikat "+a.title)}</button>
   <div><h3>${esc(a.title)}</h3><div class="meta">${esc(a.note.replace(" | ",", "))}</div><p>${esc(desc)}</p></div></article>`;
 }).join("");
}

$("certs").innerHTML=CERTS.map(c=>`<button class="cert" data-img="${esc(c.img)}" data-cap="${esc(c.title)}">
 <span class="im">${im(c.img,"Sertifikat "+c.title)}</span><span class="t">${esc(c.title)}</span><small>${esc(c.note)}</small></button>`).join("");

const main=CONTACTS.find(c=>c.primary);
$("mail").href=main.url;$("mail").textContent=main.label;
$("contacts").innerHTML=CONTACTS.filter(c=>c!==main).map(c=>`<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${ICONS[c.label]||""}<span>${esc(c.label)}</span></a></li>`).join("");

function applyLang(nextLang){
 lang=nextLang;
 document.documentElement.lang=lang;
 document.querySelectorAll(".lang-switch button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 const dict=I18N[lang];
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.dataset.i18n;
  if(dict[key])el.textContent=dict[key];
 });
 $("skills").textContent=dict.skillsPrefix;
 drawProjects();
 drawTimelineData();
 drawAwards();
}
document.querySelector(".lang-switch").addEventListener("click",e=>{
 const b=e.target.closest("[data-lang]");
 if(b&&b.dataset.lang!==lang)applyLang(b.dataset.lang);
});

/* perbesar gambar sertifikat */
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-img]");if(!t)return;
 const i=$("dimg");i.onerror=function(){ph(this)};i.alt="Sertifikat "+t.dataset.cap;i.src=t.dataset.img;
 $("dcap").textContent=t.dataset.cap;$("dlg").showModal();
});
$("dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});

/* ===== animasi ===== */
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* efek typing saat pertama kali buka web */
(function startTyping(){
 const el=$("typing-role"),text=el.dataset.textId||"game developer";
 if(still){el.textContent=text;return;}
 el.classList.add("typing");
 let idx=0;
 const timer=setInterval(()=>{
  el.textContent=text.slice(0,++idx);
  if(idx>=text.length){clearInterval(timer);setTimeout(()=>el.classList.remove("typing"),1200);}
 },75);
})();

/* muncul saat di-scroll */
const io=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}));
function reveal(){document.querySelectorAll("section>h2,.proj,.tl li,.cert,.award,.facts,.contact").forEach(el=>{el.classList.add("reveal");io.observe(el);});}

/* garis progres di navigasi */
addEventListener("scroll",()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 document.querySelector("nav").style.setProperty("--p",max>0?scrollY/max:0);
},{passive:true});

/* timeline: isi garis dan sorot poin yang sedang dibaca */
function drawTimeline(){
 const tl=$("timeline"),items=[...tl.children];
 if(!items.length)return;
 const h=items[items.length-1].offsetTop,y=innerHeight*.55-tl.getBoundingClientRect().top-14;
 let n=0;items.forEach((li,i)=>{if(li.offsetTop<=y)n=i;});
 items.forEach((li,i)=>{li.classList.toggle("active",i===n);li.classList.toggle("done",li.offsetTop<=y);});
 tl.style.setProperty("--h",h+"px");
 tl.style.setProperty("--p",h?Math.min(1,Math.max(0,y/h)):0);
}
addEventListener("scroll",drawTimeline,{passive:true});
addEventListener("resize",drawTimeline);
document.fonts.ready.then(drawTimeline);

/* animasi background interaktif (partikel + bergulir + klik ripple) */
(function initBgCanvas(){
 if(still)return;
 const canvas=$("bg-canvas"),ctx=canvas.getContext("2d");
 let w=0,h=0,particles=[],ripples=[];
 function resize(){
  w=canvas.width=innerWidth;
  h=canvas.height=innerHeight;
  if(!particles.length){
   const count=Math.min(55,Math.floor((w*h)/24000));
   for(let i=0;i<count;i++){
    particles.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.6,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25});
   }
  }
 }
 resize();
 addEventListener("resize",resize);
 addEventListener("click",e=>{
  ripples.push({x:e.clientX,y:e.clientY,r:4,alpha:.55});
  for(let i=0;i<5;i++){
   const a=Math.random()*Math.PI*2,sp=Math.random()*1.5+.5;
   particles.push({x:e.clientX,y:e.clientY,r:1.5,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:70});
  }
 });
 function tick(){
  ctx.clearRect(0,0,w,h);
  const scrollOffset=(scrollY*.15)%h;
  for(let i=particles.length-1;i>=0;i--){
   const p=particles[i];
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<0)p.x=w;if(p.x>w)p.x=0;
   if(p.y<0)p.y=h;if(p.y>h)p.y=0;
   if(p.life!==undefined){p.life--;if(p.life<=0){particles.splice(i,1);continue;}}
   const py=(p.y-scrollOffset+h)%h;
   ctx.beginPath();
   ctx.arc(p.x,py,p.r,0,Math.PI*2);
   ctx.fillStyle="rgba(109,181,196,0.32)";
   ctx.fill();
  }
  for(let i=ripples.length-1;i>=0;i--){
   const rp=ripples[i];
   rp.r+=3.2;rp.alpha-=.018;
   if(rp.alpha<=0){ripples.splice(i,1);continue;}
   ctx.beginPath();
   ctx.arc(rp.x,rp.y,rp.r,0,Math.PI*2);
   ctx.strokeStyle=`rgba(109,181,196,${rp.alpha})`;
   ctx.lineWidth=1.5;
   ctx.stroke();
  }
  requestAnimationFrame(tick);
 }
 tick();
})();

/* mobile sidebar toggle */
const navEl=document.querySelector("nav"),navToggle=$("nav-toggle");
if(navToggle){
 navToggle.addEventListener("click",()=>{
  const open=navEl.classList.toggle("open");
  navToggle.setAttribute("aria-expanded",String(open));
 });
 $("nav-links").addEventListener("click",e=>{
  if(e.target.closest("a")){navEl.classList.remove("open");navToggle.setAttribute("aria-expanded","false");}
 });
}

/* suara klik */
const clickSfx=new Audio("click.wav");
clickSfx.volume=0.45;
addEventListener("click",()=>{
 try{clickSfx.currentTime=0;clickSfx.play().catch(()=>{});}catch{}
});

applyLang("id");
