// ===== MovieXReview (MXR) - Main Script =====

// Smooth interactive elements: add active-press feedback on click
document.addEventListener('DOMContentLoaded', function () {
  // Slight scale feedback on any clickable element for a responsive feel
  document.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('mousedown', function () {
      el.classList.add('pressed');
    });
    el.addEventListener('mouseup', function () {
      setTimeout(function () { el.classList.remove('pressed'); }, 120);
    });
    el.addEventListener('mouseleave', function () {
      el.classList.remove('pressed');
    });
  });
});

// Mobile hamburger menu
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }
});

// Interactive star rating
function initRating() {
  document.querySelectorAll('.rating-input').forEach(function (container) {
    const stars = container.querySelectorAll('.star');
    stars.forEach(function (star, index) {
      star.addEventListener('click', function () {
        stars.forEach(function (s, i) {
          s.classList.toggle('selected', i <= index);
        });
        // Update hidden value
        const valueInput = container.querySelector('input[type="hidden"]');
        if (valueInput) valueInput.value = index + 1;
        // Update displayed rating text
        const label = container.parentElement.querySelector('.rating-label');
        if (label) label.textContent = 'Rating: ' + (index + 1) + '/5';
      });
    });
  });
}

// Comments submission
function initComments() {
  document.querySelectorAll('.comment-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameInput = form.querySelector('input[name="name"]');
      const commentInput = form.querySelector('textarea[name="comment"]');
      const ratingInput = form.querySelector('input[name="rating"]');
      // Add new comment to the dynamic per-movie list
      const list = document.getElementById('movieCommentList');
      if (nameInput.value && commentInput.value && list) {
        const now = new Date();
        const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
        let starStr = '';
        const rating = ratingInput ? parseInt(ratingInput.value, 10) : 0;
        for (let i = 0; i < rating; i++) starStr += '\u2605';
        const item = document.createElement('div');
        item.className = 'comment-item';
        item.innerHTML =
          '<div class="comment-header"><span>' + nameInput.value + '</span><span class="date">' +
          dateStr + (starStr ? ' \u2022 ' + starStr : '') + '</span></div><p>' + commentInput.value + '</p>';
        list.prepend(item);
        nameInput.value = '';
        commentInput.value = '';
        if (ratingInput) ratingInput.value = 0;
        // Reset star display
        form.querySelectorAll('.rating-input .star').forEach(function (s) {
          s.classList.remove('selected');
        });
        const label = form.querySelector('.rating-label');
        if (label) label.textContent = 'Rating: 0/5';
      }
    });
  });
}

// Login form (demo)
function initLogin() {
  const loginForm = document.querySelector('#login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = loginForm.querySelector('input[name="email"]').value;
      const msg = document.querySelector('.auth-message');
      if (msg) {
        msg.style.color = '#2ecc71';
        msg.textContent = 'Welcome back, ' + email + '! (Demo login)';
      }
    });
  }

// Forgot password (demo)
  const forgotLink = document.querySelector('#forgot-password');
  if (forgotLink) {
    forgotLink.addEventListener('click', function (e) {
      e.preventDefault();
      const msg = document.querySelector('.auth-message');
      if (msg) {
        msg.style.color = '#ffd700';
        msg.textContent = 'Password reset link sent to your email. (Demo)';
      }
    });
  }
}

// Sign-up form (demo)
function initSignup() {
  const signupForm = document.querySelector('#signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = signupForm.querySelector('input[name="name"]').value;
      const pass = signupForm.querySelector('input[name="password"]').value;
      const pass2 = signupForm.querySelector('input[name="password2"]').value;
      const msg = document.querySelector('.auth-message');
      if (pass !== pass2) {
        if (msg) {
          msg.style.color = '#e74c3c';
          msg.textContent = 'Passwords do not match. Please try again.';
        }
        return;
      }
      if (msg) {
        msg.style.color = '#2ecc71';
        msg.textContent = 'Account created successfully, ' + name + '! (Demo sign up)';
      }
      signupForm.reset();
    });
  }
}

// Auth tab switching (Login / Sign In together)
function initAuthTabs() {
  const tabs = document.querySelectorAll('.auth-tab');
  const switches = document.querySelectorAll('.switch-tab');
  const panels = document.querySelectorAll('.auth-panel');

  function activate(tabId) {
    tabs.forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === tabId);
    });
    panels.forEach(function (p) {
      p.classList.toggle('active', p.id === 'panel-' + tabId);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-tab'));
    });
  });
  switches.forEach(function (s) {
    s.addEventListener('click', function (e) {
      e.preventDefault();
      activate(s.getAttribute('data-tab'));
    });
  });
}

// Contact form (demo)
function initContact() {
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = document.querySelector('.contact-message');
      if (msg) {
        msg.style.color = '#2ecc71';
        msg.textContent = 'Message sent successfully! We will get back to you soon.';
      }
      contactForm.reset();
    });
  }
}

// ===== Cinematic Intro Splash =====
// The intro pops up automatically on page load, plays its animation,
// then automatically fades out to reveal the page (no click required).
function initIntro() {
  const overlay = document.getElementById('introOverlay');
  const replayBtn = document.getElementById('introReplay');
  if (!overlay) return;

  const hideIntro = function () {
    if (overlay.classList.contains('hide')) return;
    overlay.classList.add('hide');
    // Remove from DOM after animation completes
    setTimeout(function () {
      overlay.style.display = 'none';
    }, 900);
  };

// The intro pops up automatically and then goes to the page.
  // Schedule the animation to run, then auto-hide to reveal the page.
  setTimeout(hideIntro, 2000);

  // Replay intro (optional small button)
  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      overlay.style.display = 'flex';
      overlay.classList.remove('hide');
      // Re-trigger child animations by resetting
      overlay.querySelectorAll('.intro-beam, .intro-clapper, .intro-logo span, .intro-sub, .intro-flash').forEach(function (el) {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      });
setTimeout(hideIntro, 2000);
    });
  }
}

// ===== Per-Movie Review Data =====
// Posters for every movie so each Review button shows the correct poster
var MOVIE_POSTERS = {
  'Inception': 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
  'Interstellar': 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  'Parasite': 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
'The Dark Knight': 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  'The Godfather': 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
  'Avengers: Endgame': 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
  'Oppenheimer': 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  'The Matrix': 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  'Gladiator': 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
  'Avatar': 'https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
  'Pulp Fiction': 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  'Forrest Gump': 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
  'Spirited Away': 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  'The Lion King': 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg'
};

var MOVIE_REVIEWS = {
  'default': {
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    tag: 'Select a movie from the gallery to see its personal reviews \u2022 Rated 4/5',
    stars: '\u2605\u2605\u2605\u2605\u2606',
    comments: [
      { name: 'Sarah', date: 'Dec 2, 2024', text: 'Great movie! The soundtrack alone is worth watching.', stars: 5 },
      { name: 'Tom', date: 'Dec 1, 2024', text: 'Absolutely loved the cinematography. 5 stars!', stars: 5 }
    ]
  }
};

// Build the per-movie hero + comment list
function initPerMovieReviews() {
  var hero = document.getElementById('reviewMovieHero');
  var list = document.getElementById('movieCommentList');
  var target = document.getElementById('commentTarget');
  if (!hero) return;

var params = new URLSearchParams(window.location.search);
  var movie = params.get('movie') || 'default';
  var data = MOVIE_REVIEWS[movie] || MOVIE_REVIEWS['default'];
  // Use the correct poster for any movie (fall back to the movie's own or default)
  var poster = (MOVIE_POSTERS[movie] || data.poster);

  // Hero
  hero.innerHTML =
    '<img src="' + poster + '" alt="' + movie + '" />' +
    '<div class="rmh-info">' +
      '<h3>' + movie + '</h3>' +
      '<div class="rmh-tag">' + data.tag + '</div>' +
      '<div class="rmh-stars">' + data.stars + '</div>' +
    '</div>';

  // Comment target label
  if (target) {
    target.textContent = 'Posting review for: ' + movie;
  }

  // Comment list
  list.innerHTML = '';
  data.comments.forEach(function (c) {
    var item = document.createElement('div');
    item.className = 'comment-item';
    var starStr = '';
    for (var i = 0; i < c.stars; i++) starStr += '\u2605';
    item.innerHTML =
      '<div class="comment-header"><span>' + c.name + '</span><span class="date">' + c.date + ' \u2022 ' + starStr + '</span></div>' +
      '<p>' + c.text + '</p>';
    list.appendChild(item);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initIntro();
  initPerMovieReviews();
  initRating();
  initComments();
  initLogin();
  initSignup();
  initAuthTabs();
  initContact();
});
