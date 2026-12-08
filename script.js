document.addEventListener('DOMContentLoaded', function () {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const searchForm = document.getElementById('siteSearch');
  const searchInput = document.getElementById('siteSearchInput');
  const searchResults = document.getElementById('searchResults');
  const loginOpen = document.getElementById('loginOpen');
  const loginDialog = document.getElementById('loginDialog');
  const loginClose = document.getElementById('loginClose');
  const loginForm = document.getElementById('loginForm');
  const loginStatus = document.getElementById('loginStatus');
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');

  if (loginOpen && loginDialog) {
    loginOpen.addEventListener('click', function () {
      loginDialog.showModal();
    });
  }

  if (loginClose && loginDialog) {
    loginClose.addEventListener('click', function () {
      loginDialog.close();
    });
  }

  if (loginForm && loginStatus) {
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();
      loginStatus.textContent = 'Login is unavailable because this demo has no authentication service.';
      loginForm.reset();
    });
  }

  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const subject = 'Gaming Universe website enquiry';
      const body = [
        'Name: ' + formData.get('name'),
        'Email: ' + formData.get('email'),
        '',
        'Message:',
        formData.get('message')
      ].join('\n');

      contactStatus.textContent = 'Your email app should open. Review the message and send it there.';
      window.location.href = 'mailto:hello@gaminguniverse.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  const searchPages = [
    {
      title: 'Home',
      file: 'index.html',
      text: 'Gaming Universe gaming games popular Minecraft Fortnite The Crew Motorfest Forza Horizon Counter-Strike GTA VI gallery latest news releases announcements graphics update Minecraft expansion Play Watch Connect players reviews community.'
    },
    {
      title: 'About',
      file: 'about.html',
      text: 'About Gaming Universe mission players creators fans gaming culture stories innovations curated reviews recommendations industry news updates community inspiration gaming coverage articles readers games reviewed.'
    },
    {
      title: 'Gallery',
      file: 'gallery.html',
      text: 'Game Gallery Fortnite Minecraft Forza Horizon Counter-Strike 2 Crew Motorfest video gameplay action competition YouTube watch gaming worlds racing exploration teamwork precision.'
    },
    {
      title: 'Popular Games',
      file: 'popular.html',
      text: 'Popular Games Minecraft creative sandbox exploration building Fortnite battle royale events Counter-Strike 2 competitive tactical shooter GTA VI open world Valorant EA FC 26 football games.'
    },
    {
      title: 'News',
      file: 'news.html',
      text: 'Latest Gaming News new game releases 2026 immersive worlds AI online communities Fortnite graphics update Minecraft expansion biomes creatures crafting esports tournament prize pool gaming monitors hardware refresh rates community challenges creators.'
    },
    {
      title: 'Blog',
      file: 'blog.html',
      text: 'Gaming Blog guides perfect gaming setup monitors chairs comfort focus performance strategy improving game sense encounters coordinate team culture co-op games communities reviews open-world exploration story player freedom.'
    },
    {
      title: 'Services',
      file: 'services.html',
      text: 'Gaming Services players creators communities setup optimization hardware display smoother play visuals content creation streaming tools design event planning tournaments watch parties meetups strategy growth coaching gaming routine Minecraft Fortnite Counter-Strike GTA VI.'
    },
    {
      title: 'Contact',
      file: 'contact.html',
      text: 'Contact Us games events partnerships community ideas Reach Out support updates collaboration opportunities email phone London UK message.'
    }
  ];

  if (searchForm && searchInput && searchResults) {
    const renderSearchResults = function () {
      const query = searchInput.value.trim().toLowerCase();
      searchResults.replaceChildren();

      if (!query) {
        searchResults.hidden = true;
        searchInput.setAttribute('aria-expanded', 'false');
        return;
      }

      const terms = query.split(/\s+/);
      const matches = searchPages
        .map(function (page) {
          const searchableText = (page.title + ' ' + page.text).toLowerCase();
          const score = terms.reduce(function (total, term) {
            if (!searchableText.includes(term)) return -1;
            return total + (page.title.toLowerCase().includes(term) ? 2 : 1);
          }, 0);
          return { page: page, score: score };
        })
        .filter(function (result) {
          return result.score >= 0;
        })
        .sort(function (first, second) {
          return second.score - first.score;
        });

      if (matches.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.className = 'search-empty';
        emptyMessage.textContent = 'No pages found. Try another search.';
        searchResults.appendChild(emptyMessage);
      } else {
        matches.forEach(function (result) {
          const link = document.createElement('a');
          link.className = 'search-result';
          link.href = result.page.file + '?q=' + encodeURIComponent(searchInput.value.trim());

          const title = document.createElement('strong');
          title.textContent = result.page.title;
          const description = document.createElement('span');
          description.textContent = 'View matching content';

          link.append(title, description);
          searchResults.appendChild(link);
        });
      }

      searchResults.hidden = false;
      searchInput.setAttribute('aria-expanded', 'true');
    };

    const searchQuery = new URLSearchParams(window.location.search).get('q');
    if (searchQuery) {
      searchInput.value = searchQuery;
      renderSearchResults();
    }

    searchInput.addEventListener('input', renderSearchResults);
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      renderSearchResults();
    });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        searchResults.hidden = true;
        searchInput.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function (event) {
      if (!searchForm.contains(event.target)) {
        searchResults.hidden = true;
        searchInput.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsClose = document.getElementById('settingsClose');
  const themeSelect = document.getElementById('themeSelect');
  const accentSelect = document.getElementById('accentSelect');
  const fontSizeRange = document.getElementById('fontSizeRange');
  const motionToggle = document.getElementById('motionToggle');

  const defaults = {
    theme: 'dark',
    accent: 'cyan',
    fontScale: 1,
    reducedMotion: false
  };

  const accentMap = {
    cyan: { primary: '#00e5ff', secondary: '#7c3aed' },
    purple: { primary: '#a78bfa', secondary: '#f472b6' },
    green: { primary: '#34d399', secondary: '#60a5fa' },
    orange: { primary: '#f59e0b', secondary: '#f97316' }
  };

  const normalizeSettings = function (settings) {
    const fontScale = Number(settings.fontScale);
    return {
      theme: settings.theme === 'light' ? 'light' : 'dark',
      accent: Object.prototype.hasOwnProperty.call(accentMap, settings.accent) ? settings.accent : defaults.accent,
      fontScale: Number.isFinite(fontScale) ? Math.min(1.2, Math.max(0.9, fontScale)) : defaults.fontScale,
      reducedMotion: settings.reducedMotion === true
    };
  };

  let currentSettings = defaults;

  const applySettings = function (settings) {
    currentSettings = normalizeSettings(Object.assign({}, currentSettings, settings));
    const merged = currentSettings;
    document.body.classList.toggle('light-theme', merged.theme === 'light');
    document.body.classList.toggle('reduce-motion', Boolean(merged.reducedMotion));
    document.documentElement.style.setProperty('--font-scale', merged.fontScale);

    const selectedAccent = accentMap[merged.accent] || accentMap.cyan;
    document.body.style.setProperty('--primary', selectedAccent.primary);
    document.body.style.setProperty('--secondary', selectedAccent.secondary);

    if (themeSelect) themeSelect.value = merged.theme;
    if (accentSelect) accentSelect.value = merged.accent;
    if (fontSizeRange) fontSizeRange.value = String(merged.fontScale);
    if (motionToggle) motionToggle.checked = Boolean(merged.reducedMotion);

    localStorage.setItem('gamingUniverseSettings', JSON.stringify(merged));
  };

  const storedSettings = localStorage.getItem('gamingUniverseSettings');
  let initialSettings = defaults;

  if (storedSettings) {
    try {
      initialSettings = Object.assign({}, defaults, JSON.parse(storedSettings));
    } catch (error) {
      console.warn('Unable to parse user settings:', error);
    }
  }

  applySettings(initialSettings);

  if (settingsToggle && settingsPanel) {
    settingsToggle.setAttribute('aria-controls', 'settingsPanel');
    settingsToggle.addEventListener('click', function () {
      const isOpen = settingsPanel.classList.toggle('open');
      settingsToggle.setAttribute('aria-expanded', String(isOpen));
      settingsPanel.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  const closeSettingsPanel = function () {
    if (!settingsPanel) return;
    settingsPanel.classList.remove('open');
    settingsPanel.setAttribute('aria-hidden', 'true');
    if (settingsToggle) {
      settingsToggle.setAttribute('aria-expanded', 'false');
    }
  };

  if (settingsClose) {
    settingsClose.addEventListener('click', function () {
      closeSettingsPanel();
      if (settingsToggle) settingsToggle.focus();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && settingsPanel && settingsPanel.classList.contains('open')) {
      closeSettingsPanel();
      if (settingsToggle) settingsToggle.focus();
    }
  });

  if (themeSelect) {
    themeSelect.addEventListener('change', function (event) {
      applySettings({ theme: event.target.value });
    });
  }

  if (accentSelect) {
    accentSelect.addEventListener('change', function (event) {
      applySettings({ accent: event.target.value });
    });
  }

  if (fontSizeRange) {
    fontSizeRange.addEventListener('input', function (event) {
      applySettings({ fontScale: Number(event.target.value) });
    });
  }

  if (motionToggle) {
    motionToggle.addEventListener('change', function (event) {
      applySettings({ reducedMotion: event.target.checked });
    });
  }

  document.querySelectorAll('form').forEach(function (form) {
    if (form === searchForm || form === loginForm || form === contactForm) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      if (button) {
        const originalText = button.textContent;
        button.textContent = 'Message Sent!';
        button.disabled = true;

        setTimeout(function () {
          button.textContent = originalText;
          button.disabled = false;
          form.reset();
        }, 1800);
      }
    });
  });
});
