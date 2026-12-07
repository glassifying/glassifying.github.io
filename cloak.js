/* Beech Marten — site-wide tab cloak.
   Disguises the browser tab's title + favicon so a glance doesn't reveal the site.
   On by default. Change with setCloak("docs"), turn off with cloakOff().
   Purely cosmetic (tab title/icon only) — changes nothing about the page itself. */
(function () {
  var PRESETS = {
    off:       { label: "Beech Marten (off)", title: null, icon: null },
    google:    { label: "Google",            title: "Google",                               icon: "https://www.google.com/favicon.ico" },
    classroom: { label: "Google Classroom",  title: "Classes",                              icon: "https://ssl.gstatic.com/classroom/favicon.png" },
    docs:      { label: "Google Docs",       title: "Untitled document - Google Docs",      icon: "https://docs.google.com/favicon.ico" },
    slides:    { label: "Google Slides",     title: "Google Slides",                        icon: "https://docs.google.com/presentation/favicon.ico" },
    drive:     { label: "Google Drive",      title: "My Drive - Google Drive",              icon: "https://drive.google.com/favicon.ico" },
    clever:    { label: "Clever",            title: "Clever | Portal",                      icon: "https://clever.com/favicon.ico" },
    canvas:    { label: "Canvas",            title: "Dashboard",                            icon: "https://canvas.instructure.com/favicon.ico" },
    desmos:    { label: "Desmos",            title: "Desmos | Graphing Calculator",         icon: "https://www.desmos.com/favicon.ico" },
    wikipedia: { label: "Wikipedia",         title: "Wikipedia, the free encyclopedia",     icon: "https://www.wikipedia.org/favicon.ico" }
  };
  var KEY = "bmCloak";
  var DEFAULT = "google"; // automatically cloaked out of the box

  // capture the page's real identity (this script runs right after <title>)
  var realTitle = document.title;
  var realIcon = (function () {
    var l = document.querySelector('link[rel~="icon"], link[rel="shortcut icon"]');
    return l ? l.getAttribute("href") : null;
  })();

  function choice() { try { return localStorage.getItem(KEY) || DEFAULT; } catch (e) { return DEFAULT; } }

  function setIcon(url) {
    var ls = document.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"]');
    for (var i = 0; i < ls.length; i++) ls[i].parentNode.removeChild(ls[i]);
    if (!url) return;
    var l = document.createElement("link");
    l.rel = "icon"; l.href = url;
    (document.head || document.documentElement).appendChild(l);
  }

  var iv = null;
  function apply(name) {
    if (iv) { clearInterval(iv); iv = null; }
    var p = PRESETS[name];
    if (!p || name === "off") { document.title = realTitle; setIcon(realIcon); return; }
    document.title = p.title;
    setIcon(p.icon);
    // some pages / the game engine reset the title after load — keep it enforced
    iv = setInterval(function () { if (document.title !== p.title) document.title = p.title; }, 800);
  }

  function run() { apply(choice()); }
  run();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);

  // public controls
  window.setCloak = function (name) {
    try { localStorage.setItem(KEY, name); } catch (e) {}
    apply(name);
    return (PRESETS[name] && PRESETS[name].label) || name;
  };
  window.cloakOff = function () { return window.setCloak("off"); };
  window.cloakList = function () { var o = {}; for (var k in PRESETS) o[k] = PRESETS[k].label; return o; };
})();
