const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = {
  get: k => { try { return localStorage.getItem(k) } catch (e) { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} }
};

/* ---------- Text (EN / ID) ---------- */
const T = {
  en: {
    n: ["About", "Journey", "Work", "Research", "Skills", "Voices", "Contact"],
    sub: "Exploring leadership, international affairs, sustainable development, and the role of young people in shaping public life.",
    cta1: "See my work", cta2: "Get in touch", hint: "Move your cursor, or drag a finger, to turn on the spotlight.",
    aboutH: "The story behind the work",
    ab1: "It started with a dance club. In 2023 I founded my school’s dance club at SMP Negeri 2 Kota Bogor, and more than 70 students joined in the first recruitment. It showed me that people commit to something when they can see a place for themselves in it.",
    ab2: "From there the scope kept widening: a Student Council arts division, a journalism team producing podcasts and event coverage, the Child Forum of Bogor City, a West Java student council forum, and a theatre production that earned me Best Producer I.",
    ab3: "Today my questions are bigger. I research why young people drift away from politics and why “college is a scam” spreads so easily online. I follow international affairs and sustainable development, and I want to understand how youth voices can shape the decisions made about their future.",
    vals: [["Take the initiative", "Teammates describe me as someone who brings ideas forward early and follows through."], ["Plan the next step", "I prepare what comes after the current goal, so teams are never left guessing."], ["Make everyone part of it", "I want people to feel safe giving their opinion, whatever their role."]],
    jH: "My story, in chapters", jL: "Six chapters so far. Pick one, or press the arrows to move through them.",
    wH: "Projects & initiatives", wL: "The work I led, built, or joined, and what I did in each.", open: "Read more",
    ctx: "Context", role: "My role", did: "What I did", res: "Result",
    rH: "Research & writing", rL: "Questions I wanted to answer, and books that changed how I read power.",
    rdH: "Reading & fiction",
    sH: "Skills, with proof", sL: "Every skill is paired with where I used it.",
    vH: "Words from people I’ve worked with", vL: "Shared in full, in their own words.",
    cH: "Let’s talk", cL: "For admissions, scholarships, collaborations, or a conversation about international affairs and youth participation.",
    copy: "Copy email", copied: "Email copied", prev: "Previous", next: "Next", q: "The question", w: "Why it matters", a: "What it connects to", team: "Team"
  },
  id: {
    n: ["Tentang", "Perjalanan", "Karya", "Riset", "Skill", "Suara", "Kontak"],
    sub: "Menjelajahi kepemimpinan, hubungan internasional, pembangunan berkelanjutan, dan peran anak muda dalam kehidupan publik.",
    cta1: "Lihat karyaku", cta2: "Hubungi aku", hint: "Gerakkan kursor atau geser jarimu untuk menyalakan lampu sorot.",
    aboutH: "Cerita di balik karya",
    ab1: "Semuanya berawal dari klub dansa. Tahun 2023 aku mendirikan klub dansa di SMP Negeri 2 Kota Bogor, dan lebih dari 70 siswa bergabung di perekrutan pertama. Dari situ aku belajar bahwa orang berkomitmen saat mereka melihat tempat untuk dirinya.",
    ab2: "Cakupannya terus meluas: divisi seni OSIS, tim jurnalistik yang membuat podcast dan liputan acara, Forum Anak Kota Bogor, forum OSIS Jawa Barat, dan produksi teater yang membawaku meraih Best Producer I.",
    ab3: "Kini pertanyaanku makin besar. Aku meneliti mengapa anak muda menjauh dari politik dan mengapa narasi “kuliah itu scam” mudah menyebar di internet. Aku mengikuti isu hubungan internasional dan pembangunan berkelanjutan, dan ingin memahami bagaimana suara pemuda bisa memengaruhi keputusan tentang masa depan mereka.",
    vals: [["Ambil inisiatif", "Teman-teman menyebutku orang yang membawa ide lebih awal dan menuntaskannya."], ["Siapkan langkah berikutnya", "Aku menyiapkan apa yang datang setelah tujuan saat ini, jadi tim tidak menebak-nebak."], ["Libatkan semua orang", "Aku ingin setiap orang nyaman menyampaikan pendapat, apa pun perannya."]],
    jH: "Ceritaku, dalam bab-bab", jL: "Enam bab sejauh ini. Pilih satu, atau tekan panah untuk berpindah.",
    wH: "Proyek & inisiatif", wL: "Kerja yang kupimpin, kubangun, atau kuikuti, dan peranku di dalamnya.", open: "Baca selengkapnya",
    ctx: "Konteks", role: "Peranku", did: "Yang kukerjakan", res: "Hasil",
    rH: "Riset & tulisan", rL: "Pertanyaan yang ingin kujawab, dan buku yang mengubah cara bacaku soal kekuasaan.",
    rdH: "Bacaan & fiksi",
    sH: "Skill, lengkap dengan bukti", sL: "Setiap skill kupasangkan dengan tempat aku memakainya.",
    vH: "Kata orang-orang yang pernah bekerja denganku", vL: "Ditampilkan utuh, dengan kata-kata mereka sendiri.",
    cH: "Mari ngobrol", cL: "Untuk admisi, beasiswa, kolaborasi, atau diskusi seputar hubungan internasional dan partisipasi pemuda.",
    copy: "Salin email", copied: "Email tersalin", prev: "Sebelumnya", next: "Berikutnya", q: "Pertanyaannya", w: "Kenapa penting", a: "Terhubung ke", team: "Tim"
  }
};

/* ---------- Content ---------- */
const CH = [
  { y: "2023", c: "Chapter 1 · Backstage begins", t: "I built a stage for other people", p: "At SMP Negeri 2 Kota Bogor I founded the school’s dance club, and more than 70 students signed up in the first recruitment. As Head of Arts Division and club president, I then chaired Spenda Festival 2023: planning, stage production, technical execution, and a team to keep it all moving. I also proposed folding the Class Meeting into the Performing Arts Festival, turning two separate events into one.", g: ["Founder", "Head of Arts Division", "Chairperson", "70+ members"] },
  { y: "2023", c: "Chapter 2 · A seat at the city’s table", t: "From the school stage to the city", p: "In Forum Anak Kota Bogor I joined campaigns on child participation and worked with local stakeholders on issues affecting children and youth. Around it I took on sponsorship for National Children’s Day in Bogor and served as vice chairperson of a student leadership training. This is where leading a team met speaking for a generation.", g: ["Forum Anak Kota Bogor", "Vice Chairperson, LDK", "Sponsorship"] },
  { y: "2024", c: "Chapter 3 · Finding my voice", t: "Learning to ask better questions", p: "With JUSTRA at Barakuga Student Council I produced podcasts, covered events, wrote for school publications, and learned to interview. Listening closely, then asking the next question, became a habit I carry into everything else I do.", g: ["Podcasts", "Interviews", "Event coverage", "Creative writing"] },
  { y: "2025", c: "Chapter 4 · The producer’s chair", t: "Best Producer I", p: "As producer of “Come Back Home” by Carminora Theatre at Theatre Parade: Kirai Spektrah, I led the production team and coordinated the whole event, and received the Best Producer I award. Around it I served as Treasurer of Kirai Spektrah, Head of Event Division at Nayantara, and on the PR committee of FESTOSHA Vol. II, from budgets to sponsors to media.", g: ["Producer", "Treasurer", "Head of Event Division", "PR Committee"] },
  { y: "2025", c: "Chapter 5 · Questions bigger than the stage", t: "Why do young people look away from politics?", p: "In May 2025 I joined four co-researchers to study political apathy among young people. That year I also attended the TERAS climate seminar and an SDGs awareness seminar, and began working with student leaders across West Java in Forum OSIS Jawa Barat (2025–2026). The stage was no longer the only place I wanted to make a difference.", g: ["Political apathy research", "TERAS", "SDGs seminar", "Forum OSIS Jawa Barat"] },
  { y: "2026", c: "Chapter 6 · Zooming out", t: "From Bogor to a wider world", p: "In April 2026 I co-researched the “college is a scam” narrative with Ayu Sri Melyani. I volunteer in Advocares’ youth advocacy program with participants from several countries, lead the volunteer initiative VOLUNTEEN, and support media and community partnerships for Broken Chord: The Musical. Same habits, wider room.", g: ["Advocares", "VOLUNTEEN Project Lead", "Broken Chord: The Musical", "Research"] }
];

const PJ = [
  { tag: "Stage production", t: "“Come Back Home”", s: "A theatre performance by Carminora Theatre at Theatre Parade: Kirai Spektrah, 2025.", ctx: "Theatre Parade: Kirai Spektrah (Kilau Tirai Merah Spektakuler).", role: "Producer", did: "Led the production team and coordinated the overall execution of the event.", res: "Awarded Best Producer I for outstanding leadership and management." },
  { tag: "Event leadership", t: "Spenda Festival 2023", s: "A school festival where I served as chairperson.", ctx: "SPENDAVAL, SMP Negeri 2 Kota Bogor, 2023.", role: "Chairperson, and Head of Arts Division", did: "Oversaw event planning, team coordination, stage production, and technical execution. Proposed combining the Class Meeting with the Performing Arts Festival.", res: "A new, combined format for student activities at the school." },
  { tag: "Founding", t: "School Dance Club", s: "A new club built from zero.", ctx: "SMP Negeri 2 Kota Bogor, 2023–2024.", role: "Founder and President", did: "Led member recruitment and organizational activities, and built a creative, collaborative space for performing arts.", res: "More than 70 active members in the initial recruitment period." },
  { tag: "Youth advocacy", t: "Forum Anak Kota Bogor", s: "The Child Forum of Bogor City, 2023.", ctx: "City-level programs promoting child participation.", role: "Member", did: "Took part in advocacy initiatives and social campaigns, and worked with local stakeholders on issues affecting children and youth." },
  { tag: "Media", t: "JUSTRA", s: "Journalism & Literature at Barakuga Student Council.", ctx: "2024–2025.", role: "Member", did: "Produced podcasts, event coverage, and school publications. Conducted interviews and contributed to literacy and creative writing initiatives." },
  { tag: "Volunteering", t: "VOLUNTEEN", s: "A youth volunteer initiative (@volunteen), 2026. I support planning, coordination, and implementation with a team that wants real community impact.", ctx: "Youth volunteer program.", role: "Project Lead", did: "Supporting project planning, coordination, and implementation, and working with the team toward program objectives and community impact." }
];

const RS = [
  { d: "May 2025", t: "Political Apathy among Young People", team: ["Saif Kenzie Ramadhan", "Raditya Prasetio", "Yumna Mumtaz", "Keysia Aulia"],
    q: "Why do so many young people feel that politics is not their business, even when the decisions being made will shape their lives?",
    w: "Democracies run on participation. When a generation steps back, choices about its future get made without it, and the gap between citizens and institutions grows.",
    a: "Youth participation, public affairs, and how institutions earn trust. It is the thread that links my student organizing to the questions I want to study next." },
  { d: "April 2026", t: "The “College Is a Scam” Narrative on Social Media: A Critical Analysis of Young People’s Perceptions of Higher Education", team: ["Ayu Sri Melyani"],
    q: "Why does the idea that college is a scam spread so easily online, and what does it do to how young people see higher education?",
    w: "Education decisions shape whole lives. When a viral narrative competes with evidence, it can quietly change what young people believe is worth pursuing.",
    a: "Media literacy and critical thinking. It asked me to look at social media as a platform, as a tool of persuasion, and as a mirror of how young people feel about their futures." }
];

const RD = [
  { tag: "Book review", t: "Revolusi yang Mengkhianati Kebebasan", s: "A review of Animal Farm by George Orwell (Bentang Pustaka, 2016, translated by Bakdi Soemanto, 148 pages).", ctx: "Structured as identity, orientation, synopsis, analysis, and evaluation.", did: "I read the fable as a story about power: Napoleon and Snowball show how a struggle for control can destroy a movement’s original goal, Boxer stands for ordinary people who get used, and Squealer shows how propaganda keeps people loyal to those in charge.", res: "My evaluation: the book’s strength is its short, clear, symbolic style. Its weakness is that some symbols are hard to catch without the historical and political background." },
  { tag: "Book review", t: "Madilog", s: "A review of Tan Malaka’s Madilog (written 1942–1943, first published 1951).", ctx: "Structured as identity, introduction, content, strengths, weaknesses, and conclusion.", did: "I explain Madilog as three tools for thinking: Materialisme (understand the world through facts you can observe), Dialektika (see change and contradiction, and avoid rushing to conclusions), and Logika (reason step by step, from cause to effect). Tan Malaka’s point is that a society advances through independent thinking, not only through physical development.", res: "My verdict: its strength is that it pushes readers to question information instead of accepting it raw, which still matters in an age of hoaxes and disinformation. Its weakness is difficulty, since philosophical terms and long explanations can lose beginners. The idea I value most is that independence should not stop at freedom from colonial rule. It must also mean freedom of thought, the courage to question, and the independent use of reason." },
  { tag: "Short story", t: "Keris Baswara", s: "A mystery in Indonesian about Mona, her best friend Gerry, a strange library book, and a grandmother who has not visited in years.", ctx: "Creative writing. It opens in a poetic voice: <em>“Tarikh dua ribu lima, birama bahagia gaduh bercengkerama.”</em>", did: "Mona, a girl from a family of cake-shop owners, hears whispers that her family hides something mystical. When her grandmother arrives, the girls’ days begin to unravel: a mysterious book called Keris Baswara, a riddle that Gerry has seen before, strange sounds at midnight, and a book that vanishes from Mona’s room and turns up where it should not be." }
];

const SK = {
  "Leadership": [["Team leadership", "Chaired Spenda Festival 2023 and led the production team of “Come Back Home”."], ["Organization building", "Founded the school dance club with 70+ members."], ["Budgeting", "Treasurer of Kirai Spektrah, 2025."]],
  "Advocacy": [["Youth advocacy", "Forum Anak Kota Bogor, Forum OSIS Jawa Barat, and the Advocares program."], ["Stakeholder outreach", "PR at FESTOSHA Vol. II, sponsorship for Children’s Day, partnerships for Broken Chord."]],
  "Communication": [["Public speaking and interviewing", "Interviews and event coverage at JUSTRA, in Indonesian and English."]],
  "Research": [["Surveys and interviews", "Two co-authored research projects: political apathy among young people, and the “college is a scam” narrative."], ["Synthesis", "Book reviews of Animal Farm and Madilog."]],
  "Media": [["Content creation", "Podcasts, school publications, and event coverage."], ["Creative writing", "Short story “Keris Baswara”."]],
  "Languages": [["Indonesian", "Interviews, writing, and public speaking."], ["English", "Used in the multi-country Advocares program."]]
};

const VO = [
  ["Kak Rashel Raisar Rahman", "Ketua 2 OSIS Barakuga", [
    "olrait, dari pengalaman aku sebegai ketua osis barakuga, melihat kinerja nami di divisi justra, menurutku nami punya kemampuan leadership yang baik sekali begitu juga dengan komunikasinya 😆 nilai plus lainnya untuk nami dari aku yaitu inisiatif dan berani! jujurrrrr workteam sama nami itu fun banget, karena selain inisiatif nami juga sering banget kasih insight seru yang di-up baik ke aku secara langsung maupun ke ketua lainnya.",
    "selain itu nami juga orang yang sweet (hehe- aku pernah dikasih susu coklat dan loveletter gitu di hari yang cukup melelahkan 😩 wich mean a lot.. thanku sm namii!).. //aduh aku yapping nih nami// overall, nami tipe orang yang proaktif, thoughtful dan enak banget untuk teamwork!",
    "#%!!: sebenernya aku sempet diskusiin ini sama ageung waktu kami berdua nonton ptk kelas kamu, melihat semua talent dan show yang keren banget duh #cool #salute apalagi pas tau producernya kamu… semakin yakin juga aku kalau kamu smart baik secara leadership maupun komunikasi 😉"]],
  ["Syahla Aluna Achmad", "Kirai Spektrah’s Secretary", [
    "all in sih, menurutku najmi aqillah a.k.a si nami ini punya kemampuan yang sangat mumpuni dalam leadership, communication, dan teamwork. meskipun aku baru beberapa kali ada di satu kepanitiaan atau kelompok yang sama dengan kamu, tapi dari situ aja already enough buat bikin aku sadar kalau cara kamu bekerja itu TELATEN. you know what you’re doing, tahu prioritasnya di mana, dan tahu gimana caranya bikin semuanya tetap berjalan dengan terarah gitu, lhooo. menurutku, kamu itu tipikal orang yang organized dan punya direction yang jelas. jadi sebelum melangkah satu kali, kamu udah tahu tujuan yang ingin dicapai. dan bahkan setelah satu tujuan selesai, you already prepare the next step ahead. itu yang menurutku jadi salah satu nilai tambah terbesar dari diri kamu siiih.",
    "dari segi komunikasi juga, kamu termasuk orang yang enak diajak kerja bareeeeng. easy to understand lah pokoknya. cara kamu nyampein sesuatu tuh jelas, sreg di aku, dan ngga bikin orang lain takut buat kasih pendapat. you also don’t give off the energy of someone who wants to do everything alone. instead, kamu tetap menghargai pendapat orang lain dan bikin teman-teman lain merasa dilibatkan. pokoknya, menurutku kamu teh udah pasti akan jadi seorang leader yang nantinya bisa membawa banyak orang berkembang bersama-samaaaa :]"]],
  ["Rakha Syaftha Perdana", "Carminora’s Member", [
    "so far, selama kita kerja bareng dalam satu projek baik itu kecil atau pun besar, baik itu kerja kelompok sampe projek untuk satu kelas gua rasa u're good enough at all the aspect u've said, dari leadership sebagai pimpinan dimana lu mastiin keadaan gua waktu itu, ketika lu juga nerima dan paham sama alasan alasan gua ketika gua gabisa ngelakuin suatu hal saat projek (ini harusnya masuk ke komunikasi si), pas hari h pun lu masi nyemangatin kita dan terutama gua untuk all out saat kita tampil, in my own perspective, u've given ur best for us. ga cuma sebagai pimpinan tapi ketika jadi temen sekelompok pun lu tetep bisa ngebantu dan ngusulin suatu hal, ikut andil juga dalam diskusi (mybe, wlaupun kadang slowres dan bahkan gabisa dihubungin wktu itu karena gapunya hp buakakak) jadi menurut gua dari semua aspek yg lu sebutin u're good at it.",
    "untuk gimana kerja bareng lu si it went well, gaada halangan, gaperna ada rasa kesel atau apapun sama sekali dari diri gua pribadi terhadap semua keputusan yang lu buat, karena gua juga bakal nyampein hal yang gua omongin dan lu mau ngedengerin itu, kalaupun emang ga terealisasikan gua rasa karena itu ga cocok dan gua tau itu adalah yang terbaik karena gua emang percaya sama decision yang lu buat. it was a fun ride ketika ngedeskripsiin projek teater, dan menurut gua lu adalah tipe orang yang mentingin orang lain dulu sebelum mentingin diri lu sendiri jadi ya gitu deh"]],
  ["Elfira Rahmah Khairunnisa", "Barakuga’s Member", [
    "kamu itu leadershipnya ada banget, komunikasinya baguss, wawasan kamu yang luas & public speaking yang waww terlebih keberanian yg kamu punya buat nyoba hal yang baru itu jujur bikin aku terkesan. kerja bareng kamu tuh enak karna kamu orang yg bertanggung jawab, suportif juga dan bisa bikin suasana cair dan nyambung gitu sama semua orang walaupun kepribadian kamu sebenernya \"introvert\" kan? jugaa kamu juga cukup peka sama keadaan sekitar 🫰🏻"]],
  ["Tiara Dwi Haryanti", "Carminora’s Member", [
    "Dari pengalaman kita kerja bareng, gada salah satu antara leadership ataupun komunikasi yang menonjol, karnaaaa lo di semuanya menurut gue udah perfect banget, semuanya tertata dan jelas, semuanya jadi lebih mudah buat anggota pas lu jadi leader. Ga satu ataupun dua masalah yang dateng juga kan, dan dalam semua kondisi itu lo selalu bisa menengahi permasalahan drngan sangaastttt baikssss😻😘 bahkan gue suka bgt pas lo jadi pimpro karna enak banget sih yuyurrrrr selalu di reminder apalagi sama hal hal yang rentan di lupain, semua rencana terstruktur, sabar bgt jadi bu ketu hebat deh pokoknya toppp bahkan sampe jafi pimpinan produksi terbaiksss kaaan, dan emg pantas banget dapat itu.",
    "Menurut gue, nami tipe orang yang amat sangat 3x bisa untuk di ajak kerja sama, karna bisa untuk di ajak diskusi tanpa adanya rasa ga terima atau merasa di gurui (?) intinya enak banget kalo sekelompok atau pun kerja sama bareng nami, punya pemikiran yang kritisss dan ga cuma ikut ikutan pendapat orang lain👍🏻"]]
];

/* ---------- State & helpers ---------- */
const V = { lang: store.get("lang") === "id" ? "id" : "en", ch: 0, sk: "Leadership" };
const L = () => T[V.lang];
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800) }

/* ---------- Render ---------- */
function renderStatic() {
  const l = L();
  document.documentElement.lang = V.lang;
  $("#lang").textContent = V.lang === "en" ? "ID" : "EN";
  $$("[data-i]").forEach(e => { if (l[e.dataset.i] !== undefined) e.textContent = l[e.dataset.i] });
  const ids = ["about", "journey", "work", "research", "skills", "voices", "contact"];
  $("#links").innerHTML = ids.map((x, i) => `<a href="#${x}" data-s="${x}">${l.n[i]}</a>`).join("");
  $("#vals").innerHTML = l.vals.map(v => `<div class="card"><b>${v[0]}</b><span>${v[1]}</span></div>`).join("");
  $("#projs").innerHTML = PJ.map((p, i) => `<button class="card proj" data-p="${i}"><small>${p.tag}</small><h3>${p.t}</h3><p>${p.s}</p><em>${l.open} →</em></button>`).join("");
  $("#rs").innerHTML = RS.map(r => `<article class="card"><div class="meta"><span class="chip">${r.d}</span><b>${l.team}:</b>${r.team.map(n => `<span class="chip">${n}</span>`).join("")}</div><h3>${r.t}</h3><div class="blk"><div><h4>${l.q}</h4><p>${r.q}</p></div><div><h4>${l.w}</h4><p>${r.w}</p></div><div><h4>${l.a}</h4><p>${r.a}</p></div></div></article>`).join("");
  $("#rd").innerHTML = RD.map((p, i) => `<button class="card proj" data-r="${i}"><small>${p.tag}</small><h3>${p.t}</h3><p>${p.s}</p>${p.did ? `<em>${l.open} →</em>` : ""}</button>`).join("");
  $("#vs").innerHTML = VO.map(v => `<figure class="card q">${v[2].map(p => `<p>${esc(p)}</p>`).join("")}<div class="who2"><span class="av">${v[0].replace("Kak ", "")[0]}</span><div><b>${v[0]}</b><small>${v[1]}</small></div></div></figure>`).join("");
  $("#track").innerHTML = [..."12"].map(() => ["Leadership", "International Affairs", "Youth Advocacy", "Journalism", "Stage Production", "Sustainable Development", "Public Affairs", "Social Humanities"].map(k => `<span>${k}</span>`).join("")).join("");
  renderStory(); renderSkills();
}
function renderStory() {
  const l = L();
  $("#chapters").innerHTML = CH.map((c, i) => `<button class="ch" role="tab" aria-selected="${i === V.ch}" data-ch="${i}"><small>${c.y}</small><b>${c.c.split("· ")[1]}</b></button>`).join("");
  const c = CH[V.ch];
  $("#panel").innerHTML = `<div class="yr" aria-hidden="true">${c.y}</div><div class="cl">${c.c.split(" · ")[0]}</div><h3>${c.t}</h3><p>${c.p}</p><div class="tags">${c.g.map(g => `<span>${g}</span>`).join("")}</div><div class="pn"><button class="pill" data-go="-1" aria-label="${l.prev}">←</button><div class="bar"><i style="width:${(V.ch + 1) / CH.length * 100}%"></i></div><button class="pill" data-go="1" aria-label="${l.next}">→</button></div>`;
}
function renderSkills() {
  $("#sTabs").innerHTML = Object.keys(SK).map(k => `<button class="chip" role="tab" aria-selected="${V.sk === k}" data-k="${k}">${k}</button>`).join("");
  $("#skl").innerHTML = SK[V.sk].map(s => `<div class="sk"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
}
function openDlg(h) { $("#dlgBody").innerHTML = `<button class="x" aria-label="Close" onclick="dlg.close()">×</button>` + h; dlg.showModal() }

/* ---------- Events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const l = L();
  const f = (h, v) => v ? `<h4>${h}</h4><p>${v}</p>` : "";
  if (b.id === "lang") { V.lang = V.lang === "en" ? "id" : "en"; store.set("lang", V.lang); renderStatic() }
  else if (b.id === "theme") { const r = document.documentElement, n = r.dataset.theme === "light" ? "dark" : "light"; r.dataset.theme = n; store.set("theme", n) }
  else if (b.id === "copy") { (navigator.clipboard ? navigator.clipboard.writeText("najmiaqiilah07@gmail.com") : Promise.reject()).then(() => toast(l.copied), () => toast("najmiaqiilah07@gmail.com")) }
  else if (b.dataset.ch !== undefined) { V.ch = +b.dataset.ch; renderStory() }
  else if (b.dataset.go) { V.ch = (V.ch + +b.dataset.go + CH.length) % CH.length; renderStory() }
  else if (b.dataset.k) { V.sk = b.dataset.k; renderSkills() }
  else if (b.dataset.p) { const p = PJ[b.dataset.p]; openDlg(`<small style="color:var(--b);font-weight:700">${p.tag}</small><h3>${p.t}</h3>` + f(l.ctx, p.ctx) + f(l.role, p.role) + f(l.did, p.did) + f(l.res, p.res)) }
  else if (b.dataset.r) { const p = RD[b.dataset.r]; if (p.did) openDlg(`<small style="color:var(--b);font-weight:700">${p.tag}</small><h3>${p.t}</h3><p>${p.s}</p>` + f(l.ctx, p.ctx) + f(l.did, p.did) + f(l.res, p.res)) }
});
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close() });
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea,select,dialog")) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    const r = $("#journey").getBoundingClientRect();
    if (r.top < innerHeight * .6 && r.bottom > innerHeight * .3) { V.ch = (V.ch + (e.key === "ArrowRight" ? 1 : -1) + CH.length) % CH.length; renderStory() }
  }
});
document.addEventListener("pointermove", e => { const c = e.target.closest(".card"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px") } });

/* spotlight */
const st = $("#stage"); let touched = false;
const spot = (x, y) => { const r = st.getBoundingClientRect(); st.style.setProperty("--x", (x - r.left) + "px"); st.style.setProperty("--y", (y - r.top) + "px") };
addEventListener("pointermove", e => { touched = true; spot(e.clientX, e.clientY) });
addEventListener("touchmove", e => { touched = true; spot(e.touches[0].clientX, e.touches[0].clientY) }, { passive: true });
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  let t = 0; (function f() { if (!touched) { t += .012; const r = st.getBoundingClientRect(); st.style.setProperty("--x", (r.width * (.5 + .4 * Math.sin(t))) + "px"); st.style.setProperty("--y", (r.height * (.5 + .3 * Math.sin(t * 1.7))) + "px"); requestAnimationFrame(f) } })();
}

/* active nav link */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$(".links a").forEach(a => a.classList.toggle("on", a.dataset.s === e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => io.observe(s));

/* theme: saved choice, else system preference */
document.documentElement.dataset.theme = store.get("theme") || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark");
renderStatic();
