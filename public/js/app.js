/**
 * MOVIESTA.MOBI — Homepage Controller (Vanilla JS)
 */
(function () {
  'use strict';

  var db = window.MoviestaDB;
  var esc = db.escapeHtml;

  var FOLDER_SVG =
    '<svg class="folder-icon" viewBox="0 0 24 20" fill="none" aria-hidden="true">' +
    '<path d="M1 3.5C1 2.12 2.12 1 3.5 1H8.8L11 3.5H20.5C21.88 3.5 23 4.62 23 6V16.5C23 17.88 21.88 19 20.5 19H3.5C2.12 19 1 17.88 1 16.5V3.5Z" fill="#FCD96E" stroke="#E09B1F" stroke-width="1.6"/>' +
    '</svg>';

  var state = {
    query: '',
  };

  function getCategoryHref(cat) {
    if (cat.year && cat.id.indexOf('year-') === 0) {
      return 'redirect.html?type=year&year=' + encodeURIComponent(cat.year);
    }
    return 'redirect.html?category=' + encodeURIComponent(cat.id);
  }

  function applyPosterImage(imgEl, imageKey, fallbackPath) {
    imgEl.src = fallbackPath || 'images/poster_kaaval_nadu.jpg';
    db.getImage(imageKey).then(function (dataUrl) {
      if (dataUrl) {
        imgEl.src = dataUrl;
      }
    });
  }

  function renderBranding() {
    var settings = db.getSettings();
    document.title = settings.siteName + ' — Tamil Movies Information & Directory';
    var nameEl = document.getElementById('brand-name');
    var tagEl = document.getElementById('brand-tagline');
    var searchBrandEl = document.getElementById('search-brand');
    var copyNameEl = document.getElementById('copyright-name');
    if (nameEl) nameEl.textContent = settings.siteName;
    if (tagEl) tagEl.textContent = settings.siteTagline;
    if (searchBrandEl) searchBrandEl.textContent = settings.siteName;
    if (copyNameEl) copyNameEl.textContent = '© ' + settings.siteName;
  }

  function renderMoviesList() {
    var section = document.getElementById('search-results-section');
    var container = document.getElementById('movies-list');
    var banner = document.getElementById('search-results-banner');
    var bannerText = document.getElementById('search-results-text');
    if (!container || !section) return;

    var q = state.query.trim().toLowerCase();
    if (!q) {
      section.style.display = 'none';
      if (banner) banner.style.display = 'none';
      container.innerHTML = '';
      return;
    }

    section.style.display = 'block';
    var allMovies = db.getMovies();
    var filtered = allMovies.filter(function (m) {
      var haystack = [m.title, m.year, m.genre, m.language, m.director, m.category]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (banner && bannerText) {
      banner.style.display = 'flex';
      bannerText.textContent =
        'Showing ' + filtered.length + ' result' + (filtered.length === 1 ? '' : 's') +
        ' for "' + state.query.trim() + '"';
    }

    container.innerHTML = '';
    if (filtered.length === 0) {
      container.innerHTML =
        '<li class="empty-state">No movies matched your search. Try a title, year (e.g., 2026), or genre.</li>';
      return;
    }

    filtered.forEach(function (movie) {
      var li = document.createElement('li');
      var href = 'redirect.html?movie=' + encodeURIComponent(movie.id);
      li.innerHTML =
        '<a class="movie-row" href="' + href + '">' +
          '<img class="movie-thumb" alt="' + esc(movie.title) + ' poster" loading="lazy" />' +
          '<div class="movie-info">' +
            '<div class="movie-title-link">' +
              esc(movie.title) + ' (' + esc(movie.year) + ')' +
              (movie.isNew ? '<span class="badge-new">New</span>' : '') +
            '</div>' +
            '<div class="movie-meta">' +
              esc(movie.genre) + ' · ' + esc(movie.runtime) + ' · ★ ' + esc(movie.rating) +
            '</div>' +
          '</div>' +
          '<span class="movie-arrow" aria-hidden="true">›</span>' +
        '</a>';

      var img = li.querySelector('img.movie-thumb');
      applyPosterImage(img, movie.imageKey, movie.posterPath);
      container.appendChild(li);
    });
  }

  function renderCategories() {
    var categories = db.getCategories();
    var tamilList = document.getElementById('tamil-categories-list');
    var usefulList = document.getElementById('useful-categories-list');
    var usefulGrid = document.getElementById('useful-links-grid');

    if (tamilList) {
      tamilList.innerHTML = '';
      categories
        .filter(function (c) { return c.section === 'tamil'; })
        .forEach(function (cat) {
          var li = document.createElement('li');
          li.className = 'folder-item';
          li.innerHTML =
            '<a class="folder-link" href="' + getCategoryHref(cat) + '">' +
              '<span class="folder-left">' +
                FOLDER_SVG +
                '<span>' + esc(cat.label) + '</span>' +
              '</span>' +
              (cat.year ? '<span class="folder-year-hint">' + esc(cat.year) + '</span>' : '') +
            '</a>';
          tamilList.appendChild(li);
        });
    }

    if (usefulList) {
      usefulList.innerHTML = '';
      categories
        .filter(function (c) { return c.section === 'useful'; })
        .forEach(function (cat) {
          var li = document.createElement('li');
          li.className = 'folder-item';
          li.innerHTML =
            '<a class="folder-link" href="' + getCategoryHref(cat) + '">' +
              '<span class="folder-left">' +
                FOLDER_SVG +
                '<span>' + esc(cat.label) + '</span>' +
              '</span>' +
            '</a>';
          usefulList.appendChild(li);
        });

      // Built-in action folders
      var requestLi = document.createElement('li');
      requestLi.className = 'folder-item';
      requestLi.innerHTML =
        '<button type="button" class="folder-link" data-open-modal="request">' +
          '<span class="folder-left">' + FOLDER_SVG + '<span>Make Movie Request</span></span>' +
        '</button>';
      usefulList.appendChild(requestLi);
    }

    if (usefulGrid) {
      var quickItems = [
        { label: 'Tamil Web Series (New)', href: 'redirect.html?category=web-series' },
        { label: 'Tamil Movies 2026', href: 'redirect.html?type=year&year=2026' },
        { label: 'Tamil Dubbed Movies', href: 'redirect.html?category=dubbed-movies' },
        { label: 'Tamil Movies 2025', href: 'redirect.html?type=year&year=2025' },
      ];
      usefulGrid.innerHTML = quickItems
        .map(function (item) {
          return '<a class="useful-btn" href="' + item.href + '">' + esc(item.label) + '</a>';
        })
        .join('');
    }
  }

  // ---- Modals ----
  function openModal(kind) {
    var backdrop = document.getElementById('info-modal');
    var titleEl = document.getElementById('modal-title');
    var bodyEl = document.getElementById('modal-body');
    if (!backdrop || !titleEl || !bodyEl) return;

    if (kind === 'updates') {
      titleEl.textContent = 'Updates Channel Notice';
      bodyEl.innerHTML =
        '<div class="modal-note"><strong>Bookmark moviesda33.gram:</strong> Use the search bar and year folders to browse Tamil movies and web series information.</div>' +
        '<p>Browse year-wise categories and view updates in both Tamil and English sections.</p>';
    } else if (kind === 'contact') {
      titleEl.textContent = 'Contact Us';
      bodyEl.innerHTML =
        '<div class="modal-note">Send feedback, metadata updates, or official link suggestions. Saved locally in this offline preview.</div>' +
        '<form id="modal-contact-form">' +
          '<div class="modal-field"><label for="contact-email">Your Email (optional)</label><input id="contact-email" type="email" placeholder="you@example.com"></div>' +
          '<div class="modal-field"><label for="contact-msg">Message</label><textarea id="contact-msg" rows="3" required placeholder="Type your message..."></textarea></div>' +
          '<button type="submit" class="modal-submit">Send Message</button>' +
          '<div id="modal-contact-result"></div>' +
        '</form>';
      var contactForm = bodyEl.querySelector('#modal-contact-form');
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        bodyEl.querySelector('#modal-contact-result').innerHTML =
          '<div class="modal-success">Thank you! Your message has been received locally.</div>';
        contactForm.reset();
      });
    } else if (kind === 'dmca') {
      titleEl.textContent = 'DMCA & Legal Notice';
      bodyEl.innerHTML =
        '<div class="modal-note"><strong>Informational Portal Only:</strong> moviesda33.gram does not host, reproduce, or distribute copyrighted movie files or unauthorized downloads.</div>' +
        '<p>All pages on this website provide movie discovery details organized by year and category.</p>';
    } else if (kind === 'request') {
      var requests = db.getRequests();
      var recentHtml = requests.length
        ? '<div style="margin-top:14px;border-top:1px solid #e2e8f0;padding-top:10px;"><strong>Recent Requests (' + requests.length + ')</strong><ul style="padding-left:16px;margin:6px 0 0;">' +
          requests.slice(0, 5).map(function (r) {
            return '<li>' + esc(r.title) + ' (' + esc(r.year) + ') — ' + esc(r.language) + '</li>';
          }).join('') + '</ul></div>'
        : '';
      titleEl.textContent = 'Make Movie Request';
      bodyEl.innerHTML =
        '<form id="modal-req-form">' +
          '<div class="modal-field"><label for="req-title">Movie or Series Title</label><input id="req-title" type="text" required placeholder="e.g., Marudham"></div>' +
          '<div class="modal-field"><label for="req-year">Release Year</label><input id="req-year" type="number" value="2026" min="1950" max="2035"></div>' +
          '<div class="modal-field"><label for="req-lang">Language</label><select id="req-lang"><option>Tamil</option><option>Tamil Dubbed</option><option>Web Series</option></select></div>' +
          '<button type="submit" class="modal-submit">Submit Request</button>' +
          '<div id="modal-req-result"></div>' +
        '</form>' + recentHtml;
      var reqForm = bodyEl.querySelector('#modal-req-form');
      reqForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var title = bodyEl.querySelector('#req-title').value.trim();
        if (!title) return;
        db.addRequest({
          title: title,
          year: bodyEl.querySelector('#req-year').value,
          language: bodyEl.querySelector('#req-lang').value,
        });
        bodyEl.querySelector('#modal-req-result').innerHTML =
          '<div class="modal-success">Request saved locally!</div>';
        reqForm.reset();
      });
    }

    backdrop.classList.add('open');
  }

  function closeModal() {
    var backdrop = document.getElementById('info-modal');
    if (backdrop) backdrop.classList.remove('open');
  }

  function wireEvents() {
    var searchForm = document.getElementById('search-form');
    var searchInput = document.getElementById('search-input');
    var searchClear = document.getElementById('search-clear');
    var clearFilterBtn = document.getElementById('clear-filter-btn');

    function syncClearBtn() {
      if (!searchClear || !searchInput) return;
      if (searchInput.value.trim()) {
        searchClear.classList.add('visible');
      } else {
        searchClear.classList.remove('visible');
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        syncClearBtn();
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        state.query = searchInput.value.trim();
        syncClearBtn();
        renderMoviesList();
        var list = document.getElementById('search-results-section');
        if (list && state.query) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        state.query = '';
        syncClearBtn();
        renderMoviesList();
      });
    }

    if (clearFilterBtn && searchInput) {
      clearFilterBtn.addEventListener('click', function () {
        searchInput.value = '';
        state.query = '';
        syncClearBtn();
        renderMoviesList();
      });
    }

    // Delegate modal triggers
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-modal]');
      if (trigger) {
        e.preventDefault();
        openModal(trigger.getAttribute('data-open-modal'));
      }
    });

    var closeBtn = document.getElementById('modal-close');
    var backdrop = document.getElementById('info-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal();
      });
    }
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    db.initDefaults();
    renderBranding();
    renderCategories();
    renderMoviesList();
    wireEvents();
  });
})();
