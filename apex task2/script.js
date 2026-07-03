/* ============================================
   EMBER & OAK - script.js
   Tasks covered:
   - Task 2: Form Validation (required fields + email format)
   - Task 4: Dynamic To-Do List (add / check off / remove)
   - Task 4: Image Gallery (add / remove items via DOM)
   Bonus:    Navbar scroll effect, mobile menu,
             menu tab switching, scroll reveal
============================================ */

/* ------------------------------------------
   1. NAVBAR - scroll shadow + mobile toggle
------------------------------------------ */
var navbar    = document.getElementById('navbar');
var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', function() {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('open');
  });
});


/* ------------------------------------------
   2. MENU DATA & TAB SWITCHING
------------------------------------------ */
var menuData = {
  starters: [
    { name: 'Charred Corn Soup',        desc: 'Smoked butter, chilli oil, micro herbs.',        price: 'Rs.420',  tag: 'Vegetarian' },
    { name: 'Lamb Keema Bruschetta',    desc: 'Spiced minced lamb on house-made sourdough.',    price: 'Rs.580',  tag: "Chef's Pick" },
    { name: 'Burrata & Heirloom Tomato',desc: 'Cold-pressed olive oil, balsamic reduction.',    price: 'Rs.650',  tag: 'Seasonal' },
    { name: 'Crispy Calamari',          desc: 'Jalapeno aioli, lemon zest, paprika.',           price: 'Rs.520',  tag: 'Seafood' }
  ],
  mains: [
    { name: 'Wood-Fired Rib Eye',         desc: '250g prime rib, chimichurri, roasted potatoes.', price: 'Rs.1850', tag: 'Signature' },
    { name: 'Truffle Mushroom Risotto',   desc: 'Arborio rice, porcini foam, aged parmesan.',     price: 'Rs.980',  tag: 'Vegetarian' },
    { name: 'Pan-Seared Sea Bass',        desc: 'Saffron butter sauce, wilted greens, capers.',   price: 'Rs.1200', tag: 'Seafood' },
    { name: 'Slow-Braised Lamb Shoulder', desc: '8-hour braise, pomegranate jus, couscous.',      price: 'Rs.1450', tag: "Chef's Pick" },
    { name: 'Grilled Chicken Supreme',   desc: 'Zaatar spice rub, preserved lemon, tabbouleh.',  price: 'Rs.880',  tag: 'Grilled' }
  ],
  desserts: [
    { name: 'Dark Chocolate Fondant', desc: 'Salted caramel core, vanilla ice cream.',    price: 'Rs.420', tag: 'Warm' },
    { name: 'Mango Panna Cotta',      desc: 'Alphonso mango coulis, candied ginger.',     price: 'Rs.380', tag: 'Chilled' },
    { name: 'Cheese Board',          desc: 'Three artisan cheeses, honeycomb, lavosh.',  price: 'Rs.680', tag: 'Sharing' }
  ]
};

var menuGrid = document.getElementById('menuGrid');
var tabs     = document.querySelectorAll('.tab');

function renderMenu(category) {
  menuGrid.innerHTML = '';
  menuData[category].forEach(function(item) {
    var card = document.createElement('div');
    card.className = 'menu-card reveal';
    card.innerHTML =
      '<div class="menu-card-top">' +
        '<h4>' + item.name + '</h4>' +
        '<span class="menu-price">' + item.price + '</span>' +
      '</div>' +
      '<p class="menu-desc">' + item.desc + '</p>' +
      '<span class="menu-tag">' + item.tag + '</span>';
    menuGrid.appendChild(card);
  });
  setTimeout(function() { observeReveal(); }, 50);
}

tabs.forEach(function(tab) {
  tab.addEventListener('click', function() {
    tabs.forEach(function(t) { t.classList.remove('active'); });
    tab.classList.add('active');
    renderMenu(tab.getAttribute('data-tab'));
  });
});

renderMenu('starters');


/* ------------------------------------------
   3. FORM VALIDATION (Task 2)
   - Required fields check
   - Email format validation
   - Phone format validation (optional)
   - Date must be today or future
------------------------------------------ */
var contactForm = document.getElementById('contactForm');
var formSuccess = document.getElementById('formSuccess');

function showError(fieldId, msg) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + 'Error');
  field.classList.add('invalid');
  if (error) { error.textContent = msg; }
}

function clearError(fieldId) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + 'Error');
  field.classList.remove('invalid');
  if (error) { error.textContent = ''; }
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function isValidPhone(val) {
  return val === '' || /^[+0-9\s\-()]{7,}$/.test(val);
}

['fname', 'email', 'phone', 'guests', 'date'].forEach(function(id) {
  var el = document.getElementById(id);
  if (el) {
    el.addEventListener('input',  function() { clearError(id); });
    el.addEventListener('change', function() { clearError(id); });
  }
});

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  var valid = true;

  var fname = document.getElementById('fname').value.trim();
  if (!fname) { showError('fname', 'Please enter your full name.'); valid = false; }
  else { clearError('fname'); }

  var email = document.getElementById('email').value.trim();
  if (!email) { showError('email', 'Email address is required.'); valid = false; }
  else if (!isValidEmail(email)) { showError('email', 'Please enter a valid email address.'); valid = false; }
  else { clearError('email'); }

  var phone = document.getElementById('phone').value.trim();
  if (!isValidPhone(phone)) { showError('phone', 'Please enter a valid phone number.'); valid = false; }
  else { clearError('phone'); }

  var guests = document.getElementById('guests').value;
  if (!guests) { showError('guests', 'Please select number of guests.'); valid = false; }
  else { clearError('guests'); }

  var dateVal = document.getElementById('date').value;
  var today   = new Date().toISOString().split('T')[0];
  if (!dateVal) { showError('date', 'Please choose a date.'); valid = false; }
  else if (dateVal < today) { showError('date', 'Date must be today or in the future.'); valid = false; }
  else { clearError('date'); }

  if (!valid) { return; }

  contactForm.querySelectorAll('input, select, textarea').forEach(function(el) {
    el.value = '';
    el.classList.remove('invalid');
  });
  formSuccess.classList.add('show');
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(function() { formSuccess.classList.remove('show'); }, 6000);
});


/* ------------------------------------------
   4. GALLERY - Dynamic image add/remove (Task 4)
------------------------------------------ */
var galleryGrid   = document.getElementById('galleryGrid');
var addImgBtn     = document.getElementById('addImgBtn');
var addImgModal   = document.getElementById('addImgModal');
var confirmAddImg = document.getElementById('confirmAddImg');
var cancelAddImg  = document.getElementById('cancelAddImg');
var newImgTitle   = document.getElementById('newImgTitle');
var newImgUrl     = document.getElementById('newImgUrl');

var galleryIdCounter = 10; // already have 1-9 in HTML

addImgBtn.addEventListener('click', function() {
  newImgTitle.value = '';
  newImgUrl.value   = '';
  addImgModal.classList.add('open');
  newImgTitle.focus();
});

cancelAddImg.addEventListener('click', function() {
  addImgModal.classList.remove('open');
});

addImgModal.addEventListener('click', function(e) {
  if (e.target === addImgModal) { addImgModal.classList.remove('open'); }
});

confirmAddImg.addEventListener('click', function() {
  var title   = newImgTitle.value.trim() || 'New Dish';
  var url     = newImgUrl.value.trim();
  var id      = galleryIdCounter++;
  var imgHtml = url
    ? '<img class="gallery-img" src="' + url + '" alt="' + escapeHtml(title) + '" onerror="this.style.background=\'#4a3728\';this.src=\'\';" />'
    : '<div class="gallery-img" style="background:#4a3728;"></div>';

  var item = document.createElement('div');
  item.className = 'gallery-item reveal';
  item.setAttribute('data-id', id);
  item.innerHTML =
    imgHtml +
    '<button class="remove-btn" data-id="' + id + '">&times;</button>' +
    '<p>' + escapeHtml(title) + '</p>';

  galleryGrid.appendChild(item);
  addImgModal.classList.remove('open');

  item.querySelector('.remove-btn').addEventListener('click', function() {
    removeGalleryItem(id);
  });

  setTimeout(function() { observeReveal(); }, 50);
});

galleryGrid.addEventListener('click', function(e) {
  if (e.target.classList.contains('remove-btn')) {
    var id = parseInt(e.target.getAttribute('data-id'), 10);
    removeGalleryItem(id);
  }
});

function removeGalleryItem(id) {
  var item = galleryGrid.querySelector('[data-id="' + id + '"]');
  if (!item) { return; }
  item.style.transition = 'opacity 0.3s, transform 0.3s';
  item.style.opacity    = '0';
  item.style.transform  = 'scale(0.9)';
  setTimeout(function() { item.remove(); }, 300);
}


/* ------------------------------------------
   5. TO-DO LIST - add / check / delete (Task 4)
------------------------------------------ */
var todoInput     = document.getElementById('todoInput');
var addTodoBtn    = document.getElementById('addTodoBtn');
var todoList      = document.getElementById('todoList');
var todoEmpty     = document.getElementById('todoEmpty');
var todos         = [];
var todoIdCounter = 1;

function updateEmptyState() {
  todoEmpty.style.display = todos.length === 0 ? 'block' : 'none';
}

function createTodoItem(todo) {
  var li = document.createElement('li');
  li.className = 'todo-item' + (todo.done ? ' done' : '');
  li.setAttribute('data-id', todo.id);
  li.innerHTML =
    '<button class="todo-check" title="Mark done"></button>' +
    '<span class="todo-text">' + escapeHtml(todo.text) + '</span>' +
    '<button class="todo-delete" title="Remove">&#128465;</button>';

  li.querySelector('.todo-check').addEventListener('click', function() {
    toggleTodo(todo.id, li);
  });
  li.querySelector('.todo-delete').addEventListener('click', function() {
    deleteTodo(todo.id, li);
  });
  return li;
}

function addTodo() {
  var text = todoInput.value.trim();
  if (!text) { todoInput.focus(); return; }
  var todo = { id: todoIdCounter++, text: text, done: false };
  todos.push(todo);
  todoList.appendChild(createTodoItem(todo));
  todoInput.value = '';
  todoInput.focus();
  updateEmptyState();
}

function toggleTodo(id, li) {
  var todo = null;
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id === id) { todo = todos[i]; break; }
  }
  if (!todo) { return; }
  todo.done = !todo.done;
  li.classList.toggle('done', todo.done);
}

function deleteTodo(id, li) {
  todos = todos.filter(function(t) { return t.id !== id; });
  li.style.transition = 'opacity 0.25s, transform 0.25s';
  li.style.opacity    = '0';
  li.style.transform  = 'translateX(12px)';
  setTimeout(function() { li.remove(); updateEmptyState(); }, 260);
}

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') { addTodo(); }
});

updateEmptyState();


/* ------------------------------------------
   6. SCROLL REVEAL (IntersectionObserver)
------------------------------------------ */
var revealObserver = null;

function observeReveal() {
  var els = document.querySelectorAll('.reveal:not(.visible)');
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  els.forEach(function(el) { revealObserver.observe(el); });
}

document.querySelectorAll('.section, .stats-bar, .gallery-item').forEach(function(el) {
  el.classList.add('reveal');
});
observeReveal();


/* ------------------------------------------
   7. UTILITY - HTML escaping
------------------------------------------ */
function escapeHtml(str) {
  return str
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#039;');
}