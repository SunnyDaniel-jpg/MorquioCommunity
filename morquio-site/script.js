/* Morquio Community: small, dependency-free behaviours */
(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var panel = document.getElementById("nav-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        panel.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Tabs (Science page)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function showTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", selected ? "true" : "false");
      t.tabIndex = selected ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !selected;
    });
    if (focus) tab.focus();
  }
  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        showTab(t);
        history.replaceState(null, "", "#" + t.dataset.hash);
      });
      t.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); showTab(next, true); }
      });
    });
    var fromHash = function () {
      var h = location.hash.replace("#", "");
      var match = tabs.filter(function (t) { return t.dataset.hash === h; })[0];
      showTab(match || tabs[0]);
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  // Generic filter lists
  function setupFilter(root) {
    var items = Array.prototype.slice.call(root.querySelectorAll("[data-item]"));
    var search = root.querySelector("[data-search]");
    var selects = Array.prototype.slice.call(root.querySelectorAll("[data-filter]"));
    var count = root.querySelector("[data-count]");
    var empty = root.querySelector(".empty");
    function apply() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      items.forEach(function (el) {
        var ok = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
        selects.forEach(function (s) {
          if (s.value && el.dataset[s.dataset.filter] !== s.value) ok = false;
        });
        el.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? " result" : " results");
      if (empty) empty.style.display = shown ? "none" : "block";
    }
    if (search) search.addEventListener("input", apply);
    selects.forEach(function (s) { s.addEventListener("change", apply); });
    apply();
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter-root]"), setupFilter);

  // Contact form: opens the visitor's email app with the message filled in.
  // To send without an email app, see README.md (Formspree / Netlify Forms).
  var topic = new URLSearchParams(location.search).get("topic");
  var form = document.getElementById("contact-form");
  if (form) {
    if (topic) {
      var sel = document.getElementById("topic");
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === topic) sel.value = topic; });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var t = document.getElementById("topic").value;
      var msg = document.getElementById("message").value.trim();
      var to = t === "sponsorship" || t === "conference" ? "morquioconference@gmail.com" : "morquiocommunity@gmail.com";
      var subject = "Website message: " + t;
      var body = msg + "\n\n" + name + "\n" + email;
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.textContent = "Your email app should open with your message ready to send. If it does not, write to " + to + ".";
    });
  }
})();
