/**
 * MOVIESDA33.GRAM — Language & Category Page Controller (Vanilla JS)
 * Handles:
 *   redirect.html
 *   redirect.html?type=year&year=2026
 *   redirect.html?category=<id>
 *   redirect.html?movie=<id>
 */
(function () {
  'use strict';

  var db = window.MoviestaDB;

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function renderBrandTitle(el, siteName) {
    if (!el) return;
    var name = String(siteName || 'MOVIESDA33.GRAM').trim();
    if (name.toLowerCase() === 'moviesda33.gram') {
      el.textContent = 'MOVIESDA';
      var accent = document.createElement('span');
      accent.textContent = '33.GRAM';
      el.appendChild(accent);
    } else {
      el.textContent = name;
    }
  }

  function wireLanguageButtons() {
    var tamilSection = document.getElementById('tamil-section');
    var englishSection = document.getElementById('english-section');
    var tamilBtn = document.getElementById('tamil-redirect-btn');
    var englishBtn = document.getElementById('english-redirect-btn');
    var tamilStatus = document.getElementById('tamil-status');
    var englishStatus = document.getElementById('english-status');

    if (tamilBtn) {
      tamilBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (tamilSection) tamilSection.classList.add('is-selected');
        if (englishSection) englishSection.classList.remove('is-selected');
        if (tamilStatus) tamilStatus.textContent = 'தமிழ் பிரிவு இந்த பக்கத்தில் தேர்ந்தெடுக்கப்பட்டது.';
        if (englishStatus) englishStatus.textContent = '';
      });
    }

    if (englishBtn) {
      englishBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (englishSection) englishSection.classList.add('is-selected');
        if (tamilSection) tamilSection.classList.remove('is-selected');
        if (englishStatus) englishStatus.textContent = 'English section selected on this page.';
        if (tamilStatus) tamilStatus.textContent = '';
      });
    }
  }

  function renderPage() {
    var params = getParams();
    var settings = db.getSettings();

    var movieId = params.get('movie');
    var categoryId = params.get('category');
    var yearParam = params.get('year');

    // Branding
    var brandTitleEl = document.getElementById('brand-title');
    var brandSubEl = document.getElementById('brand-subtitle');
    var footerBrandEl = document.getElementById('footer-brand');
    renderBrandTitle(brandTitleEl, settings.siteName);
    if (brandSubEl) brandSubEl.textContent = settings.siteTagline;
    if (footerBrandEl) footerBrandEl.textContent = String(settings.siteName || 'MOVIESDA33.GRAM').toUpperCase();

    // Resolve Context (shown only when a movie, year, or category is selected)
    var hasContext = false;
    var contextTitle = '';
    var contextMeta = '';
    var contextDesc = '';

    if (movieId) {
      var movie = db.getMovieById(movieId);
      if (movie) {
        hasContext = true;
        contextTitle = movie.title + ' (' + movie.year + ')';
        contextMeta = movie.genre + ' · ' + movie.runtime + ' · ★ ' + movie.rating;
        contextDesc = movie.synopsis || '';
      }
    } else if (yearParam) {
      var yearCat = db.getCategoryByYear(yearParam);
      hasContext = true;
      if (yearCat) {
        contextTitle = yearCat.label;
        contextMeta = 'Year Category Directory · ' + yearParam;
        contextDesc = yearCat.description || '';
      } else {
        contextTitle = 'Tamil Movies ' + yearParam;
        contextMeta = 'Year Category Directory';
      }
    } else if (categoryId) {
      var cat = db.getCategoryById(categoryId);
      if (cat) {
        hasContext = true;
        contextTitle = cat.label;
        contextMeta = cat.year ? 'Category Directory · ' + cat.year : 'Category Directory';
        contextDesc = cat.description || '';
      }
    }

    var contextBanner = document.getElementById('context-banner');
    if (contextBanner) {
      if (hasContext) {
        contextBanner.style.display = 'block';
        document.getElementById('context-title').textContent = contextTitle;
        document.getElementById('context-meta').textContent = contextMeta;
        document.getElementById('context-desc').textContent = contextDesc;
        document.title = contextTitle + ' — ' + String(settings.siteName || 'MOVIESDA33.GRAM').toUpperCase();
      } else {
        contextBanner.style.display = 'none';
        document.title = String(settings.siteName || 'MOVIESDA33.GRAM').toUpperCase();
      }
    }

    // Tamil section
    document.getElementById('tamil-badge').textContent = settings.tamilBadge;
    document.getElementById('tamil-heading').textContent = settings.tamilHeading;
    document.getElementById('tamil-description').textContent = settings.tamilDescription;
    document.getElementById('tamil-redirect-btn').textContent = settings.tamilButtonText;

    // English section
    document.getElementById('english-badge').textContent = settings.englishBadge;
    document.getElementById('english-heading').textContent = settings.englishHeading;
    document.getElementById('english-description').textContent = settings.englishDescription;
    document.getElementById('english-redirect-btn').textContent = settings.englishButtonText;
  }

  document.addEventListener('DOMContentLoaded', function () {
    db.initDefaults();
    renderPage();
    wireLanguageButtons();
  });
})();
