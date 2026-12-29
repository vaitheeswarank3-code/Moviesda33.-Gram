/**
 * MOVIESTA.MOBI — Offline Database Layer
 * Uses LocalStorage for structured metadata (movies, categories, settings)
 * and IndexedDB for persistent image uploads (movie posters & year category banners).
 * No Firebase, no external backend required.
 */
(function (global) {
  'use strict';

  var STORAGE_KEYS = {
    movies: 'moviesta_movies_v1',
    categories: 'moviesta_categories_v1',
    settings: 'moviesta_settings_v1',
    requests: 'moviesta_requests_v1',
  };

  var IDB_NAME = 'MoviestaMediaDB';
  var IDB_VERSION = 1;
  var IDB_STORE = 'images';

  var DEFAULT_SETTINGS = {
    siteName: 'moviesda33.gram',
    siteTagline: 'Latest Tamil Movies 2026 & Entertainment',
    tamilBadge: 'TAMIL',
    tamilHeading: 'புதிய இணையதளத்திற்கு செல்லவும்',
    tamilDescription:
      'Moviesda புதிய இணையதளத்திற்கு மாறியுள்ளது. கீழே உள்ள பொத்தானைக் கிளிக் செய்யவும்.',
    tamilButtonText: 'புதிய தளத்திற்கு செல்லவும் →',
    englishBadge: 'ENGLISH',
    englishHeading: 'Current Moviesda Website',
    englishDescription:
      'Welcome to the new website. Click the button below to continue.',
    englishButtonText: 'Go to the New Website →',
    defaultTamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
    defaultEnglishUrl: 'https://www.themoviedb.org/',
  };

  var DEFAULT_CATEGORIES = [
    {
      id: 'year-2026',
      label: 'Tamil Movies 2026',
      section: 'tamil',
      year: 2026,
      description: 'Latest 2026 Tamil cinema releases, ratings, and official destination guides.',
      imagePath: 'images/poster_kaaval_nadu.jpg',
      imageKey: 'category:year-2026',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2026',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2026',
    },
    {
      id: 'web-series',
      label: 'Tamil Web Series (Latest)',
      section: 'tamil',
      year: 2026,
      description: 'Original episodic Tamil web series with season guides and streaming links.',
      imagePath: 'images/poster_nizhal_theru.jpg',
      imageKey: 'category:web-series',
      tamilUrl: 'https://www.themoviedb.org/discover/tv?with_original_language=ta',
      englishUrl: 'https://www.themoviedb.org/discover/tv?with_original_language=ta',
    },
    {
      id: 'az-movies',
      label: 'Tamil A to Z Movies',
      section: 'tamil',
      year: 0,
      description: 'Browse all indexed Tamil titles alphabetically.',
      imagePath: 'images/poster_marudham.jpg',
      imageKey: 'category:az-movies',
      tamilUrl: 'https://www.imdb.com/search/title/?primary_language=ta',
      englishUrl: 'https://www.imdb.com/search/title/?primary_language=ta',
    },
    {
      id: 'year-2025',
      label: 'Tamil 2025 Movies',
      section: 'tamil',
      year: 2025,
      description: 'Complete 2025 Tamil movie archive and official information pages.',
      imagePath: 'images/poster_vettaiyum_kathiyum.jpg',
      imageKey: 'category:year-2025',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2025',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2025',
    },
    {
      id: 'year-2024',
      label: 'Tamil 2024 Movies',
      section: 'tamil',
      year: 2024,
      description: 'Top-rated Tamil films released during 2024.',
      imagePath: 'images/poster_kadal_payanam.jpg',
      imageKey: 'category:year-2024',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2024',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2024',
    },
    {
      id: 'year-2023',
      label: 'Tamil 2023 Movies',
      section: 'tamil',
      year: 2023,
      description: 'Popular Tamil theatrical and OTT releases from 2023.',
      imagePath: 'images/poster_poomalai.jpg',
      imageKey: 'category:year-2023',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2023',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2023',
    },
    {
      id: 'year-2022',
      label: 'Tamil 2022 Movies',
      section: 'tamil',
      year: 2022,
      description: '2022 Tamil movies archive and streaming info.',
      imagePath: 'images/poster_kaaval_nadu.jpg',
      imageKey: 'category:year-2022',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2022',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2022',
    },
    {
      id: 'year-2021',
      label: 'Tamil 2021 Movies',
      section: 'tamil',
      year: 2021,
      description: '2021 Tamil movies archive and streaming info.',
      imagePath: 'images/poster_kadal_payanam.jpg',
      imageKey: 'category:year-2021',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2021',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2021',
    },
    {
      id: 'year-2020',
      label: 'Tamil 2020 Movies',
      section: 'tamil',
      year: 2020,
      description: '2020 Tamil movies archive and streaming info.',
      imagePath: 'images/poster_marudham.jpg',
      imageKey: 'category:year-2020',
      tamilUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2020',
      englishUrl: 'https://www.themoviedb.org/discover/movie?with_original_language=ta&primary_release_year=2020',
    },
    {
      id: 'all-years',
      label: 'Browse Movies all Years',
      section: 'tamil',
      year: 0,
      description: 'Full chronological catalog of Tamil cinema across all years.',
      imagePath: 'images/poster_vettaiyum_kathiyum.jpg',
      imageKey: 'category:all-years',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.themoviedb.org/movie',
    },
    {
      id: 'collections',
      label: 'Tamil Movies Collection',
      section: 'tamil',
      year: 0,
      description: 'Curated director, actor, and award-winning collections.',
      imagePath: 'images/poster_poomalai.jpg',
      imageKey: 'category:collections',
      tamilUrl: 'https://www.imdb.com/list/ls090267806/',
      englishUrl: 'https://www.themoviedb.org/collection',
    },
    {
      id: 'hd-mobile',
      label: 'Tamil HD Mobile Movies',
      section: 'tamil',
      year: 2026,
      description: 'HD streaming reference specs and official mobile apps.',
      imagePath: 'images/poster_nizhal_theru.jpg',
      imageKey: 'category:hd-mobile',
      tamilUrl: 'https://www.primevideo.com/',
      englishUrl: 'https://www.netflix.com/',
    },
    {
      id: 'dubbed-movies',
      label: 'Tamil Dubbed Movies [Hollywood]',
      section: 'useful',
      year: 2026,
      description: 'International and pan-Indian films released with Tamil audio.',
      imagePath: 'images/poster_kaaval_nadu.jpg',
      imageKey: 'category:dubbed-movies',
      tamilUrl: 'https://www.hotstar.com/',
      englishUrl: 'https://www.imdb.com/movies-coming-soon/',
    },
    {
      id: 'daily-updates',
      label: 'Tamil Daily Movies',
      section: 'useful',
      year: 2026,
      description: 'Daily indexed releases and official premiere announcements.',
      imagePath: 'images/poster_kadal_payanam.jpg',
      imageKey: 'category:daily-updates',
      tamilUrl: 'https://www.themoviedb.org/movie/now-playing?language=ta-IN',
      englishUrl: 'https://www.themoviedb.org/movie/now-playing',
    },
    {
      id: 'classics',
      label: 'Tamil Classic Collections',
      section: 'useful',
      year: 1999,
      description: 'Landmark restored classics from Tamil cinema history.',
      imagePath: 'images/poster_marudham.jpg',
      imageKey: 'category:classics',
      tamilUrl: 'https://www.sonyliv.com/',
      englishUrl: 'https://www.sonyliv.com/',
    },
  ];

  var DEFAULT_MOVIES = [
    {
      id: 'mov-01',
      title: 'Kaaval Nadu',
      year: 2026,
      category: 'year-2026',
      language: 'Tamil',
      genre: 'Action, Thriller',
      runtime: '2h 28m',
      rating: '8.6',
      director: 'Karthikeyan Selvam',
      synopsis:
        'During a relentless monsoon along the East Coast Road, a coastal patrol officer uncovers a smuggling network tied to a twelve-year-old cold case.',
      posterPath: 'images/poster_kaaval_nadu.jpg',
      imageKey: 'movie:mov-01',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.primevideo.com/',
      isNew: true,
      createdAt: '2026-12-27',
    },
    {
      id: 'mov-02',
      title: 'Kadal Payanam',
      year: 2026,
      category: 'year-2026',
      language: 'Tamil',
      genre: 'Drama, Adventure',
      runtime: '2h 16m',
      rating: '8.9',
      director: 'Meenakshi Sundaram',
      synopsis:
        'An aging boatbuilder from Rameswaram and his grandson sail a restored wooden vessel across the sapphire strait to honor a family promise.',
      posterPath: 'images/poster_kadal_payanam.jpg',
      imageKey: 'movie:mov-02',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.netflix.com/',
      isNew: true,
      createdAt: '2026-12-25',
    },
    {
      id: 'mov-03',
      title: 'Nizhal Theru',
      year: 2026,
      category: 'web-series',
      language: 'Tamil',
      genre: 'Mystery, Noir',
      runtime: '2h 09m',
      rating: '8.3',
      director: 'Harish Narayanan',
      synopsis:
        'A night-shift Chennai photojournalist captures an accidental reflection on a rain-soaked scooter mirror that leads into a city-wide mystery.',
      posterPath: 'images/poster_nizhal_theru.jpg',
      imageKey: 'movie:mov-03',
      tamilUrl: 'https://www.themoviedb.org/tv?language=ta-IN',
      englishUrl: 'https://www.sonyliv.com/',
      isNew: true,
      createdAt: '2026-12-22',
    },
    {
      id: 'mov-04',
      title: 'Marudham',
      year: 2026,
      category: 'year-2026',
      language: 'Tamil',
      genre: 'Drama, Family',
      runtime: '2h 34m',
      rating: '8.7',
      director: 'Thirumalai Pandian',
      synopsis:
        'Across two harvests in Thanjavur, a cooperative of young farmers restores heritage rice varieties and revives an ancient temple canal.',
      posterPath: 'images/poster_marudham.jpg',
      imageKey: 'movie:mov-04',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.hotstar.com/',
      isNew: true,
      createdAt: '2026-12-18',
    },
    {
      id: 'mov-05',
      title: 'Poomalai',
      year: 2025,
      category: 'year-2025',
      language: 'Tamil',
      genre: 'Romance, Drama',
      runtime: '2h 12m',
      rating: '8.1',
      director: 'Lakshmi Priya',
      synopsis:
        'During the once-in-twelve-years kurinji bloom in Kodaikanal, two botanists discover a forgotten notebook of letters written in 1990.',
      posterPath: 'images/poster_poomalai.jpg',
      imageKey: 'movie:mov-05',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.netflix.com/',
      isNew: false,
      createdAt: '2026-12-14',
    },
    {
      id: 'mov-06',
      title: 'Vettaiyum Kathiyum',
      year: 2024,
      category: 'year-2024',
      language: 'Tamil',
      genre: 'Historical, Action',
      runtime: '2h 48m',
      rating: '8.8',
      director: 'Rajavarman S.',
      synopsis:
        'Inside an ancient granite hill fort during a fragile truce, a loyal guard captain races to safeguard a copper-plate treaty.',
      posterPath: 'images/poster_vettaiyum_kathiyum.jpg',
      imageKey: 'movie:mov-06',
      tamilUrl: 'https://www.themoviedb.org/movie?language=ta-IN',
      englishUrl: 'https://www.imdb.com/',
      isNew: false,
      createdAt: '2026-12-10',
    },
  ];

  // Safe URL validation: only allow http(s) or local relative paths (never javascript:)
  function sanitizeUrl(url, fallback) {
    var safeFallback = fallback || 'https://www.themoviedb.org/';
    if (typeof url !== 'string') return safeFallback;
    var trimmed = url.trim();
    if (!trimmed) return safeFallback;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^(images\/|assets\/|\.\/|\/)/.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
      return 'https://' + trimmed;
    }
    return safeFallback;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function readJson(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function initDefaults() {
    if (!global.localStorage.getItem(STORAGE_KEYS.movies)) {
      writeJson(STORAGE_KEYS.movies, DEFAULT_MOVIES);
    }
    if (!global.localStorage.getItem(STORAGE_KEYS.categories)) {
      writeJson(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
    }
    if (!global.localStorage.getItem(STORAGE_KEYS.settings)) {
      writeJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    }
  }

  // ---- Movies CRUD ----
  function getMovies() {
    initDefaults();
    var list = readJson(STORAGE_KEYS.movies, DEFAULT_MOVIES);
    return Array.isArray(list) ? list : DEFAULT_MOVIES.slice();
  }

  function saveMovies(list) {
    return writeJson(STORAGE_KEYS.movies, list);
  }

  function getMovieById(id) {
    return getMovies().find(function (m) { return m.id === id; }) || null;
  }

  function addMovie(movie) {
    var list = getMovies();
    var id = movie.id || 'mov-' + Date.now();
    var record = {
      id: id,
      title: String(movie.title || '').trim(),
      year: Number(movie.year) || 2026,
      category: String(movie.category || 'year-' + (Number(movie.year) || 2026)),
      language: String(movie.language || 'Tamil').trim(),
      genre: String(movie.genre || 'Drama').trim(),
      runtime: String(movie.runtime || '2h 10m').trim(),
      rating: String(movie.rating || '8.0').trim(),
      director: String(movie.director || 'TBA').trim(),
      synopsis: String(movie.synopsis || '').trim(),
      posterPath: movie.posterPath || 'images/poster_kaaval_nadu.jpg',
      imageKey: 'movie:' + id,
      tamilUrl: sanitizeUrl(movie.tamilUrl, getSettings().defaultTamilUrl),
      englishUrl: sanitizeUrl(movie.englishUrl, getSettings().defaultEnglishUrl),
      isNew: Boolean(movie.isNew),
      createdAt: movie.createdAt || new Date().toISOString().slice(0, 10),
    };
    list.unshift(record);
    saveMovies(list);
    return record;
  }

  function updateMovie(id, patch) {
    var list = getMovies();
    var idx = list.findIndex(function (m) { return m.id === id; });
    if (idx === -1) return null;
    var existing = list[idx];
    var updated = Object.assign({}, existing, patch, {
      id: existing.id,
      title: String(patch.title != null ? patch.title : existing.title).trim(),
      year: Number(patch.year != null ? patch.year : existing.year) || existing.year,
      tamilUrl: sanitizeUrl(
        patch.tamilUrl != null ? patch.tamilUrl : existing.tamilUrl,
        getSettings().defaultTamilUrl
      ),
      englishUrl: sanitizeUrl(
        patch.englishUrl != null ? patch.englishUrl : existing.englishUrl,
        getSettings().defaultEnglishUrl
      ),
    });
    list[idx] = updated;
    saveMovies(list);
    return updated;
  }

  function deleteMovie(id) {
    var list = getMovies().filter(function (m) { return m.id !== id; });
    saveMovies(list);
    return deleteImage('movie:' + id);
  }

  // ---- Categories CRUD ----
  function getCategories() {
    initDefaults();
    var list = readJson(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
    return Array.isArray(list) ? list : DEFAULT_CATEGORIES.slice();
  }

  function saveCategories(list) {
    return writeJson(STORAGE_KEYS.categories, list);
  }

  function getCategoryById(id) {
    return getCategories().find(function (c) { return c.id === id; }) || null;
  }

  function getCategoryByYear(year) {
    var target = Number(year);
    return getCategories().find(function (c) { return Number(c.year) === target && c.id.indexOf('year-') === 0; }) ||
      getCategories().find(function (c) { return Number(c.year) === target; }) ||
      null;
  }

  function addCategory(cat) {
    var list = getCategories();
    var slugBase = String(cat.label || 'category').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    var id = cat.id || slugBase + '-' + Date.now().toString().slice(-4);
    var record = {
      id: id,
      label: String(cat.label || '').trim(),
      section: cat.section === 'useful' ? 'useful' : 'tamil',
      year: Number(cat.year) || 0,
      description: String(cat.description || '').trim(),
      imagePath: cat.imagePath || 'images/poster_kaaval_nadu.jpg',
      imageKey: 'category:' + id,
      tamilUrl: sanitizeUrl(cat.tamilUrl, getSettings().defaultTamilUrl),
      englishUrl: sanitizeUrl(cat.englishUrl, getSettings().defaultEnglishUrl),
    };
    list.push(record);
    saveCategories(list);
    return record;
  }

  function updateCategory(id, patch) {
    var list = getCategories();
    var idx = list.findIndex(function (c) { return c.id === id; });
    if (idx === -1) return null;
    var existing = list[idx];
    var updated = Object.assign({}, existing, patch, {
      id: existing.id,
      tamilUrl: sanitizeUrl(
        patch.tamilUrl != null ? patch.tamilUrl : existing.tamilUrl,
        getSettings().defaultTamilUrl
      ),
      englishUrl: sanitizeUrl(
        patch.englishUrl != null ? patch.englishUrl : existing.englishUrl,
        getSettings().defaultEnglishUrl
      ),
    });
    list[idx] = updated;
    saveCategories(list);
    return updated;
  }

  function deleteCategory(id) {
    var list = getCategories().filter(function (c) { return c.id !== id; });
    saveCategories(list);
    return deleteImage('category:' + id);
  }

  // ---- Redirect Settings ----
  function getSettings() {
    initDefaults();
    var stored = readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    var merged = Object.assign({}, DEFAULT_SETTINGS, stored);
    if (merged.siteName === 'MOVIESTA.MOBI') {
      merged.siteName = 'moviesda33.gram';
    }
    if (merged.siteTagline === 'Name Of Quality') {
      merged.siteTagline = DEFAULT_SETTINGS.siteTagline;
    }
    if (merged.tamilHeading === 'புதிய டொமைன்') {
      merged.tamilHeading = DEFAULT_SETTINGS.tamilHeading;
    }
    if (
      merged.tamilDescription ===
      'Moviesda இப்போது புதிய இணையதளத்திற்கு மாறியுள்ளது. புதிய தளத்திற்குச் செல்ல கீழே உள்ள பொத்தானைக் கிளிக் செய்யவும்.'
    ) {
      merged.tamilDescription = DEFAULT_SETTINGS.tamilDescription;
    }
    if (merged.englishHeading === 'Current Website') {
      merged.englishHeading = DEFAULT_SETTINGS.englishHeading;
    }
    if (
      typeof merged.englishDescription === 'string' &&
      (merged.englishDescription.indexOf('MOVIESTA.MOBI') !== -1 ||
        merged.englishDescription ===
          'Welcome to moviesda33.gram. Click the button below to visit the selected official movie information or streaming website.')
    ) {
      merged.englishDescription = DEFAULT_SETTINGS.englishDescription;
    }
    return merged;
  }

  function saveSettings(patch) {
    var current = getSettings();
    var next = Object.assign({}, current, patch);
    next.defaultTamilUrl = sanitizeUrl(next.defaultTamilUrl, DEFAULT_SETTINGS.defaultTamilUrl);
    next.defaultEnglishUrl = sanitizeUrl(next.defaultEnglishUrl, DEFAULT_SETTINGS.defaultEnglishUrl);
    writeJson(STORAGE_KEYS.settings, next);
    return next;
  }

  // ---- Contact / Movie Requests ----
  function getRequests() {
    var list = readJson(STORAGE_KEYS.requests, []);
    return Array.isArray(list) ? list : [];
  }

  function addRequest(req) {
    var list = getRequests();
    var entry = {
      id: 'req-' + Date.now(),
      title: String(req.title || '').trim(),
      year: String(req.year || '2026').trim(),
      language: String(req.language || 'Tamil').trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    list.unshift(entry);
    writeJson(STORAGE_KEYS.requests, list.slice(0, 20));
    return entry;
  }

  // ---- IndexedDB Image Storage ----
  var dbPromise = null;

  function openMediaDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      var req = global.indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = function (event) {
        var db = event.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error || new Error('Failed to open IndexedDB'));
      };
    });
    return dbPromise;
  }

  function saveImage(key, dataUrl, fileName) {
    return openMediaDB()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(IDB_STORE, 'readwrite');
          var store = tx.objectStore(IDB_STORE);
          var req = store.put({
            key: key,
            dataUrl: dataUrl,
            fileName: fileName || '',
            updatedAt: Date.now(),
          });
          req.onsuccess = function () { resolve(true); };
          req.onerror = function () { reject(req.error); };
        });
      })
      .catch(function () {
        // Silent fallback when private browsing blocks IndexedDB
        try {
          global.localStorage.setItem('moviesta_img_fallback_' + key, dataUrl);
          return true;
        } catch (e) {
          return false;
        }
      });
  }

  function getImage(key) {
    if (!key) return Promise.resolve(null);
    return openMediaDB()
      .then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction(IDB_STORE, 'readonly');
          var store = tx.objectStore(IDB_STORE);
          var req = store.get(key);
          req.onsuccess = function () {
            resolve(req.result ? req.result.dataUrl : null);
          };
          req.onerror = function () {
            resolve(null);
          };
        });
      })
      .catch(function () {
        try {
          return global.localStorage.getItem('moviesta_img_fallback_' + key) || null;
        } catch (e) {
          return null;
        }
      });
  }

  function deleteImage(key) {
    return openMediaDB()
      .then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction(IDB_STORE, 'readwrite');
          var store = tx.objectStore(IDB_STORE);
          var req = store.delete(key);
          req.onsuccess = function () { resolve(true); };
          req.onerror = function () { resolve(false); };
        });
      })
      .catch(function () {
        try {
          global.localStorage.removeItem('moviesta_img_fallback_' + key);
        } catch (e) {}
        return false;
      });
  }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result)); };
      reader.onerror = function () { reject(new Error('Failed to read image file')); };
      reader.readAsDataURL(file);
    });
  }

  function resetAllData() {
    writeJson(STORAGE_KEYS.movies, DEFAULT_MOVIES);
    writeJson(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
    writeJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    writeJson(STORAGE_KEYS.requests, []);
    return openMediaDB()
      .then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction(IDB_STORE, 'readwrite');
          var req = tx.objectStore(IDB_STORE).clear();
          req.onsuccess = function () { resolve(true); };
          req.onerror = function () { resolve(false); };
        });
      })
      .catch(function () { return false; });
  }

  global.MoviestaDB = {
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    DEFAULT_CATEGORIES: DEFAULT_CATEGORIES,
    DEFAULT_MOVIES: DEFAULT_MOVIES,
    sanitizeUrl: sanitizeUrl,
    escapeHtml: escapeHtml,
    initDefaults: initDefaults,
    getMovies: getMovies,
    saveMovies: saveMovies,
    getMovieById: getMovieById,
    addMovie: addMovie,
    updateMovie: updateMovie,
    deleteMovie: deleteMovie,
    getCategories: getCategories,
    saveCategories: saveCategories,
    getCategoryById: getCategoryById,
    getCategoryByYear: getCategoryByYear,
    addCategory: addCategory,
    updateCategory: updateCategory,
    deleteCategory: deleteCategory,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getRequests: getRequests,
    addRequest: addRequest,
    saveImage: saveImage,
    getImage: getImage,
    deleteImage: deleteImage,
    fileToDataUrl: fileToDataUrl,
    resetAllData: resetAllData,
  };
})(window);
