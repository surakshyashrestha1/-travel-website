// ===== SHOW PAGE FUNCTION =====
function showPage(pageId) {
  // Hide all sections and footer
  document.querySelectorAll('section, .footer').forEach(function(el) {
    el.style.display = 'none';
  });

  // Show selected section
  var el = document.getElementById(pageId);
  if (el) el.style.display = 'block';

  // Show footer only on home
  if (pageId === 'home') {
    var footer = document.querySelector('.footer');
    if (footer) footer.style.display = 'block';
  }

  // Navbar background fix
  var navbar = document.getElementById('navbar');
  if (pageId === 'home') {
    navbar.style.background = 'transparent';
  } else {
    navbar.style.background = 'var(--navy)';
  }

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + pageId) {
      link.classList.add('active');
    }
  });

  // Close hamburger
  document.getElementById('navLinks').classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== ON PAGE LOAD =====
window.addEventListener('DOMContentLoaded', function() {
  showPage('home');

  // Set min date
  var today = new Date().toISOString().split('T')[0];
  var d1 = document.getElementById('travelDate');
  var d2 = document.getElementById('bDate');
  if (d1) d1.setAttribute('min', today);
  if (d2) d2.setAttribute('min', today);
});

// ===== NAV LINK CLICKS =====
document.querySelectorAll('.nav-link').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    var href = this.getAttribute('href');
    var pageId = href.replace('#', '');
    showPage(pageId);
  });
});

// ===== BOOK NOW + other internal links =====
document.querySelectorAll('a[href^="#"]').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    var href = this.getAttribute('href');
    var pageId = href.replace('#', '');
    if (pageId) showPage(pageId);
  });
});

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', function() {
  document.getElementById('navLinks').classList.toggle('open');
});

// ===== NAVBAR SCROLL =====
var navbar = document.getElementById('navbar');
var backTop = document.getElementById('backTop');
window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
});

// ===== BACK TO TOP =====
backTop.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== DESTINATION FILTER =====
var filterBtns = document.querySelectorAll('.filter-btn');
var destCards = document.querySelectorAll('.dest-card');
filterBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    filterBtns.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var filter = btn.getAttribute('data-filter');
    destCards.forEach(function(card) {
      var cat = card.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        card.classList.add('show');
      } else {
        card.classList.add('hidden');
        card.classList.remove('show');
      }
    });
  });
});

// ===== HERO SEARCH =====
function searchTour() {
  var dest = document.getElementById('destination').value;
  var date = document.getElementById('travelDate').value;
  var travelers = document.getElementById('travelers').value;
  var modal = document.getElementById('searchModal');
  var result = document.getElementById('searchResult');
  modal.classList.add('show');
  if (!dest) {
    result.textContent = 'Please select a destination to search for tours.';
    return;
  }
  var dateText = '';
  if (date) {
    var d = new Date(date);
    dateText = ' on ' + d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  }
  result.textContent = 'Great! We found available tours to ' + dest + dateText + ' for ' + travelers + '. Check our packages below or send a booking inquiry!';
}

function closeModal() {
  document.getElementById('searchModal').classList.remove('show');
}

document.getElementById('searchModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ===== BOOKING FORM =====
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  var bName = document.getElementById('bName');
  var bEmail = document.getElementById('bEmail');
  var bDest = document.getElementById('bDest');
  var bDate = document.getElementById('bDate');
  var bNameErr = document.getElementById('bNameErr');
  var bEmailErr = document.getElementById('bEmailErr');
  var bDestErr = document.getElementById('bDestErr');
  var bDateErr = document.getElementById('bDateErr');
  var success = document.getElementById('bookingSuccess');

  [bName, bEmail, bDest, bDate].forEach(function(f) { f.classList.remove('error'); });
  [bNameErr, bEmailErr, bDestErr, bDateErr].forEach(function(e) { e.classList.remove('show'); });
  success.classList.remove('show');

  var valid = true;
  if (bName.value.trim() === '') {
    bName.classList.add('error'); bNameErr.classList.add('show'); valid = false;
  }
  if (!bEmail.value.includes('@') || !bEmail.value.includes('.')) {
    bEmail.classList.add('error'); bEmailErr.classList.add('show'); valid = false;
  }
  if (!bDest.value) {
    bDest.classList.add('error'); bDestErr.classList.add('show'); valid = false;
  }
  if (!bDate.value) {
    bDate.classList.add('error'); bDateErr.classList.add('show'); valid = false;
  } else {
    var today = new Date(); today.setHours(0,0,0,0);
    if (new Date(bDate.value) < today) {
      bDate.classList.add('error');
      bDateErr.textContent = 'Travel date cannot be in the past.';
      bDateErr.classList.add('show');
      valid = false;
    }
  }
  if (valid) {
    success.classList.add('show');
    this.reset();
    setTimeout(function() { success.classList.remove('show'); }, 6000);
  }
});