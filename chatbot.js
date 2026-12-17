(function () {
  const toggleBtn = document.getElementById("skuChatToggle");
  const closeBtn = document.getElementById("skuChatClose");
  const chatWindow = document.getElementById("skuChatWindow");
  const langSelect = document.getElementById("skuBotLang");
  const messagesBox = document.getElementById("skuMessages");
  const chipsBox = document.getElementById("skuChips");
  const chatForm = document.getElementById("skuChatForm");
  const chatInput = document.getElementById("skuChatInput");
  const tabAi = document.getElementById("skuTabAi");
  const tabHuman = document.getElementById("skuTabHuman");
  const aiPanel = document.getElementById("skuAiPanel");
  const humanPanel = document.getElementById("skuHumanPanel");
  const humanContent = document.getElementById("skuHumanContent");

  if (!toggleBtn || !chatWindow) return;

  let lang = "en";
  let greeted = false;

  const COPY = {
    en: {
      fab: "Ask SkillUp",
      title: "SkillUp Assistant",
      subtitle: "AI & Real Person Support",
      aiTab: "AI Assistant",
      humanTab: "Real Person Support",
      placeholder: "Ask about bootcamps, fees, Bole campus...",
      greeting: "Hey! Welcome to SkillUp Academy. Ask about bootcamps, pricing, dashboard, or Bole campus.",
      chips: ["Bootcamps", "Fees & payment", "Bole campus", "Dashboard"],
      humanTitle: "Talk to a Real Person",
      humanDesc: "Connect with SkillUp admissions & student support (admissions@skillupacademy.et · +251 911 00 22 44).",
      emailBtn: "Email Admissions",
      callBtn: "Call +251 911 00 22 44",
      mapBtn: "Bole Campus Directions",
      notePlaceholder: "Write a message for our human support team...",
      sendBtn: "Send to Human Support"
    },
    am: {
      fab: "SkillUp ይጠይቁ",
      title: "የSkillUp ረዳት",
      subtitle: "AI እና የሰው ድጋፍ",
      aiTab: "AI ረዳት",
      humanTab: "የሰው ድጋፍ (Human)",
      placeholder: "ስለ ኮርሶች፣ ክፍያ፣ ቦሌ ካምፓስ ይጠይቁ...",
      greeting: "ሰላም! ወደ SkillUp Academy እንኳን በደህና መጡ። ስለ ቡትካምፕ፣ ክፍያ ወይም ቦሌ ካምፓስ ይጠይቁኝ።",
      chips: ["ኮርሶች", "ክፍያ እና ዋጋ", "ቦሌ ካምፓስ", "ዳሽቦርድ"],
      humanTitle: "ከሰው ጋር ይነጋገሩ",
      humanDesc: "የተማሪዎች ድጋፍን ያግኙ (admissions@skillupacademy.et · +251 911 00 22 44)።",
      emailBtn: "ኢሜይል ይላኩ",
      callBtn: "ይደውሉ +251 911 00 22 44",
      mapBtn: "የቦሌ ካምፓስ አቅጣጫ",
      notePlaceholder: "ለድጋፍ ቡድን መልዕክት ይጻፉ...",
      sendBtn: "ወደ ድጋፍ ቡድን ላክ"
    },
    om: {
      fab: "SkillUp Gaafadhu",
      title: "Gargaaraa SkillUp",
      subtitle: "Deeggarsa AI fi Namaa",
      aiTab: "Gargaaraa AI",
      humanTab: "Deeggarsa Namaa",
      placeholder: "Waa'ee koorsii, kaffaltii, kaampaasii Bole gaafadhu...",
      greeting: "Akkam! Baga gara SkillUp Academy nagaan dhuftan. Waa'ee bootcamp, kaffaltii ykn Bole na gaafadhaa.",
      chips: ["Koorsiiwwan", "Kaffaltii", "Kaampaasii Bole", "Dashboard"],
      humanTitle: "Nama Waliin Dubbadhaa",
      humanDesc: "Garee deeggarsa SkillUp qunnamaa (admissions@skillupacademy.et · +251 911 00 22 44).",
      emailBtn: "Imeelii Ergi",
      callBtn: "Bilbili +251 911 00 22 44",
      mapBtn: "Qajeelcha Kaampaasii Bole",
      notePlaceholder: "Ergaa garee deeggarsaaf barreessaa...",
      sendBtn: "Garee Deeggarsaaf Ergi"
    }
  };

  function replyFor(raw, currentLang) {
    const q = raw.toLowerCase().trim();

    if (/\b(hi|hey|hello)\b/.test(q) || q.includes("ሰላም") || q.includes("akkam")) {
      if (currentLang === "am") return "ሰላም! እንዴት ልረዳዎት እችላለሁ? ስለ ኮርሶች፣ ክፍያ ወይም ዳሽቦርድ ይጠይቁኝ።";
      if (currentLang === "om") return "Akkam jirtu! Akkamitti isin gargaaruu danda'a? Waa'ee koorsii, kaffaltii ykn dashboard gaafadhaa.";
      return "Hey! How can I help you today? Ask about bootcamps, tuition, dashboard, or our Bole campus.";
    }

    if (q.includes("course") || q.includes("bootcamp") || q.includes("track") || q.includes("web") || q.includes("python") || q.includes("figma") || q.includes("ኮርስ") || q.includes("koorsii")) {
      if (currentLang === "am") return "Full-Stack Web፣ Figma & UI/UX፣ Digital Growth፣ Python & AI እና Data Analytics & SQL ኮርሶች አሉን። <a href='courses.html'>ኮርሶችን ይመልከቱ</a>።";
      if (currentLang === "om") return "Full-Stack Web, Figma & UI/UX, Digital Growth, Python & AI fi Data Analytics & SQL qabna. <a href='courses.html'>Koorsiiwwan ilaalaa</a>.";
      return "We offer Full-Stack Web, Figma & UI/UX, Digital Growth, Python & AI, and Data Analytics & SQL. Visit <a href='courses.html'>Courses & Video Labs</a>.";
    }

    if (q.includes("fee") || q.includes("price") || q.includes("etb") || q.includes("birr") || q.includes("pay") || q.includes("telebirr") || q.includes("chapa") || q.includes("ክፍያ") || q.includes("ዋጋ") || q.includes("kaffaltii")) {
      if (currentLang === "am") return "የ8 ሳምንት Full-Stack Web ቡትካምፕ 3,500 ETB ነው፤ በ Telebirr፣ CBE Birr ወይም Chapa መክፈል ይችላሉ።";
      if (currentLang === "om") return "Bootcampiin Full-Stack Web torban 8 gatii 3,500 ETB qaba; Telebirr, CBE Birr ykn Chapa dhaan kaffaluu dandeessu.";
      return "Fees: Full-Stack Web 3,500 ETB, Figma &amp; UI/UX 3,000 ETB, Digital Growth 2,500 ETB, Python &amp; AI 4,000 ETB, Data Analytics &amp; SQL 3,200 ETB, React Pro 3,800 ETB. Pay via Telebirr, CBE Birr, or Chapa.";
    }

    if (q.includes("bole") || q.includes("campus") || q.includes("map") || q.includes("location") || q.includes("ቦሌ") || q.includes("ካምፓስ") || q.includes("kaampaasii")) {
      if (currentLang === "am") return "ካምፓሳችን በቦሌ ክፍለ ከተማ፣ አዲስ አበባ ይገኛል። <a href='https://www.google.com/maps/search/?api=1&query=Bole+Sub-City,+Addis+Ababa,+Ethiopia' target='_blank' rel='noopener noreferrer'>በካርታ ይመልከቱ</a>።";
      if (currentLang === "om") return "Kaampaasiin keenya Bole Sub-City, Addis Ababa keessatti argama. <a href='https://www.google.com/maps/search/?api=1&query=Bole+Sub-City,+Addis+Ababa,+Ethiopia' target='_blank' rel='noopener noreferrer'>Kaartaa irratti ilaalaa</a>.";
      return "Our campus is in Bole Sub-City, Addis Ababa. <a href='https://www.google.com/maps/search/?api=1&query=Bole+Sub-City,+Addis+Ababa,+Ethiopia' target='_blank' rel='noopener noreferrer'>Open Google Maps directions</a>.";
    }

    if (q.includes("dashboard") || q.includes("certificate") || q.includes("ዳሽቦርድ") || q.includes("ሰርተፍኬት")) {
      if (currentLang === "am") return "የተቀመጡ ኮርሶችን፣ እድገትን እና ሰርተፍኬቶችን በ <a href='dashboard.html'>Student Dashboard</a> ላይ ይመልከቱ።";
      if (currentLang === "om") return "Koorsiiwwan ol kaa'aman, guddina fi waraqaa ragaa <a href='dashboard.html'>Student Dashboard</a> irraa ilaalaa.";
      return "Track saved courses, progress, and printable certificates on the <a href='dashboard.html'>Student Dashboard</a>.";
    }

    if (q.includes("review") || q.includes("testimonial") || q.includes("feedback")) {
      return "See what students say and the featured programs on <a href='reviews.html'>Reviews</a>.";
    }

    if (q.includes("contact") || q.includes("email") || q.includes("message") || q.includes("faq")) {
      return "Send us a message or read the FAQ on the <a href='contact.html'>Contact page</a>, or use the 'Real Person Support' tab above.";
    }

    if (currentLang === "am") return "ይቅርታ፣ በደንብ አልገባኝም። ስለ ኮርሶች፣ ክፍያ ወይም ቦሌ ካምፓስ ይጠይቁኝ—ወይም 'የሰው ድጋፍ (Human)' የሚለውን ይጫኑ።";
    if (currentLang === "om") return "Dhiifama, sirriitti hin hubanne. Waa'ee koorsii, kaffaltii ykn Bole gaafadhaa—ykn 'Deeggarsa Namaa' tuqaa.";
    return "I didn't quite catch that! Ask about bootcamps, fees, or Bole campus—or switch to 'Real Person Support' above.";
  }

  function appendMsg(html, who) {
    const el = document.createElement("div");
    el.className = `sku-msg sku-msg--${who}`;
    el.innerHTML = html;
    messagesBox.appendChild(el);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function renderChips() {
    chipsBox.innerHTML = "";
    COPY[lang].chips.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sku-chip";
      btn.textContent = label;
      btn.addEventListener("click", () => sendQuery(label));
      chipsBox.appendChild(btn);
    });
  }

  function renderHumanPanel() {
    const c = COPY[lang];
    humanContent.innerHTML = `
      <h4>${c.humanTitle}</h4>
      <p>${c.humanDesc}</p>
      <div class="sku-human-actions">
        <a class="sku-human-link sku-human-link--gold" href="mailto:admissions@skillupacademy.et">${c.emailBtn}</a>
        <a class="sku-human-link sku-human-link--light" href="tel:+251911002244">${c.callBtn}</a>
        <a class="sku-human-link sku-human-link--light" href="https://www.google.com/maps/search/?api=1&query=Bole+Sub-City,+Addis+Ababa,+Ethiopia" target="_blank" rel="noopener noreferrer">${c.mapBtn}</a>
      </div>
      <form class="sku-human-form" id="skuHumanForm">
        <textarea id="skuHumanMsg" placeholder="${c.notePlaceholder}" required></textarea>
        <button type="submit" class="sku-human-link sku-human-link--gold" style="border:none;cursor:pointer;">${c.sendBtn}</button>
      </form>
    `;

    const form = document.getElementById("skuHumanForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const body = document.getElementById("skuHumanMsg").value.trim();
        if (!body) return;
        window.location.href = `mailto:admissions@skillupacademy.et?subject=${encodeURIComponent("SkillUp Student Support")}&body=${encodeURIComponent(body)}`;
        document.getElementById("skuHumanMsg").value = "";
      });
    }
  }

  function applyLang(nextLang, postGreeting) {
    lang = nextLang;
    const c = COPY[lang];
    document.getElementById("skuFabLabel").textContent = c.fab;
    document.getElementById("skuChatTitle").textContent = c.title;
    document.getElementById("skuChatSubtitle").textContent = c.subtitle;
    tabAi.textContent = c.aiTab;
    tabHuman.textContent = c.humanTab;
    chatInput.placeholder = c.placeholder;
    renderChips();
    renderHumanPanel();
    if (postGreeting) appendMsg(c.greeting, "bot");
  }

  function sendQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMsg(clean.replace(/</g, "&lt;").replace(/>/g, "&gt;"), "user");
    const ans = replyFor(clean, lang);
    setTimeout(() => appendMsg(ans, "bot"), 180);
  }

  toggleBtn.addEventListener("click", () => {
    const open = chatWindow.hasAttribute("hidden");
    if (open) {
      chatWindow.removeAttribute("hidden");
      toggleBtn.setAttribute("aria-expanded", "true");
      if (!greeted) {
        appendMsg(COPY[lang].greeting, "bot");
        greeted = true;
      }
      chatInput.focus();
    } else {
      chatWindow.setAttribute("hidden", "");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  closeBtn.addEventListener("click", () => {
    chatWindow.setAttribute("hidden", "");
    toggleBtn.setAttribute("aria-expanded", "false");
  });

  langSelect.addEventListener("change", (e) => {
    applyLang(e.target.value, true);
    greeted = true;
  });

  tabAi.addEventListener("click", () => {
    tabAi.classList.add("is-active");
    tabHuman.classList.remove("is-active");
    aiPanel.removeAttribute("hidden");
    humanPanel.setAttribute("hidden", "");
  });

  tabHuman.addEventListener("click", () => {
    tabHuman.classList.add("is-active");
    tabAi.classList.remove("is-active");
    humanPanel.removeAttribute("hidden");
    aiPanel.setAttribute("hidden", "");
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendQuery(chatInput.value);
    chatInput.value = "";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !chatWindow.hasAttribute("hidden")) {
      chatWindow.setAttribute("hidden", "");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.focus();
    }
  });

  applyLang("en", false);
})();