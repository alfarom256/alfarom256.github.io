/*
 * boot.js — faux boot sequence for the home terminal.
 *
 * Prints a short BIOS/loader log, then "runs" LIST /POSTS and TYPE ABOUT.TXT, revealing the post list and about
 * blurb. Progressive enhancement: without JS (no `.js` class) everything is
 * already visible; reduced-motion skips straight to the finished console.
 */
(function () {
  "use strict";

  var term = document.getElementById("home-term");
  if (!term) return;
  var boot = document.getElementById("boot");
  var cons = document.getElementById("console");
  if (!boot || !cons) return;

  var outs = cons.querySelectorAll(".out");
  var typedEls = cons.querySelectorAll(".typed");
  var endPrompt = cons.querySelector(".cmd.end");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // reduced motion → show the finished console, no animation
  if (reduce) {
    boot.style.display = "none";
    cons.classList.add("on");
    for (var a = 0; a < outs.length; a++) outs[a].classList.add("show");
    if (endPrompt) endPrompt.classList.add("show");
    return;
  }

  // plain-text boot: memory check + loader log, printed line by line
  var ART = [
    "MALICIOUS.DEV BIOS (C) 2026",
    "",
    "MEMORY CHECK: 65536K OK",
    "LOADER V2.1",
    "EXEC VERSION 0x0D.1"
  ];

  var LOG = [
    "",
    "MOUNT /HOME/MIKE ............. OK",
    "MOUNT /POSTS ................. OK",
    "PHOSPHOR WARMUP .............. OK",
    "LINK ESTABLISHED.",
    ""
  ];

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  async function typeInto(el) {
    var txt = el.getAttribute("data-text") || "";
    el.textContent = "";
    for (var i = 0; i < txt.length; i++) { el.textContent += txt.charAt(i); await sleep(45); }
  }

  async function play() {
    boot.style.display = "block";

    // print the BIOS header line-by-line, like real terminal output
    for (var i = 0; i < ART.length; i++) {
      var a = document.createElement("div");
      a.className = "boot-art";
      a.textContent = ART[i];
      boot.appendChild(a);
      await sleep(55 + Math.random() * 35);
    }
    await sleep(300);

    for (var j = 0; j < LOG.length; j++) {
      var ln = document.createElement("div");
      ln.className = "boot-line";
      ln.textContent = LOG[j];
      boot.appendChild(ln);
      await sleep(110 + Math.random() * 70);
    }
    await sleep(350);

    // stash + clear the command text so we can type it out
    for (var j = 0; j < typedEls.length; j++) {
      typedEls[j].setAttribute("data-text", typedEls[j].textContent);
      typedEls[j].textContent = "";
    }
    boot.style.display = "none";
    cons.classList.add("on");

    await sleep(220);
    if (typedEls[0]) await typeInto(typedEls[0]);
    await sleep(260);
    if (outs[0]) outs[0].classList.add("show");
    await sleep(700);

    if (typedEls[1]) await typeInto(typedEls[1]);
    await sleep(260);
    if (outs[1]) outs[1].classList.add("show");
    await sleep(250);
    if (endPrompt) endPrompt.classList.add("show");
  }

  play();
})();
