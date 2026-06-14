/* =============================================================================
   ENGINE — renders the bilingual guided menu defined in content.js.
   The school does NOT need to edit this file; all content lives in content.js.
   ============================================================================= */

(function () {
  "use strict";

  // --- Element references ----------------------------------------------------
  const chatEl    = document.getElementById("chat");
  const qrEl      = document.getElementById("quickReplies");
  const navEl     = document.getElementById("navRow");
  const contactEl = document.getElementById("contactBar");
  const nameEl    = document.getElementById("schoolName");
  const statusEl  = document.getElementById("headerStatus");
  const langBtn   = document.getElementById("langToggle");

  // --- State -----------------------------------------------------------------
  let lang = (CONTENT.defaultLang === "en") ? "en" : "es";  // default Spanish
  const history = [];   // path of visited node ids, for the Back button

  // Resolve a { es, en } object (or plain string) to the current language.
  function L(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return v[lang] != null ? v[lang] : (v.es != null ? v.es : v.en);
    }
    return v;
  }

  // --- Boot ------------------------------------------------------------------
  document.title = CONTENT.school.name + " · Assistant";
  nameEl.textContent = CONTENT.school.name;
  langBtn.addEventListener("click", toggleLang);
  applyLangChrome();      // status text, toggle label, contact bar, <html lang>
  startConversation();

  function startConversation() {
    history.length = 0;
    chatEl.innerHTML = "";
    qrEl.innerHTML = "";
    navEl.innerHTML = "";
    addBubble(L(CONTENT.welcome), "in");
    goTo("main", { record: true, asChoice: false });
  }

  // --- Language --------------------------------------------------------------
  function toggleLang() {
    lang = (lang === "es") ? "en" : "es";
    applyLangChrome();
    startConversation();   // restart cleanly in the new language
  }

  // Update everything outside the chat transcript for the current language.
  function applyLangChrome() {
    document.documentElement.lang = lang;
    statusEl.textContent = L(CONTENT.ui.status);
    langBtn.textContent  = L(CONTENT.ui.langToggle);
    buildContactBar();
  }

  // --- Navigation ------------------------------------------------------------
  function goTo(id, opts) {
    opts = opts || {};
    const node = CONTENT.nodes[id];
    if (!node) { console.error("Unknown node id:", id); return; }

    if (opts.record) history.push(id);

    if (opts.asChoice && node.label) {
      addBubble(stripIcon(L(node.label)), "out");
    }

    qrEl.innerHTML = "";
    navEl.innerHTML = "";

    showTyping(function () {
      addBubble(L(node.text), "in");
      renderButtons(node);
    });
  }

  function renderButtons(node) {
    qrEl.innerHTML = "";
    navEl.innerHTML = "";

    // Media buttons (shown first) — open an in-app player overlay. Closing the
    // overlay leaves the student on this exact screen (no navigation change).
    (node.videos || []).forEach(function (vid) {
      if (!vid || !vid.youtube) { console.error("Video missing youtube id:", vid); return; }
      const btn = makeButton(L(vid.label), "qr-btn video-btn", function () {
        openVideo(vid.youtube);
      });
      qrEl.appendChild(btn);
    });

    (node.audios || []).forEach(function (aud) {
      if (!aud || !aud.src) { console.error("Audio missing src:", aud); return; }
      const btn = makeButton(L(aud.label), "qr-btn audio-btn", function () {
        openAudio(L(aud.src));   // src may be a plain string or a { es, en } object
      });
      qrEl.appendChild(btn);
    });

    (node.options || []).forEach(function (childId) {
      const child = CONTENT.nodes[childId];
      if (!child) { console.error("Unknown option id:", childId); return; }
      const btn = makeButton(L(child.label), "qr-btn", function () {
        goTo(childId, { record: true, asChoice: true });
      });
      qrEl.appendChild(btn);
    });

    // Back — only when there is somewhere to go back to.
    if (history.length > 1) {
      navEl.appendChild(makeButton(L(CONTENT.ui.back), "nav-btn", goBack));
    }
    // Main Menu — whenever we are not already on the main menu.
    if (history[history.length - 1] !== "main") {
      navEl.appendChild(makeButton(L(CONTENT.ui.mainMenu), "nav-btn", function () {
        history.length = 0;
        goTo("main", { record: true, asChoice: true });
      }));
    }
  }

  function goBack() {
    if (history.length <= 1) return;
    history.pop();                 // drop current
    const prev = history.pop();    // target (re-pushed by goTo record)
    goTo(prev, { record: true, asChoice: true });
  }

  // --- Rendering helpers -----------------------------------------------------
  function addBubble(text, dir) {
    const b = document.createElement("div");
    b.className = "bubble " + dir;
    if (dir === "in") { linkify(b, text); } else { b.textContent = text; }
    chatEl.appendChild(b);
    scrollDown();
    return b;
  }

  // Turn URLs / bare domains / emails / phone numbers into real <a> elements.
  // Built with DOM nodes (not innerHTML) so content can never inject markup.
  function linkify(el, text) {
    const re = /(https?:\/\/[^\s]+|www\.[^\s]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|[A-Za-z0-9][A-Za-z0-9.-]*\.(?:com|org|net|edu|gov)(?:\/[^\s]*)?|\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4})/g;
    const waDigits = (CONTENT.school.whatsapp || "").replace(/\D/g, "");
    let last = 0, m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));

      let token = m[0];
      let trail = "";
      const tm = token.match(/[.,!?;:)]+$/);
      if (tm) { trail = tm[0]; token = token.slice(0, -trail.length); }

      const a = document.createElement("a");
      a.className = "chat-link";
      a.textContent = token;

      const digits = token.replace(/\D/g, "");
      const isEmail = token.indexOf("@") !== -1 && token.indexOf("/") === -1;
      const isPhone = !isEmail && !/[A-Za-z]/.test(token) && digits.length >= 10;

      if (isEmail) {
        a.href = "mailto:" + token;
      } else if (isPhone) {
        if (waDigits && (waDigits === digits || waDigits.endsWith(digits))) {
          a.href = "https://wa.me/" + waDigits;
          a.target = "_blank";
          a.rel = "noopener";
        } else {
          a.href = "tel:+" + (digits.length === 10 ? "1" + digits : digits);
        }
      } else {
        a.href = /^https?:\/\//i.test(token) ? token : "https://" + token;
        a.target = "_blank";
        a.rel = "noopener";
      }
      el.appendChild(a);
      if (trail) el.appendChild(document.createTextNode(trail));
      last = m.index + m[0].length;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
  }

  function showTyping(done) {
    const t = document.createElement("div");
    t.className = "bubble in typing";
    t.innerHTML = "<span></span><span></span><span></span>";
    chatEl.appendChild(t);
    scrollDown();
    setTimeout(function () { t.remove(); done(); }, 450);
  }

  function makeButton(label, cls, onClick) {
    const b = document.createElement("button");
    b.className = cls;
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  function scrollDown() {
    requestAnimationFrame(function () { chatEl.scrollTop = chatEl.scrollHeight; });
  }

  // Remove a leading emoji/icon from a label for the echoed user bubble.
  function stripIcon(label) {
    return label.replace(/^[^\w(¿¡]+/, "").trim() || label;
  }

  // --- In-app media player ---------------------------------------------------
  // Opens video or audio in a modal overlay on top of the current screen. The
  // underlying screen is never changed, so closing returns the student to
  // exactly where they tapped. Removing the overlay stops any playback.
  function openMediaOverlay(modalEl) {
    const overlay = document.createElement("div");
    overlay.className = "media-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    const closeBtn = document.createElement("button");
    closeBtn.className = "media-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", L(CONTENT.ui.mediaClose));
    closeBtn.textContent = "✕";

    modalEl.insertBefore(closeBtn, modalEl.firstChild);
    overlay.appendChild(modalEl);
    document.body.appendChild(overlay);

    function close() {
      document.removeEventListener("keydown", onKey);
      overlay.remove();
    }
    function onKey(e) { if (e.key === "Escape") close(); }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();   // tap on the backdrop closes
    });
    document.addEventListener("keydown", onKey);
    closeBtn.focus();
  }

  // YouTube video in a responsive 16:9 frame (built with DOM nodes, no innerHTML).
  function openVideo(youtubeId) {
    const modal = document.createElement("div");
    modal.className = "media-modal video-modal";

    const frame = document.createElement("div");
    frame.className = "video-frame";

    const iframe = document.createElement("iframe");
    // Privacy-enhanced embed; autoplay is allowed because this runs from a tap.
    iframe.src = "https://www.youtube-nocookie.com/embed/" + youtubeId
               + "?rel=0&autoplay=1&playsinline=1";
    iframe.title = CONTENT.school.name + " video";
    iframe.setAttribute("allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    iframe.setAttribute("allowfullscreen", "");
    frame.appendChild(iframe);

    modal.appendChild(frame);
    openMediaOverlay(modal);
  }

  // Audio file with native controls (same overlay + close behavior as video).
  function openAudio(src) {
    const modal = document.createElement("div");
    modal.className = "media-modal audio-modal";

    const card = document.createElement("div");
    card.className = "audio-card";

    const icon = document.createElement("div");
    icon.className = "audio-icon";
    icon.textContent = "🎧";

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.autoplay = true;
    audio.preload = "auto";
    audio.src = src;

    card.appendChild(icon);
    card.appendChild(audio);
    modal.appendChild(card);
    openMediaOverlay(modal);
  }

  // --- Contact bar (Call / Email / WhatsApp / Directions / Website) ----------
  function buildContactBar() {
    const s = CONTENT.school;
    const c = CONTENT.ui.contact;
    contactEl.innerHTML = "";
    const items = [
      { ic: "📞", text: L(c.call),       href: "tel:" + s.phone },
      { ic: "✉️", text: L(c.email),      href: "mailto:" + s.email
          + "?subject=" + encodeURIComponent(L(CONTENT.ui.emailSubject) + s.name) }
    ];
    // WhatsApp is optional — only shown when the school has a WhatsApp number.
    if (s.whatsapp) {
      items.push({ ic: "💬", text: L(c.whatsapp), href: "https://wa.me/" + s.whatsapp
          + "?text=" + encodeURIComponent(L(CONTENT.ui.waText) + s.name + ".") });
    }
    items.push({ ic: "📍", text: L(c.directions), href: s.mapsUrl });
    if (s.website) {
      items.push({ ic: "🌐", text: L(c.website), href: s.website });
    }
    items.forEach(function (it) {
      const a = document.createElement("a");
      a.href = it.href;
      if (it.text !== L(c.call)) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = '<span class="ic">' + it.ic + "</span>";
      a.appendChild(document.createTextNode(it.text));
      contactEl.appendChild(a);
    });
  }

})();
