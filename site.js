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
