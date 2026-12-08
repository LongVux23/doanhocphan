

(function () {
  "use strict";

  function esc(str) {
    if (window.SITE_UTILS && window.SITE_UTILS.escapeHtml) {
      return window.SITE_UTILS.escapeHtml(str);
    }
    return String(str);
  }

  function initHomePage() {
    var data = window.SITE_DATA && window.SITE_DATA.profile;
    if (!data) return;

    var statsEl = document.getElementById("home-stats");
    if (statsEl && Array.isArray(data.stats)) {
      statsEl.innerHTML = data.stats
        .map(function (s) {
          return (
            '<div class="card card-hover stat-card">' +
            '<div class="stat-value">' + esc(s.value) + "</div>" +
            '<p class="stat-label">' + esc(s.label) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }

    var campusesEl = document.getElementById("home-campuses");
    if (campusesEl && Array.isArray(data.campuses)) {
      campusesEl.innerHTML = data.campuses
        .map(function (c) {
          return (
            '<article class="card card-hover campus-card">' +
            '<div class="campus-media">' +
            '<img class="campus-photo" src="' + esc(c.image) + '" alt="' + esc(c.name) + '">' +
            '<div class="campus-logo-pill"><img src="' + esc(c.logo) + '" alt="Logo ' + esc(c.name) + '"></div>' +
            "</div>" +
            '<div class="campus-body">' +
            '<span class="badge" style="align-self:flex-start;">' + esc(c.badge) + "</span>" +
            '<h3 style="margin:2px 0 0;font-size:21px;">' + esc(c.name) + "</h3>" +
            '<div class="campus-meta">' + esc(c.meta) + "</div>" +
            "<p>" + esc(c.desc) + "</p>" +
            '<a class="btn btn-outline btn-sm" href="' + esc(c.link) + '">' + esc(c.linkLabel) + "</a>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    var storyEl = document.getElementById("home-story-paragraphs");
    if (storyEl && Array.isArray(data.storyParagraphs)) {
      storyEl.innerHTML = data.storyParagraphs
        .map(function (p) {
          return "<p>" + esc(p) + "</p>";
        })
        .join("");
    }

    var valuesEl = document.getElementById("home-values");
    if (valuesEl && Array.isArray(data.values)) {
      valuesEl.innerHTML = data.values
        .map(function (v, idx) {
          return (
            '<div class="card card-hover">' +
            '<span class="badge" style="margin-bottom:10px;">Giá trị 0' + (idx + 1) + "</span>" +
            '<h3 style="margin-bottom:8px;font-size:18px;">' + esc(v.title) + "</h3>" +
            '<p style="color:var(--text-muted);margin:0;">' + esc(v.desc) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }


  function initThptPage() {
    var hs = window.SITE_DATA && window.SITE_DATA.highSchool;
    if (!hs) return;

    var overviewEl = document.getElementById("thpt-overview");
    if (overviewEl && Array.isArray(hs.overview)) {
      overviewEl.innerHTML = hs.overview
        .map(function (item) {
          return (
            '<div class="card">' +
            '<span style="font-size:13px;color:var(--text-muted);display:block;margin-bottom:4px;">' + esc(item.label) + "</span>" +
            '<strong style="font-size:16px;">' + esc(item.value) + "</strong>" +
            "</div>"
          );
        })
        .join("");
    }

    var timelineEl = document.getElementById("thpt-timeline");
    var filterBtns = document.querySelectorAll("[data-grade-filter]");

    function renderTimeline(grade) {
      if (!timelineEl || !Array.isArray(hs.timeline)) return;
      var items = hs.timeline.filter(function (item) {
        return grade === "all" || item.grade === grade;
      });
      timelineEl.innerHTML = items
        .map(function (item) {
          return (
            '<article class="timeline-item card card-hover">' +
            '<span class="timeline-dot" aria-hidden="true"></span>' +
            '<span class="badge" style="margin-bottom:8px;">' + esc(item.year) + "</span>" +
            '<h3 style="font-size:18px;margin-bottom:6px;">' + esc(item.title) + "</h3>" +
            '<p style="color:var(--text-muted);margin:0;">' + esc(item.desc) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        renderTimeline(btn.getAttribute("data-grade-filter") || "all");
      });
    });
    renderTimeline("all");

    // Gallery & Lightbox
    var galleryEl = document.getElementById("thpt-gallery");
    var lightbox = document.getElementById("thpt-lightbox");
    var lbImg = document.getElementById("lb-img");
    var lbTitle = document.getElementById("lb-title");
    var lbDesc = document.getElementById("lb-desc");
    var lbIndexText = document.getElementById("lb-index");
    var lbClose = document.getElementById("lb-close");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    var currentIdx = 0;

    function openLightbox(idx) {
      if (!lightbox || !hs.gallery || !hs.gallery.length) return;
      currentIdx = (idx + hs.gallery.length) % hs.gallery.length;
      var g = hs.gallery[currentIdx];
      if (lbImg) {
        lbImg.setAttribute("src", g.image);
        lbImg.setAttribute("alt", g.title);
      }
      if (lbTitle) lbTitle.textContent = g.title;
      if (lbDesc) lbDesc.textContent = g.desc;
      if (lbIndexText) lbIndexText.textContent = "Ảnh " + (currentIdx + 1) + " / " + hs.gallery.length;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    if (galleryEl && Array.isArray(hs.gallery)) {
      galleryEl.innerHTML = hs.gallery
        .map(function (g, idx) {
          return (
            '<article class="card card-hover gallery-card" tabindex="0" role="button" data-gallery-idx="' + idx + '" aria-label="Phóng to ảnh ' + esc(g.title) + '">' +
            '<div class="gallery-thumb"><img src="' + esc(g.image) + '" alt="' + esc(g.title) + '"></div>' +
            '<div class="gallery-caption">' +
            "<h3>" + esc(g.title) + "</h3>" +
            "<p>" + esc(g.desc) + "</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      galleryEl.querySelectorAll("[data-gallery-idx]").forEach(function (card) {
        card.addEventListener("click", function () {
          openLightbox(parseInt(card.getAttribute("data-gallery-idx"), 10) || 0);
        });
        card.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openLightbox(parseInt(card.getAttribute("data-gallery-idx"), 10) || 0);
          }
        });
      });
    }

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { openLightbox(currentIdx - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { openLightbox(currentIdx + 1); });
    if (lightbox) {
      lightbox.addEventListener("click", function (ev) {
        if (ev.target === lightbox) closeLightbox();
      });
      document.addEventListener("keydown", function (ev) {
        if (!lightbox.classList.contains("is-open")) return;
        if (ev.key === "Escape") closeLightbox();
        if (ev.key === "ArrowLeft") openLightbox(currentIdx - 1);
        if (ev.key === "ArrowRight") openLightbox(currentIdx + 1);
      });
    }
  }


  function initHobbiesPage() {
    var hobbies = (window.SITE_DATA && window.SITE_DATA.hobbies) || [];
    var favorites = (window.SITE_DATA && window.SITE_DATA.favoritesNow) || [];
    var gridEl = document.getElementById("hobbies-grid");
    var countEl = document.getElementById("hobby-count");
    var searchInput = document.getElementById("hobby-search");
    var catBtns = document.querySelectorAll("[data-hobby-cat]");
    var activeCat = "all";
    var searchQuery = "";

    var likedKey = "site-liked-hobbies";
    function getLikedMap() {
      try {
        return JSON.parse(localStorage.getItem(likedKey) || "{}");
      } catch (e) {
        return {};
      }
    }
    function saveLikedMap(map) {
      try {
        localStorage.setItem(likedKey, JSON.stringify(map));
      } catch (e) {}
    }

    var modal = document.getElementById("hobby-modal");
    var modalTitle = document.getElementById("hobby-modal-title");
    var modalImg = document.getElementById("hobby-modal-img");
    var modalCat = document.getElementById("hobby-modal-cat");
    var modalDesc = document.getElementById("hobby-modal-desc");
    var modalTags = document.getElementById("hobby-modal-tags");
    var modalClose = document.getElementById("hobby-modal-close");

    function openHobbyModal(hobbyId) {
      var item = hobbies.find(function (h) { return h.id === hobbyId; });
      if (!item || !modal) return;
      if (modalTitle) modalTitle.textContent = item.title;
      if (modalImg) {
        modalImg.setAttribute("src", item.image);
        modalImg.setAttribute("alt", item.title);
      }
      if (modalCat) modalCat.textContent = item.categoryLabel;
      if (modalDesc) modalDesc.textContent = item.detailDesc;
      if (modalTags) {
        modalTags.innerHTML = (item.tags || [])
          .map(function (t) { return '<span class="tag-chip">' + esc(t) + "</span>"; })
          .join("");
      }
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeHobbyModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    if (modalClose) modalClose.addEventListener("click", closeHobbyModal);
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeHobbyModal();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && modal.classList.contains("is-open")) closeHobbyModal();
      });
    }

    function renderHobbies() {
      if (!gridEl) return;
      var likedMap = getLikedMap();
      var q = searchQuery.trim().toLowerCase();
      var filtered = hobbies.filter(function (h) {
        var matchCat = activeCat === "all" || h.category === activeCat;
        var haystack = (h.title + " " + h.shortDesc + " " + (h.tags || []).join(" ")).toLowerCase();
        var matchText = !q || haystack.indexOf(q) !== -1;
        return matchCat && matchText;
      });

      var likedTotal = Object.keys(likedMap).filter(function (k) { return likedMap[k]; }).length;
      if (countEl) {
        countEl.textContent =
          "Đang hiển thị " + filtered.length + " / " + hobbies.length + " sở thích · Bạn đã thả tim " + likedTotal + " mục";
      }

      if (filtered.length === 0) {
        gridEl.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">Không tìm thấy sở thích nào khớp với từ khóa "' +
          esc(searchQuery) +
          '". Thử chọn mục Tất cả hoặc xóa từ khóa tìm kiếm nhé!</div>';
        return;
      }

      gridEl.innerHTML = filtered
        .map(function (h) {
          var isLiked = Boolean(likedMap[h.id]);
          var count = h.defaultLikes + (isLiked ? 1 : 0);
          return (
            '<article class="card card-hover hobby-card">' +
            '<div class="hobby-img-wrap">' +
            '<img src="' + esc(h.image) + '" alt="' + esc(h.title) + '">' +
            '<span class="hobby-cat-tag">' + esc(h.categoryLabel) + "</span>" +
            "</div>" +
            '<div class="hobby-body">' +
            '<h3 style="font-size:18px;margin:0;">' + esc(h.title) + "</h3>" +
            '<p style="color:var(--text-muted);font-size:14.5px;margin:0;">' + esc(h.shortDesc) + "</p>" +
            '<div class="hobby-tags">' +
            (h.tags || []).map(function (t) { return '<span class="tag-chip">' + esc(t) + "</span>"; }).join("") +
            "</div>" +
            '<div class="hobby-actions">' +
            '<button type="button" class="like-btn ' + (isLiked ? "is-liked" : "") + '" data-like-id="' + esc(h.id) + '" aria-pressed="' + (isLiked ? "true" : "false") + '">' +
            '<span aria-hidden="true">' + (isLiked ? "♥" : "♡") + '</span> <span>' + count + "</span>" +
            "</button>" +
            '<button type="button" class="btn btn-outline btn-sm" data-detail-id="' + esc(h.id) + '">Xem chi tiết</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      gridEl.querySelectorAll("[data-like-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-like-id");
          var map = getLikedMap();
          map[id] = !map[id];
          saveLikedMap(map);
          renderHobbies();
        });
      });

      gridEl.querySelectorAll("[data-detail-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openHobbyModal(btn.getAttribute("data-detail-id"));
        });
      });
    }

    catBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        catBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCat = btn.getAttribute("data-hobby-cat") || "all";
        renderHobbies();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value || "";
        renderHobbies();
      });
    }

    renderHobbies();

    var favEl = document.getElementById("favorites-list");
    if (favEl && Array.isArray(favorites)) {
      favEl.innerHTML = favorites
        .map(function (f) {
          return (
            '<div class="card card-hover">' +
            '<span class="badge badge-accent" style="margin-bottom:8px;">' + esc(f.type) + "</span>" +
            '<h3 style="font-size:17px;margin-bottom:6px;">' + esc(f.title) + "</h3>" +
            '<p style="color:var(--text-muted);font-size:14.5px;margin:0;">' + esc(f.note) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
  }


  function initSportsPage() {
    var sportsData = window.SITE_DATA && window.SITE_DATA.sports;
    if (!sportsData) return;

    var tabsEl = document.getElementById("sport-tabs");
    var panelEl = document.getElementById("sport-detail-panel");
    var activeSportId = (sportsData.disciplines[0] && sportsData.disciplines[0].id) || "";

    function renderSportPanel(id) {
      if (!panelEl) return;
      var s = sportsData.disciplines.find(function (item) { return item.id === id; });
      if (!s) return;

      panelEl.innerHTML =
        '<div class="sport-detail-grid">' +
        '<div class="sport-detail-media">' +
        '<img src="' + esc(s.image) + '" alt="' + esc(s.name) + '">' +
        (s.caption ? '<div class="sport-detail-caption">' + esc(s.caption) + "</div>" : "") +
        "</div>" +
        "<div>" +
        '<span class="badge badge-sport" style="margin-bottom:10px;">' + esc(s.level) + "</span>" +
        '<h3 style="font-size:24px;margin-bottom:8px;">' + esc(s.name) + "</h3>" +
        '<p style="color:var(--text-muted);">' + esc(s.summary) + "</p>" +
        '<div class="sport-metrics">' +
        '<span class="tag-chip"><strong>Vai trò:</strong> ' + esc(s.role) + "</span>" +
        '<span class="tag-chip"><strong>Tần suất:</strong> ' + esc(s.frequency) + "</span>" +
        "</div>" +
        '<ul style="padding-left:20px;margin:0 0 14px;color:var(--text-muted);">' +
        (s.highlights || []).map(function (h) { return '<li style="margin-bottom:6px;">' + esc(h) + "</li>"; }).join("") +
        "</ul>" +
        '<div style="padding:10px 14px;border-radius:10px;background-color:var(--surface-alt);border:1px solid var(--border);font-size:14px;">' +
        "<strong>Thành tích / Dấu ấn:</strong> " + esc(s.achievements) +
        "</div>" +
        "</div>" +
        "</div>";
    }

    if (tabsEl && Array.isArray(sportsData.disciplines)) {
      tabsEl.innerHTML = sportsData.disciplines
        .map(function (d) {
          return (
            '<button type="button" class="sport-tab-btn ' + (d.id === activeSportId ? "active" : "") + '" data-sport-tab="' + esc(d.id) + '">' +
            esc(d.name) +
            "</button>"
          );
        })
        .join("");

      tabsEl.querySelectorAll("[data-sport-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeSportId = btn.getAttribute("data-sport-tab");
          tabsEl.querySelectorAll("[data-sport-tab]").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-sport-tab") === activeSportId);
          });
          renderSportPanel(activeSportId);
        });
      });

      renderSportPanel(activeSportId);
    }

    // Schedule table filter
    var scheduleBody = document.getElementById("schedule-body");
    var scheduleBtns = document.querySelectorAll("[data-schedule-filter]");

    function renderSchedule(filterId) {
      if (!scheduleBody || !Array.isArray(sportsData.schedule)) return;
      var rows = sportsData.schedule.filter(function (row) {
        return filterId === "all" || row.sportId === filterId;
      });
      scheduleBody.innerHTML = rows
        .map(function (row) {
          return (
            "<tr>" +
            "<td><strong>" + esc(row.day) + "</strong></td>" +
            '<td><span class="badge badge-sport">' + esc(row.sportName) + "</span></td>" +
            "<td>" + esc(row.time) + "</td>" +
            "<td>" + esc(row.activity) + "</td>" +
            "<td>" + esc(row.intensity) + "</td>" +
            "</tr>"
          );
        })
        .join("");
    }

    scheduleBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        scheduleBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderSchedule(btn.getAttribute("data-schedule-filter") || "all");
      });
    });
    renderSchedule("all");

    // BMI Calculator
    var bmiForm = document.getElementById("bmi-form");
    var heightInput = document.getElementById("bmi-height");
    var weightInput = document.getElementById("bmi-weight");
    var bmiValueEl = document.getElementById("bmi-value");
    var bmiCategoryEl = document.getElementById("bmi-category");
    var bmiAdviceEl = document.getElementById("bmi-advice");
    var bmiPointerEl = document.getElementById("bmi-pointer");

    function updateBmiResult() {
      if (!heightInput || !weightInput) return;
      var h = parseFloat(heightInput.value);
      var w = parseFloat(weightInput.value);

      if (isNaN(h) || isNaN(w) || h < 100 || h > 230 || w < 25 || w > 200) {
        if (bmiValueEl) bmiValueEl.textContent = "--";
        if (bmiCategoryEl) {
          bmiCategoryEl.textContent = "Dữ liệu chưa hợp lệ";
          bmiCategoryEl.className = "badge badge-warning";
        }
        if (bmiAdviceEl) {
          bmiAdviceEl.textContent = "Vui lòng nhập chiều cao từ 100–230 cm và cân nặng từ 25–200 kg.";
        }
        return;
      }

      var hm = h / 100;
      var bmi = w / (hm * hm);
      var rounded = bmi.toFixed(1);
      var category = "";
      var badgeClass = "badge";
      var advice = "";

      if (bmi < 18.5) {
        category = "Thiếu cân (Gầy)";
        badgeClass = "badge";
        advice = "Nên bổ sung thêm đạm, tinh bột lành mạnh sau khi tập cầu lông/bóng đá và ưu tiên bài tập tăng cơ nhẹ.";
      } else if (bmi < 25) {
        category = "Bình thường (Cân đối)";
        badgeClass = "badge badge-success";
        advice = "Thể trạng rất tốt! Hãy duy trì đều lịch chạy bộ 3 buổi/tuần kết hợp đá bóng sân ĐH Hải Phòng hoặc cầu lông để giữ sức bền.";
      } else if (bmi < 30) {
        category = "Thừa cân";
        badgeClass = "badge badge-warning";
        advice = "Gợi ý tăng thời lượng chạy bộ nhịp độ vừa (30–40 phút/buổi) và hạn chế đồ uống nhiều đường sau trận đấu.";
      } else {
        category = "Béo phì";
        badgeClass = "badge badge-sport";
        advice = "Ưu tiên đi bộ nhanh, đạp xe hoặc cầu lông cường độ nhẹ để bảo vệ khớp gối trước khi chạy quãng dài.";
      }

      if (bmiValueEl) bmiValueEl.textContent = rounded;
      if (bmiCategoryEl) {
        bmiCategoryEl.textContent = category;
        bmiCategoryEl.className = badgeClass;
      }
      if (bmiAdviceEl) bmiAdviceEl.textContent = advice;

      if (bmiPointerEl) {
        var pct = ((bmi - 14) / (36 - 14)) * 100;
        pct = Math.max(4, Math.min(96, pct));
        bmiPointerEl.style.left = pct.toFixed(1) + "%";
      }
    }

    if (bmiForm) {
      bmiForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        updateBmiResult();
      });
      updateBmiResult();
    }
  }


  function initGoalsContactPage() {
    var goalsData = window.SITE_DATA && window.SITE_DATA.goals;
    if (!goalsData) return;

    var skillsEl = document.getElementById("skills-list");
    if (skillsEl && Array.isArray(goalsData.skills)) {
      skillsEl.innerHTML = goalsData.skills
        .map(function (s) {
          return (
            '<div class="skill-item">' +
            '<div class="skill-head"><span>' + esc(s.name) + '</span><span>' + esc(s.level) + '%</span></div>' +
            '<div class="skill-track"><div class="skill-fill" data-width="' + esc(s.level) + '"></div></div>' +
            "</div>"
          );
        })
        .join("");

      requestAnimationFrame(function () {
        skillsEl.querySelectorAll(".skill-fill").forEach(function (bar) {
          bar.style.width = (bar.getAttribute("data-width") || "0") + "%";
        });
      });
    }

    var roadmapEl = document.getElementById("roadmap-grid");
    var roadmapBtns = document.querySelectorAll("[data-goal-status]");

    function badgeClassFor(status) {
      if (status === "done") return "badge badge-success";
      if (status === "in-progress") return "badge badge-warning";
      return "badge";
    }

    function renderRoadmap(statusFilter) {
      if (!roadmapEl || !Array.isArray(goalsData.roadmap)) return;
      var items = goalsData.roadmap.filter(function (r) {
        return statusFilter === "all" || r.status === statusFilter;
      });
      roadmapEl.innerHTML = items
        .map(function (r) {
          return (
            '<article class="card card-hover">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
            '<span style="font-size:13px;font-weight:700;color:var(--text-muted);">' + esc(r.stage) + "</span>" +
            '<span class="' + badgeClassFor(r.status) + '">' + esc(r.statusLabel) + "</span>" +
            "</div>" +
            '<h3 style="font-size:18px;margin-bottom:6px;">' + esc(r.title) + "</h3>" +
            '<p style="color:var(--text-muted);margin:0;">' + esc(r.desc) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    roadmapBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        roadmapBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderRoadmap(btn.getAttribute("data-goal-status") || "all");
      });
    });
    renderRoadmap("all");

    var projectsEl = document.getElementById("projects-grid");
    if (projectsEl && Array.isArray(goalsData.projects)) {
      projectsEl.innerHTML = goalsData.projects
        .map(function (p) {
          return (
            '<article class="card card-hover">' +
            '<span class="badge badge-accent" style="margin-bottom:10px;">' + esc(p.tech) + "</span>" +
            '<h3 style="font-size:18px;margin-bottom:6px;">' + esc(p.title) + "</h3>" +
            '<p style="color:var(--text-muted);margin:0;">' + esc(p.desc) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // Contact Form & LocalStorage Inbox
    var msgKey = "site-contact-messages";
    var form = document.getElementById("contact-form");
    var alertEl = document.getElementById("contact-alert");
    var msgListEl = document.getElementById("messages-list");
    var clearBtn = document.getElementById("clear-messages-btn");

    function loadMessages() {
      try {
        var raw = localStorage.getItem(msgKey);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    function saveMessages(list) {
      try {
        localStorage.setItem(msgKey, JSON.stringify(list));
      } catch (e) {}
    }

    function renderMessages() {
      if (!msgListEl) return;
      var list = loadMessages();
      if (clearBtn) {
        clearBtn.style.display = list.length > 0 ? "inline-flex" : "none";
      }
      if (list.length === 0) {
        msgListEl.innerHTML =
          '<div class="empty-state">Chưa có lời nhắn nào được gửi trên trình duyệt này. Hãy thử gửi một lời nhắn ở biểu mẫu bên cạnh!</div>';
        return;
      }

      msgListEl.innerHTML = list
        .map(function (m, idx) {
          return (
            '<div class="message-item">' +
            '<div class="message-item-head">' +
            "<div><strong>" + esc(m.name) + '</strong> <span style="color:var(--text-muted);">(' + esc(m.email) + ")</span></div>" +
            '<button type="button" class="btn btn-outline btn-sm" data-del-msg="' + idx + '" aria-label="Xóa lời nhắn">Xóa</button>' +
            "</div>" +
            '<div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:4px;">' + esc(m.subject) + "</div>" +
            '<p style="margin:0 0 6px;font-size:14px;">' + esc(m.content) + "</p>" +
            '<span style="font-size:12px;color:var(--text-muted);">Gửi lúc: ' + esc(m.time) + "</span>" +
            "</div>"
          );
        })
        .join("");

      msgListEl.querySelectorAll("[data-del-msg]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.getAttribute("data-del-msg"), 10);
          var listNow = loadMessages();
          listNow.splice(idx, 1);
          saveMessages(listNow);
          renderMessages();
        });
      });
    }

    function setError(inputId, errId, msg) {
      var input = document.getElementById(inputId);
      var err = document.getElementById(errId);
      if (input) input.classList.toggle("is-invalid", Boolean(msg));
      if (err) err.textContent = msg || "";
    }

    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (alertEl) {
          alertEl.className = "form-alert";
          alertEl.textContent = "";
        }

        var nameVal = (document.getElementById("ct-name").value || "").trim();
        var emailVal = (document.getElementById("ct-email").value || "").trim();
        var subjectVal = (document.getElementById("ct-subject").value || "").trim();
        var contentVal = (document.getElementById("ct-content").value || "").trim();

        var valid = true;
        if (nameVal.length < 2) {
          setError("ct-name", "err-name", "Vui lòng nhập họ tên ít nhất 2 ký tự.");
          valid = false;
        } else {
          setError("ct-name", "err-name", "");
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(emailVal)) {
          setError("ct-email", "err-email", "Vui lòng nhập đúng định dạng email (vd: ten@domain.com).");
          valid = false;
        } else {
          setError("ct-email", "err-email", "");
        }

        if (!subjectVal) {
          setError("ct-subject", "err-subject", "Vui lòng chọn chủ đề liên hệ.");
          valid = false;
        } else {
          setError("ct-subject", "err-subject", "");
        }

        if (contentVal.length < 10) {
          setError("ct-content", "err-content", "Nội dung lời nhắn cần ít nhất 10 ký tự.");
          valid = false;
        } else {
          setError("ct-content", "err-content", "");
        }

        if (!valid) return;

        var now = new Date();
        var timeStr =
          now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) +
          " · " +
          now.toLocaleDateString("vi-VN");

        var list = loadMessages();
        list.unshift({
          name: nameVal,
          email: emailVal,
          subject: subjectVal,
          content: contentVal,
          time: timeStr
        });
        saveMessages(list);
        renderMessages();
        form.reset();

        if (alertEl) {
          alertEl.className = "form-alert is-success";
          alertEl.textContent =
            "Gửi lời nhắn thành công! Lời nhắn của bạn đã được lưu vào danh sách bên cạnh.";
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        saveMessages([]);
        renderMessages();
      });
    }

    renderMessages();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body ? document.body.dataset.page : "";
    if (page === "home") initHomePage();
    else if (page === "thpt") initThptPage();
    else if (page === "sothich") initHobbiesPage();
    else if (page === "thethao") initSportsPage();
    else if (page === "muctieu") initGoalsContactPage();
  });
})();
