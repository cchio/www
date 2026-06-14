/* ============================================================
   Windows XP desktop window manager — cchio.org
   ============================================================ */
(function () {
  "use strict";

  /* ---------- tiny inline SVG icon set ---------- */
  var ICON = {
    about:
      '<svg viewBox="0 0 48 48"><circle cx="24" cy="16" r="9" fill="#ffd27f" stroke="#b9842f" stroke-width="1.5"/><path d="M7 44c0-10 8-16 17-16s17 6 17 16z" fill="#3a8ee0" stroke="#0a246a" stroke-width="1.5"/></svg>',
    public:
      '<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="30" rx="3" fill="#fff" stroke="#888" stroke-width="1.5"/><rect x="6" y="10" width="36" height="8" rx="3" fill="#2f81dc"/><path d="M14 24h20M14 30h20M14 36h13" stroke="#3a8ee0" stroke-width="2.5" stroke-linecap="round"/></svg>',
    map:
      '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#3a8ee0" stroke="#0a246a" stroke-width="1.5"/><path d="M24 6c-7 7-7 29 0 36M24 6c7 7 7 29 0 36M7 18h34M7 30h34" fill="none" stroke="#cfeafc" stroke-width="1.5"/><path d="M30 18l-3 8-8 3 3-8z" fill="#e0492a" stroke="#7a1d0c" stroke-width="1"/></svg>',
    book:
      '<svg viewBox="0 0 48 48"><path d="M8 8h14c2 0 2 2 2 3v30c0-1 0-3-2-3H8z" fill="#e98b2f" stroke="#7a4a13" stroke-width="1.5"/><path d="M40 8H26c-2 0-2 2-2 3v30c0-1 0-3 2-3h14z" fill="#f4a94c" stroke="#7a4a13" stroke-width="1.5"/><path d="M12 16h8M12 22h8M28 16h8M28 22h8" stroke="#fff" stroke-width="1.5"/></svg>',
    calendar:
      '<svg viewBox="0 0 48 48"><rect x="7" y="9" width="34" height="32" rx="2" fill="#fff" stroke="#888" stroke-width="1.5"/><rect x="7" y="9" width="34" height="9" fill="#e0492a"/><rect x="13" y="6" width="4" height="7" rx="1.5" fill="#555"/><rect x="31" y="6" width="4" height="7" rx="1.5" fill="#555"/><path d="M13 24h6v5h-6zM21 24h6v5h-6zM29 24h6v5h-6zM13 31h6v5h-6zM21 31h6v5h-6z" fill="#9fc3ee"/></svg>',
    resume:
      '<svg viewBox="0 0 48 48"><path d="M12 5h17l8 8v30H12z" fill="#fff" stroke="#888" stroke-width="1.5"/><path d="M29 5v8h8" fill="#e6e6e6" stroke="#888" stroke-width="1.5"/><path d="M17 22h14M17 27h14M17 32h9" stroke="#3a8ee0" stroke-width="2" stroke-linecap="round"/></svg>',
    recycle:
      '<svg viewBox="0 0 48 48"><path d="M12 16h24l-3 26H15z" fill="#cfd6dc" stroke="#5b6b7b" stroke-width="1.5"/><path d="M20 22v14M28 22v14M24 22v14" stroke="#8a97a3" stroke-width="2"/><path d="M16 12h16v4H16z" fill="#9aa6b1" stroke="#5b6b7b" stroke-width="1.5"/><path d="M27 20a4 4 0 11-6 0" fill="none" stroke="#3a8ee0" stroke-width="2"/></svg>'
  };

  /* ---------- app definitions ---------- */
  var EMAIL = "mail" + "@" + "cchio.org"; // assembled at runtime

  var APPS = {
    about: {
      title: "About Clarence — Notepad",
      icon: ICON.about,
      w: 560, h: 420,
      build: aboutContent
    },
    public: {
      title: "Public Work",
      icon: ICON.public,
      w: 680, h: 560,
      menubar: ["File", "Edit", "View", "Favorites", "Help"],
      status: "Done",
      build: publicContent
    },
    map: {
      title: "Map — My Travels",
      icon: ICON.map,
      w: 720, h: 540,
      status: "Connecting to Google Maps...",
      iframe: "https://www.google.com/maps/d/u/0/embed?mid=1pb3r02xWu8M54ttzDw2fbcuJNl0"
    },
    book: {
      title: "Machine Learning & Security — O'Reilly",
      icon: ICON.book,
      w: 460, h: 560,
      build: bookContent
    },
    calendar: {
      title: "Schedule a Meeting — Calendly",
      icon: ICON.calendar,
      w: 460, h: 720,
      build: calendarContent
    },
    resume: {
      title: "resume.html — Internet Explorer",
      icon: ICON.resume,
      w: 760, h: 600,
      status: "Done",
      iframe: "resume.html"
    },
    recycle: {
      title: "Recycle Bin",
      icon: ICON.recycle,
      w: 440, h: 300,
      menubar: ["File", "Edit", "View", "Favorites", "Help"],
      status: "0 objects",
      build: function () {
        return '<div class="content padded"><p style="text-align:center;color:#777;margin-top:40px;">' +
          '<span style="font-size:40px;">🗑️</span><br><br>The Recycle Bin is empty.</p></div>';
      }
    }
  };

  /* ---------- content builders ---------- */
  function aboutContent() {
    return '<div class="content padded">' +
      '<div class="about-hero">' +
        '<div class="pfp">CC</div>' +
        '<div><h1>Clarence Chio</h1><div class="role">Engineer · Founder · Lecturer</div></div>' +
      '</div>' +
      '<p>I\'m an engineer who loves <b>building</b> things &amp; exploring new ideas.</p>' +
      '<p>I wrote the book <a href="https://mlsec.net/" target="_blank">Machine Learning and Security</a> ' +
      'by O\'Reilly Media, <a href="https://www.ischool.berkeley.edu/people/clarence-chio" target="_blank">teach at Berkeley</a>, ' +
      'co-founded <a href="https://unit21.ai/" target="_blank">Unit21</a>, and now have put all my learnings ' +
      'towards building <a href="https://coverbase.com/" target="_blank">Coverbase</a>. I sometimes share my ideas ' +
      'in AI and security through <a href="#" data-open="public" class="clickable">talks and workshops</a>. ' +
      'I have a B.S. + M.S. from Stanford Computer Science.</p>' +
      '<p>I am Singaporean, but spend most of my time in the SF Bay Area now.</p>' +
      '<p>Reach out if you want to chat — <a href="mailto:' + EMAIL + '"><span class="eml"></span></a></p>' +
      '<div class="social-row">' +
        '<a href="https://github.com/cchio" target="_blank">GitHub</a>' +
        '<a href="https://www.facebook.com/cchio" target="_blank">Facebook</a>' +
        '<a href="https://twitter.com/cchio" target="_blank">Twitter</a>' +
        '<a href="https://www.linkedin.com/in/cchio" target="_blank">LinkedIn</a>' +
      '</div>' +
      '</div>';
  }

  function bookContent() {
    return '<div class="content"><div class="book-shell">' +
      '<a href="https://mlsec.net/" target="_blank">' +
      '<img src="img/mlsec-cover-oreilly.jpg" alt="Machine Learning and Security (O\'Reilly)"></a>' +
      '</div></div>';
  }

  function calendarContent() {
    return '<div class="content"><div class="calendly-inline-widget" ' +
      'data-url="https://calendly.com/cchio/30min?hide_event_type_details=1&hide_gdpr_banner=1" ' +
      'style="min-width:320px;height:100%;"></div></div>';
  }

  function publicContent() {
    return '<div class="content padded">' + PUBLIC_HTML + '</div>';
  }

  /* ---------- window manager ---------- */
  var desktop = document.getElementById("desktop");
  var taskbarApps = document.getElementById("taskbar-apps");
  var zTop = 100;
  var openWindows = {}; // id -> {el, taskEl, app, restore}

  function focusWindow(id) {
    Object.keys(openWindows).forEach(function (k) {
      var w = openWindows[k];
      w.el.classList.add("inactive");
      if (w.taskEl) w.taskEl.classList.remove("active");
    });
    var win = openWindows[id];
    if (!win) return;
    win.el.classList.remove("inactive");
    win.el.style.display = "flex";
    win.el.style.zIndex = ++zTop;
    if (win.taskEl) win.taskEl.classList.add("active");
  }

  function openApp(id) {
    if (openWindows[id]) {
      var w = openWindows[id];
      w.el.style.display = "flex";
      focusWindow(id);
      return;
    }
    var app = APPS[id];
    if (!app) return;

    var el = document.createElement("div");
    el.className = "window";
    var startW = Math.min(app.w, window.innerWidth - 20);
    var startH = Math.min(app.h, window.innerHeight - 60);
    el.style.width = startW + "px";
    el.style.height = startH + "px";
    var offset = Object.keys(openWindows).length * 26;
    el.style.left = Math.max(10, (window.innerWidth - startW) / 2 - 40 + offset) + "px";
    el.style.top = Math.max(10, (window.innerHeight - startH) / 2 - 30 + offset) + "px";

    var inner = "";
    inner += '<div class="titlebar">' +
      '<span class="ico">' + app.icon + '</span>' +
      '<span class="title">' + app.title + '</span>' +
      '<span class="win-controls">' +
        '<button class="min" title="Minimize">_</button>' +
        '<button class="max" title="Maximize">□</button>' +
        '<button class="close" title="Close">✕</button>' +
      '</span></div>';

    if (app.menubar) {
      inner += '<div class="menubar">' +
        app.menubar.map(function (m) { return "<span>" + m + "</span>"; }).join("") +
        '</div>';
    }

    if (app.iframe) {
      inner += '<div class="content"><iframe src="' + app.iframe + '" ' +
        'sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-popups-to-escape-sandbox"></iframe></div>';
    } else {
      inner += app.build();
    }

    if (app.status) {
      inner += '<div class="statusbar">' + app.status + '</div>';
    }
    inner += '<div class="resize-handle"></div>';
    el.innerHTML = inner;
    desktop.appendChild(el);

    // taskbar button
    var taskEl = document.createElement("div");
    taskEl.className = "taskbar-app";
    taskEl.innerHTML = '<span class="ico">' + app.icon + '</span><span class="tlabel">' + app.title + '</span>';
    taskbarApps.appendChild(taskEl);

    openWindows[id] = { el: el, taskEl: taskEl, app: app };

    // controls
    el.querySelector(".close").addEventListener("click", function (e) { e.stopPropagation(); closeApp(id); });
    el.querySelector(".min").addEventListener("click", function (e) { e.stopPropagation(); minimizeApp(id); });
    el.querySelector(".max").addEventListener("click", function (e) { e.stopPropagation(); toggleMax(id); });
    el.querySelector(".titlebar").addEventListener("dblclick", function () { toggleMax(id); });

    el.addEventListener("mousedown", function () { focusWindow(id); });
    taskEl.addEventListener("click", function () {
      if (el.style.display === "none") { el.style.display = "flex"; focusWindow(id); }
      else if (!el.classList.contains("inactive")) { minimizeApp(id); }
      else { focusWindow(id); }
    });

    makeDraggable(el, el.querySelector(".titlebar"), id);
    makeResizable(el, el.querySelector(".resize-handle"), id);

    // inner links that open other apps
    el.querySelectorAll("[data-open]").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); openApp(a.getAttribute("data-open")); });
    });

    focusWindow(id);
    if (id === "calendar") loadCalendly();
  }

  function closeApp(id) {
    var w = openWindows[id];
    if (!w) return;
    w.el.remove();
    if (w.taskEl) w.taskEl.remove();
    delete openWindows[id];
  }

  function minimizeApp(id) {
    var w = openWindows[id];
    if (!w) return;
    w.el.style.display = "none";
    w.el.classList.add("inactive");
    if (w.taskEl) w.taskEl.classList.remove("active");
  }

  function toggleMax(id) {
    var w = openWindows[id];
    if (!w) return;
    var el = w.el;
    if (el.classList.contains("maximized")) {
      el.classList.remove("maximized");
      var r = w.restore || {};
      el.style.left = r.left; el.style.top = r.top;
      el.style.width = r.width; el.style.height = r.height;
    } else {
      w.restore = { left: el.style.left, top: el.style.top, width: el.style.width, height: el.style.height };
      el.classList.add("maximized");
      el.style.left = "0px"; el.style.top = "0px";
      el.style.width = "100vw"; el.style.height = "calc(100vh - 30px)";
    }
  }

  /* ---------- dragging ---------- */
  function makeDraggable(el, handle, id) {
    var sx, sy, ox, oy, dragging = false;
    handle.addEventListener("mousedown", start);
    handle.addEventListener("touchstart", function (e) { start(e.touches[0]); }, { passive: true });

    function start(e) {
      if (el.classList.contains("maximized")) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      ox = parseInt(el.style.left, 10); oy = parseInt(el.style.top, 10);
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", end);
      document.addEventListener("touchmove", tmove, { passive: false });
      document.addEventListener("touchend", end);
      e.preventDefault && e.preventDefault();
    }
    function move(e) {
      if (!dragging) return;
      var nx = ox + (e.clientX - sx);
      var ny = oy + (e.clientY - sy);
      ny = Math.max(0, Math.min(ny, window.innerHeight - 60));
      el.style.left = nx + "px";
      el.style.top = ny + "px";
    }
    function tmove(e) { move(e.touches[0]); e.preventDefault(); }
    function end() {
      dragging = false;
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", end);
      document.removeEventListener("touchmove", tmove);
      document.removeEventListener("touchend", end);
    }
  }

  /* ---------- resizing ---------- */
  function makeResizable(el, handle, id) {
    var sx, sy, sw, sh, resizing = false;
    handle.addEventListener("mousedown", function (e) {
      resizing = true; sx = e.clientX; sy = e.clientY;
      sw = el.offsetWidth; sh = el.offsetHeight;
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", end);
      e.preventDefault(); e.stopPropagation();
    });
    function move(e) {
      if (!resizing) return;
      el.style.width = Math.max(280, sw + (e.clientX - sx)) + "px";
      el.style.height = Math.max(160, sh + (e.clientY - sy)) + "px";
    }
    function end() {
      resizing = false;
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", end);
    }
  }

  /* ---------- Calendly loader ---------- */
  var calendlyLoaded = false;
  function loadCalendly() {
    function init() { if (window.Calendly) window.Calendly.initInlineWidgets(); }
    if (calendlyLoaded) { setTimeout(init, 50); return; }
    calendlyLoaded = true;
    var s = document.createElement("script");
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.onload = init;
    document.body.appendChild(s);
  }

  /* ---------- desktop icons ---------- */
  var DESKTOP_ICONS = [
    { id: "about", label: "About Me" },
    { id: "public", label: "Public Work" },
    { id: "map", label: "My Travels" },
    { id: "book", label: "My Book" },
    { id: "calendar", label: "Schedule Time" },
    { id: "resume", label: "Resume" },
    { id: "recycle", label: "Recycle Bin" }
  ];

  function buildIcons() {
    var wrap = document.getElementById("icons");
    DESKTOP_ICONS.forEach(function (d) {
      var ic = document.createElement("div");
      ic.className = "xp-icon";
      ic.innerHTML = '<div class="glyph">' + APPS[d.id].icon + '</div><div class="label">' + d.label + '</div>';
      var clickTimer = null;
      ic.addEventListener("click", function (e) {
        e.stopPropagation();
        document.querySelectorAll(".xp-icon.selected").forEach(function (x) { x.classList.remove("selected"); });
        ic.classList.add("selected");
      });
      ic.addEventListener("dblclick", function (e) { e.stopPropagation(); openApp(d.id); });
      // touch: single tap opens
      ic.addEventListener("touchend", function (e) {
        e.preventDefault();
        if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; openApp(d.id); }
        else { clickTimer = setTimeout(function () { clickTimer = null; }, 300); }
      });
      wrap.appendChild(ic);
    });
  }

  /* ---------- start menu ---------- */
  var startMenu = document.getElementById("start-menu");
  var startBtn = document.getElementById("start-button");

  function toggleStart(force) {
    var open = force !== undefined ? force : !startMenu.classList.contains("open");
    startMenu.classList.toggle("open", open);
    startBtn.classList.toggle("active", open);
  }
  startBtn.addEventListener("click", function (e) { e.stopPropagation(); toggleStart(); });

  document.addEventListener("click", function () {
    toggleStart(false);
    document.querySelectorAll(".xp-icon.selected").forEach(function (x) { x.classList.remove("selected"); });
  });
  startMenu.addEventListener("click", function (e) { e.stopPropagation(); });

  startMenu.querySelectorAll("[data-open]").forEach(function (item) {
    item.addEventListener("click", function () {
      openApp(item.getAttribute("data-open"));
      toggleStart(false);
    });
  });

  var shutItem = document.getElementById("sm-shutdown");
  if (shutItem) shutItem.addEventListener("click", function () { toggleStart(false); shutDown(); });

  function shutDown() {
    var ov = document.getElementById("shutdown");
    ov.classList.add("show");
    ov.querySelector(".msg").textContent = "Windows is shutting down...";
    setTimeout(function () {
      ov.querySelector(".msg").textContent = "It is now safe to turn off your computer.";
      ov.querySelector(".reboot").style.display = "block";
    }, 1800);
  }
  document.getElementById("shutdown").addEventListener("click", function (e) {
    if (e.target.classList.contains("reboot-link")) location.reload();
  });

  /* ---------- clock ---------- */
  function tick() {
    var d = new Date();
    var h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    document.getElementById("clock").textContent =
      h + ":" + (m < 10 ? "0" + m : m) + " " + ap;
  }

  /* ---------- welcome screen ---------- */
  function bootDesktop() {
    var wel = document.getElementById("welcome");
    wel.style.transition = "opacity .5s";
    wel.style.opacity = "0";
    setTimeout(function () { wel.style.display = "none"; }, 500);
    // open the About window as a friendly landing
    setTimeout(function () { openApp("about"); }, 400);
  }

  /* ---------- init ---------- */
  function init() {
    buildIcons();
    tick();
    setInterval(tick, 1000 * 15);
    var wel = document.getElementById("welcome");
    wel.addEventListener("click", bootDesktop);
    // auto-advance after a short pause if the user does nothing
    setTimeout(function () {
      if (wel.style.display !== "none") bootDesktop();
    }, 3500);
    // expose for inline desktop double-clicks if needed
    window.XP = { open: openApp };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }

  /* ---------- Public Work content (from public.html) ---------- */
  var PUBLIC_HTML = [
    '<h1>Public Work</h1>',
    '<p>Giving conference presentations and trainings enriches my personal research opportunities and helps a nascent community develop an understanding for the subject matter.</p>',
    '<h1>Teaching</h1>',
    '<p>I <a target="_blank" href="https://www.ischool.berkeley.edu/people/clarence-chio">lecture at the UC Berkeley School of Information</a>, teaching a series of courses on Applied Machine Learning (W207) as part of the Master of Information and Cybersecurity (MICS) and Master of Information and Data Science (MIDS) graduate programs. In May 2023, I was voted by the graduating Berkeley MICS class for the <a target="_blank" href="https://www.ischool.berkeley.edu/news/2023/awards-honor-may-2023-graduates">Distinguished Faculty Award</a>.</p>',
    '<ul>',
    '<li>Summer 2019: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Fall 2019: Data Science W207. Applied Machine Learning</li>',
    '<li>Fall 2019: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Spring 2019: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Fall 2020: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Spring 2021: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Summer 2021: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Fall 2021: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Spring 2022: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Summer 2022: Cyber W207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Fall 2022: Cyber 207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Spring 2023: Cyber 207. Applied Machine Learning for Cybersecurity</li>',
    '<li>Fall 2023: Cyber 207. Applied Machine Learning for Cybersecurity</li>',
    '</ul>',
    '<h1>Conference Talks</h1><ul>',
    '<li><a target="_blank" href="http://2015.phdays.com/program/40866/">Positive Hack Days</a> (Moscow, 26-27 May 2015)</li>',
    '<li><a target="_blank" href="https://bsideslv2015.sched.org/dc7c38f1714bf1a2397b2b71e350a8b8">BSides LV</a> (Las Vegas, 4-5 Aug 2015)</li>',
    '<li><a target="_blank" href="http://archive.sector.ca/Program/Speakers/speakersdetail/tag/clarence-chio-1">SecTor</a> (Toronto, 20-21 Oct 2015)</li>',
    '<li><a target="_blank" href="http://www.slideshare.net/codeblue_jp/by-clarence-chio-code-blue-2015">CODE BLUE</a> (Tokyo, 28-29 Oct 2015)</li>',
    '<li><a target="_blank" href="https://github.com/bsidesnyc/BSidesNYC2016/wiki/Abstracts#making--breaking-machine-learning-anomaly-detectors-in-real-life">BSides NYC</a> (New York, 16 Jan 2016)</li>',
    '<li><a target="_blank" href="https://hackinparis.com/talks/">Hack in Paris</a> (Paris, 30 Jun 2016)</li>',
    '<li><a target="_blank" href="http://www.slideshare.net/ClarenceChio/machine-duping-101-pwning-deep-learning-systems">DEF CON</a> (Las Vegas, 4–7 Aug 2016)</li>',
    '<li><a target="_blank" href="http://grrcon.com/presentations/">GrrCON</a> (Michigan, 6-7 Oct 2016)</li>',
    '<li><a target="_blank" href="https://2016.hack.lu/talks/">Hack.lu</a> (Luxembourg, 18-20 Oct 2016)</li>',
    '<li><a target="_blank" href="http://2016.geekpwn.org/en/">GeekPwn</a> (Shanghai, 24 Oct 2016)</li>',
    '<li><a target="_blank" href="https://qconsf.com/sf2016/users/clarence-chio">QCon SF</a> (San Francisco, 7-9 Nov 2016) <em>(invited)</em></li>',
    '<li><a target="_blank" href="http://blog.deepsec.net/deepsec-2016-talk-machine-duping-pwning-deep-learning-systems-clarence-chio/">DeepSec IDSC Europe</a> (Vienna, 8-11 Nov 2016)</li>',
    '<li><a target="_blank" href="http://www.vxcon.hk/">VXCON</a> (Hong Kong, 28 Apr 2017) <em>(invited)</em></li>',
    '<li><a target="_blank" href="http://www.rebootcommunications.com/event/privsec2018/">Privacy &amp; Security Conference</a> (Victoria BC, 8-9 Feb 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.ponemon.org/rim-council">Ponemon Institute RIM Renaissance</a> (Tucson AZ, 8-9 Mar 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://butian.360.cn/whc">补天白帽大会</a> (Shanghai, 28 Apr 2017) <em>(invited)</em></li>',
    '<li><a target="_blank" href="http://www.vxcon.hk/">VXCON</a> (Hong Kong, 21 Apr 2017) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.intertrust.com/company/events/2018-spring-line-summit/">Line-Intertrust Security Summit</a> (Tokyo, 17 May 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://aivillage.org/">DEF CON</a> (Las Vegas, 9-12 Aug 2018)</li>',
    '<li><a target="_blank" href="https://www.it-defense.de/en/it-defense-2019/program/presentations#c1127">IT-DEFENSE 2019</a> (Stuttgart, 6-7 Feb 2019) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.rsaconference.com/events/us19/agenda/sessions/14995-ethical-bias-in-ai-based-security-systems-the-big">RSA 2019</a> (San Francisco, 4-8 Mar 2019)</li>',
    '<li><a target="_blank" href="http://www.vxcon.hk/">VXCON</a> (Hong Kong, 27 Apr 2019) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.infosec-city.com/">Infosec in the City</a> (Singapore, 18-20 Jun 2019) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://hopin.com/events/data-startup-founders-panel-3-stories-of-innovation-to-learn-from">Snowflake x Techcrunch: Data Startup Founders Panel</a> (Online, 23 Nov 2021) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://fintechretreat.com/retreats/defi">Fintech DeFi Retreat 2022: DeFi Fraud Panel</a> (San Diego, 2-3 May 2022) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.snowflake.com/summit/agenda?agendaPath=session/833992">Snowflake Summit Startup Roundtable Panel</a> (Las Vegas, 15 Jun 2022) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://cybersecurity-research.be/summer-school-ai-program">Summer School on Security and Privacy in the Age of AI</a> (KU Leuven, Belgium, 21 Sep 2023) <em>(invited)</em></li>',
    '</ul>',
    '<h1>Trainings / Workshops</h1><ul>',
    '<li><a target="_blank" href="https://www.troopers.de/troopers17/trainings/723-making-breaking-machine-learning-systems/">TROOPERS</a> (Heidelberg 20-24 Mar 2017)</li>',
    '<li><a target="_blank" href="http://conference.hitb.org/hitbsecconf2017ams/sessions/hitb-lab-practical-machine-learning-in-infosecurity/">HITB SecConf</a> (Amsterdam, 10-14 Apr 2017)</li>',
    '<li><a target="_blank" href="http://www.vxcon.hk/">VXCON</a> (Hong Kong, 1-2 May 2017) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.phdays.com/program/213680/">Positive Hack Days</a> (Moscow, 23-24 May 2017)</li>',
    '<li><a target="_blank" href="https://www.defcon.org/html/defcon-25/dc-25-workshops.html">DEF CON</a> (Las Vegas, 27-30 Jul 2017)</li>',
    '<li><a target="_blank" href="http://gsec.hitb.org/sg2017/sessions/making-breaking-machine-learning-systems/">HITB GSEC</a> (Singapore, 21-25 Aug 2017) <em>(invited)</em></li>',
    '<li><a target="_blank" href="http://2017.brucon.org/index.php/Practical_Machine_Learning_in_InfoSecurity">BRUCON</a> (Belgium, 5-6 Oct 2017)</li>',
    '<li><a target="_blank" href="https://nullcon.net/website/goa-2018/training/machine-learning-for-pen-testers-&amp;-security-researchers.php">Nullcon</a> (India, 28 Feb-1 Mar 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.blackhat.com/asia-18/training/schedule/index.html#making--breaking-machine-learning-systems-9085">Blackhat Asia</a> (Singapore, 20-21 Mar 2018)</li>',
    '<li><a target="_blank" href="http://www.vxcon.hk/">VXCON</a> (Hong Kong, 22 Apr 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://aivillage.org/events/china2018/">DEF CON China β</a> - AI Village (Beijing, 11-13 May 2018) <em>(invited)</em></li>',
    '<li>LinkedIn Security Team (Sunnyvale CA, 30 May 2018) <em>(PRIVATE, invited)</em></li>',
    '<li><a target="_blank" href="https://conference.hitb.org/hitbsecconf2018pek/">HITB Beijing</a> (Beijing, 22-26 Oct 2018) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.defcon.org/html/defcon-26/dc-26-workshops.html#chio">DEF CON</a> (Las Vegas, 9-12 Aug 2018)</li>',
    '<li><a target="_blank" href="https://qconsf.com/learning-paths#151342-panel">QCon SF</a> (San Francisco, 14-15 Nov 2019) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://www.div0.sg/gcc">Div0 Global Cybersecurity Camp (GCC)</a> (Japan, 10-14 Feb 2020) <em>(invited)</em></li>',
    '</ul>',
    '<h1>Meetup Talks</h1><ul>',
    '<li><a target="_blank" href="http://www.meetup.com/Austin-Hardware-Startup/events/218252722/">Austin Hardware Startup</a> (Austin, 20 Nov 2014)</li>',
    '<li><a target="_blank" href="http://www.meetup.com/NY-Hardware-Start-up/events/219027100/">NY Hardware Start-up</a> (New York, 10 Dec 2014)</li>',
    '<li><a target="_blank" href="http://www.meetup.com/Atlanta-Nodejs-Developers/events/219473373/">Atlanta Node.js Developers</a> (Atlanta, 12 Feb 2015)</li>',
    '<li>NBCUniversal Hackathon (Orlando, 28-29 March 2015)</li>',
    '<li><a target="_blank" href="http://www.meetup.com/Internet-of-Things-DC/events/221617551/">Internet of Things D.C.</a> (Washington D.C. 20 Apr 2015)</li>',
    '<li><a target="_blank" href="http://www.meetup.com/Bay-Area-Cyber-Security-Meetup/events/228536430/">Bay Area Cyber Security Meetup</a> (Mountain View, 10 Mar 2016) <em>(invited)</em></li>',
    '<li><a target="_blank" href="https://medium.com/south-park-commons/ai-in-infosec-3e9e3fc9206f">SPC AI Speaker Series</a> (SF, 10 Aug 2017) <em>(invited)</em></li>',
    '<li>UC Berkeley - Modern Data Applications guest lecturer (Berkeley, 17 Nov 2022) <em>(invited)</em></li>',
    '<li>UC Berkeley - Modern Data Applications guest lecturer (Berkeley, 18 Jul 2023) <em>(invited)</em></li>',
    '</ul>',
    '<h1>Review Boards</h1><ul>',
    '<li>Program committee member - <a target="_blank" href="https://aisec.cc/">AISec 2023</a> - 16th ACM Workshop on Artificial Intelligence and Security (CCS) (LA + Online, 11 Nov 2022)</li>',
    '<li>Program committee member - <a target="_blank" href="https://aisec.cc/">AISec 2022</a> - 15th ACM Workshop on Artificial Intelligence and Security (CCS) (LA + Online, 11 Nov 2022)</li>',
    '<li>Program committee member - <a target="_blank" href="https://dl.acm.org/doi/proceedings/10.1145/3474369">AISec 2021</a> - 14th ACM Workshop on AI and Security (CCS) (South Korea + Online, 15 Nov 2021)</li>',
    '<li>Program committee member - <a target="_blank" href="https://dl.acm.org/doi/proceedings/10.1145/3411508">AISec 2020</a> - 13th ACM Workshop on AI and Security (CCS) (Online, 13 Nov 2020)</li>',
    '<li>Program committee member - <a target="_blank" href="http://www.wikicfp.com/cfp/servlet/event.showcfp?eventid=89734&copyownerid=149830">AISec 2019</a> - 12th ACM Workshop on AI and Security (CCS) (London, 15 Nov 2019)</li>',
    '<li>Program committee member - <a target="_blank" href="http://aisec2018.icsi.berkeley.edu/aisec2018/">AISec 2018</a> - 11th ACM Workshop on AI and Security (CCS) (Toronto, 19 Oct 2018)</li>',
    '<li>Program committee member - <a target="_blank" href="http://ai-sec.net/AISec2017/index.html">AISec 2017</a> - 10th ACM Workshop on AI and Security (CCS) (Dallas, 3 Nov 2017)</li>',
    '</ul>',
    '<h1>Misc</h1><ul>',
    '<li>Founder and previous co-chair of the <a href="https://aivillage.org/" target="_blank">AI Village at DEF CON</a></li>',
    '<li>Founder and previous organizer of the <a href="https://www.meetup.com/Data-Mining-for-Cyber-Security/" target="_blank">"Data Mining for Cyber Security" meetup group</a>.',
    '<ul><li>Started from 0 in May 2015, 2.5k members as of Q2 2018</li>',
    '<li>Physical attendance ranging from 30 to 300, online attendance between 1000 to 3000</li>',
    '<li>Speakers from Google/Facebook/LinkedIn/Netflix, and startups like Eventbrite, Area1 Security, Sift Science, Graphistry, DataVisor.</li></ul></li>',
    '</ul>'
  ].join("");

})();
