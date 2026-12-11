// Search and type filter on the publications page.
(function () {
  var q = document.getElementById("q");
  if (!q) return;
  var buttons = document.querySelectorAll(".btns button");
  var groups = document.querySelectorAll(".pubgroup");
  var none = document.getElementById("none");
  var filter = "all";

  function apply() {
    var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shownTotal = 0;
    groups.forEach(function (g) {
      var groupOn = filter === "all" || g.dataset.g === filter;
      var shownGroup = 0;
      g.querySelectorAll(".year").forEach(function (y) {
        var shownYear = 0;
        y.querySelectorAll("li").forEach(function (li) {
          var h = y.querySelector("h3");
          var text = (li.textContent + " " + (h ? h.textContent : "")).toLowerCase();
          var ok = groupOn && words.every(function (w) { return text.indexOf(w) !== -1; });
          li.hidden = !ok;
          if (ok) shownYear++;
        });
        y.hidden = shownYear === 0;
        shownGroup += shownYear;
      });
      g.hidden = shownGroup === 0;
      shownTotal += shownGroup;
    });
    none.hidden = shownTotal !== 0;
  }

  q.addEventListener("input", apply);
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      buttons.forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      filter = b.dataset.f;
      apply();
    });
  });
})();

// "Cite" buttons: show the paper's BibTeX in a small window, with a Copy button.
(function () {
  var buttons = document.querySelectorAll("button[data-bib]");
  if (!buttons.length) return;
  var box = document.createElement("dialog");
  box.className = "citebox";
  box.innerHTML = '<h3>Cite this paper (BibTeX)</h3><pre></pre>' +
    '<div class="citebtns"><button type="button" class="copy">Copy</button>' +
    '<button type="button" class="close">Close</button></div>';
  document.body.appendChild(box);
  var pre = box.querySelector("pre"), copy = box.querySelector(".copy");
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      pre.textContent = b.dataset.bib;
      copy.textContent = "Copy";
      box.showModal();
    });
  });
  copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied ✓"; };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(pre.textContent).then(done, function () { select(); });
    } else { select(); }
  });
  function select() {  // fallback: select the text so it can be copied by hand
    var r = document.createRange(); r.selectNodeContents(pre);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    copy.textContent = "Press Ctrl+C";
  }
  box.querySelector(".close").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
})();
