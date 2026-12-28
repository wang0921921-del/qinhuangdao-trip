/* 页面逻辑：把 data.js 里的行程渲染出来 */
(function () {
  "use strict";

  var TRIP = window.TRIP;
  if (!TRIP) return;

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------- 标题与简介 ---------- */
  $("#hero-title").textContent = TRIP.title;
  $("#hero-sub").textContent = TRIP.subtitle;
  $("#hero-dates").textContent = TRIP.dates;
  $("#intro").textContent = TRIP.intro;
  $("#footer-title").textContent = TRIP.title;

  /* ---------- 概览卡片 ---------- */
  $("#meta-grid").innerHTML = TRIP.meta
    .map(function (m) {
      return (
        '<div class="meta-card reveal"><span>' +
        m.label +
        "</span><strong>" +
        m.value +
        "</strong></div>"
      );
    })
    .join("");

  /* ---------- 每日行程 tabs ---------- */
  var tabsEl = $("#day-tabs");
  var panelsEl = $("#day-panels");

  tabsEl.innerHTML = TRIP.days
    .map(function (d) {
      var tab = (TRIP.dayTabs || []).filter(function (t) {
        return t.id === d.id;
      })[0];
      var date = (tab && tab.date) || d.date;
      var weekday = (tab && tab.weekday) || d.weekday;
      var label = (tab && tab.label) || d.title;
      return (
        '<button class="day-tab" role="tab" id="tab-' +
        d.id +
        '" aria-controls="panel-' +
        d.id +
        '" aria-selected="false" tabindex="-1" data-day="' +
        d.id +
        '">' +
        '<span class="dt-date">' +
        date +
        " " +
        weekday +
        "</span>" +
        '<span class="dt-label">' +
        label +
        "</span></button>"
      );
    })
    .join("");

  panelsEl.innerHTML = TRIP.days
    .map(function (d) {
      var items = d.items
        .map(function (it) {
          var tags = (it.tags || [])
            .map(function (t) {
              return (
                '<span class="tag' +
                (t === "重点" ? " tag--accent" : "") +
                '">' +
                t +
                "</span>"
              );
            })
            .join("");
          return (
            '<li class="tl-item">' +
            '<span class="tl-time">' +
            it.time +
            "</span>" +
            '<div class="tl-card">' +
            '<h4 class="tl-title">' +
            it.title +
            "</h4>" +
            '<p class="tl-desc">' +
            it.desc +
            "</p>" +
            (tags ? '<div class="tl-tags">' + tags + "</div>" : "") +
            (it.tip ? '<p class="tl-tip">' + it.tip + "</p>" : "") +
            "</div></li>"
          );
        })
        .join("");
      return (
        '<article class="day-panel" role="tabpanel" id="panel-' +
        d.id +
        '" aria-labelledby="tab-' +
        d.id +
        '" hidden>' +
        '<div class="day-panel__head"><h3>' +
        d.title +
        "</h3><p>" +
        d.summary +
        "</p></div>" +
        '<ol class="timeline">' +
        items +
        "</ol></article>"
      );
    })
    .join("");

  var tabs = $$(".day-tab", tabsEl);

  function selectDay(id, focus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-day") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    $$(".day-panel", panelsEl).forEach(function (panel) {
      panel.hidden = panel.id !== "panel-" + id;
    });
  }

  tabsEl.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".day-tab") : null;
    if (btn) selectDay(btn.getAttribute("data-day"));
  });

  tabsEl.addEventListener("keydown", function (e) {
    var keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (keys.indexOf(e.key) === -1) return;
    e.preventDefault();
    var current = 0;
    tabs.forEach(function (tab, idx) {
      if (tab.getAttribute("aria-selected") === "true") current = idx;
    });
    var next = current;
    if (e.key === "ArrowRight") next = (current + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    selectDay(tabs[next].getAttribute("data-day"), true);
  });

  /* 如果今天正好在旅途日期内，默认打开对应的一天 */
  var dayDates = {
    day1: "2026-12-31",
    day2: "2027-01-01",
    day3: "2027-01-02"
  };
  var now = new Date();
  var today =
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0");
  var initialId = tabs[0].getAttribute("data-day");
  Object.keys(dayDates).forEach(function (id) {
    if (dayDates[id] === today) initialId = id;
  });
  selectDay(initialId);

  /* ---------- 自驾 ---------- */
  $("#drive-card").innerHTML =
    "<h3>" +
    TRIP.transport.drive.title +
    "</h3><ul>" +
    TRIP.transport.drive.lines
      .map(function (line) {
        return "<li>" + line + "</li>";
      })
      .join("") +
    "</ul>";

  $("#local-list").innerHTML = TRIP.transport.local
    .map(function (x) {
      return (
        '<div class="local-card reveal">' +
        "<div><h4>" +
        x.title +
        "</h4><p>" +
        x.desc +
        "</p></div>" +
        '<span class="badge">' +
        x.badge +
        "</span></div>"
      );
    })
    .join("");

  $("#transport-note").textContent = TRIP.transport.note;

  /* ---------- 住处 ---------- */
  $("#stay-card").innerHTML =
    "<h3>" +
    TRIP.stay.name +
    "</h3>" +
    '<p class="stay-desc">' +
    TRIP.stay.desc +
    "</p>" +
    TRIP.stay.rows
      .map(function (r) {
        return (
          '<div class="stay-row"><span>' +
          r.label +
          "</span><span>" +
          r.value +
          "</span></div>"
        );
      })
      .join("") +
    '<ul class="tips-mini">' +
    TRIP.stay.tips
      .map(function (t) {
        return "<li>" + t + "</li>";
      })
      .join("") +
    "</ul>";

  /* ---------- 美食 ---------- */
  $("#food-card").innerHTML =
    "<h3>" +
    TRIP.food.title +
    "</h3>" +
    TRIP.food.items
      .map(function (f) {
        return (
          '<div class="food-item"><div><h4>' +
          f.name +
          "</h4><p>" +
          f.desc +
          '</p></div><span class="food-place">' +
          f.place +
          "</span></div>"
        );
      })
      .join("") +
    '<p class="note">' +
    TRIP.food.note +
    "</p>";

  /* ---------- 贴士 ---------- */
  $("#tips-list").innerHTML = TRIP.tips
    .map(function (t) {
      return '<li class="reveal">' + t + "</li>";
    })
    .join("");

  /* ---------- 清单（勾选 + 本地保存） ---------- */
  function setupChecklist(listSel, countSel, barSel, storageKey, items) {
    var list = $(listSel);
    var count = $(countSel);
    var bar = $(barSel);
    var saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch (_) {
      saved = [];
    }
    if (!Array.isArray(saved)) saved = [];

    list.innerHTML = items
      .map(function (text, i) {
        var checked = saved.indexOf(i) !== -1 ? " checked" : "";
        return (
          '<label class="check-item">' +
          '<input type="checkbox" data-idx="' +
          i +
          '"' +
          checked +
          ">" +
          '<span class="box" aria-hidden="true"></span>' +
          '<span class="text">' +
          text +
          "</span></label>"
        );
      })
      .join("");

    var inputs = $$("input", list);

    function update() {
      var done = inputs.filter(function (inp) {
        return inp.checked;
      }).length;
      count.textContent = "已准备 " + done + "/" + items.length;
      bar.style.width = (items.length ? (done / items.length) * 100 : 0) + "%";
      var checkedIdx = [];
      inputs.forEach(function (inp, idx) {
        if (inp.checked) checkedIdx.push(idx);
      });
      try {
        localStorage.setItem(storageKey, JSON.stringify(checkedIdx));
      } catch (_) {}
    }

    list.addEventListener("change", update);
    update();
    return { inputs: inputs, update: update };
  }

  var checkA = setupChecklist(
    "#checklist-items",
    "#checklist-count",
    "#checklist-bar",
    "qh-trip-checklist-v1",
    TRIP.checklist
  );
  var checkB = setupChecklist(
    "#packing-items",
    "#packing-count",
    "#packing-bar",
    "qh-trip-packing-v1",
    TRIP.packing
  );

  $("#reset-checks").addEventListener("click", function () {
    checkA.inputs.concat(checkB.inputs).forEach(function (inp) {
      inp.checked = false;
    });
    checkA.update();
    checkB.update();
    try {
      localStorage.removeItem("qh-trip-checklist-v1");
      localStorage.removeItem("qh-trip-packing-v1");
    } catch (_) {}
  });

  /* ---------- 倒计时 ---------- */
  var cdEl = $("#countdown");
  function renderCountdown() {
    var nowMs = Date.now();
    var startMs = new Date(TRIP.start).getTime();
    var endMs = new Date(TRIP.end).getTime();

    if (nowMs >= startMs && nowMs <= endMs) {
      cdEl.innerHTML = '<span class="cd-done">旅程进行中 · 玩得开心！</span>';
      return;
    }
    if (nowMs > endMs) {
      cdEl.innerHTML = '<span class="cd-done">旅程已结束 · 愿回忆常新</span>';
      return;
    }
    var diff = startMs - nowMs;
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    cdEl.innerHTML =
      '<span class="cd-label">距出发</span>' +
      '<span class="cd-item"><b>' +
      d +
      "</b><span>天</span></span>" +
      '<span class="cd-item"><b>' +
      h +
      "</b><span>小时</span></span>" +
      '<span class="cd-item"><b>' +
      m +
      "</b><span>分</span></span>";
  }
  renderCountdown();
  setInterval(renderCountdown, 30000);

  /* ---------- 滚动出现动画 ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- 导航高亮 ---------- */
  var navLinks = $$(".nav a");
  var sectionEls = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sectionEls.length) {
    var navIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var hash = "#" + entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === hash);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sectionEls.forEach(function (sec) {
      navIO.observe(sec);
    });
  }
})();
