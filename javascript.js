const currentPage = window.location.pathname.split('/').pop();
let loginForm, registerForm, addDiaryForm, diaryList, welcomeMessage, logoutBtn, profileUsername, profileEmail, diaryCount;

function createCard(entry) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h3>${entry.title}</h3>
    <p>${entry.content}</p>
    <small>${entry.date}</small>
  `;
  return card;
}

function renderCards() {
  const allEntries = JSON.parse(localStorage.getItem('diaryEntries')) || [];

  const container = document.getElementById('cardContainer');
  container.innerHTML = '';

  allEntries.forEach(entry => {
    const card = createCard(entry);
    container.appendChild(card);
  });
}


document.addEventListener('DOMContentLoaded', () => {
    // تعریف عناصر صفحه
    loginForm = document.getElementById('loginForm');
    registerForm = document.getElementById('registerForm');
    addDiaryForm = document.getElementById('addDiaryForm');
    diaryList = document.getElementById('diaryList');
    welcomeMessage = document.getElementById('welcomeMessage');
    logoutBtn = document.getElementById('logoutBtn');
    profileUsername = document.getElementById('profileUsername');
    profileEmail = document.getElementById('profileEmail');
    diaryCount = document.getElementById('diaryCount');

    // تعریف مسیر فعلی
    const currentPage = window.location.pathname.split('/').pop();
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // بررسی ورود کاربر
    if (!currentUser && ['dashboard.html', 'diary.html', 'profile.html'].includes(currentPage)) {
        window.location.href = 'index.html';
        return;
    }

    // نمایش پیام خوش‌آمدگویی
    if (currentUser && welcomeMessage) {
        welcomeMessage.textContent = `Welcome, ${currentUser.username}!`;
    }

    // دکمه خروج
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    if (document.getElementById('searchInput')) setupSearch();

    // فراخوانی توابع مربوط به هر صفحه
    if (loginForm) setupLogin();
    if (registerForm) setupRegister();
    if (addDiaryForm) setupAddDiary();
    if (profileUsername) displayProfile();

    renderCards();
});


// اعتبارسنجی ایمیل
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Login user
function registerUser(username, email, password, imageData, joinDate) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // بررسی تکراری بودن نام کاربری
    if (users.some(user => user.username === username)) {
        return { success: false, message: 'Username already exists!' };
    }

    // اعتبارسنجی ایمیل
    if (!isValidEmail(email)) {
        return { success: false, message: 'Please enter a valid email!' };
    }

    // بررسی طول رمز عبور
    if (password.length < 6) {
        return { success: false, message: 'Password must be at least 6 characters!' };
    }

    // ساخت کاربر جدید با تاریخ عضویت
    const newUser = {
        username,
        email,
        password,
        image: imageData,       // ✅ اصلاح استفاده از imageData
        joinDate                // ✅ اضافه کردن تاریخ عضویت
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // ✅ ذخیره کاربر فعلی برای نمایش در پروفایل
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    return { success: true, message: 'Registration successful!' };
}

// ورود کاربر
function loginUser(username, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, message: `Welcome, ${username}!` };
    }
    return { success: false, message: 'Invalid username or password!' };
}

// خروج
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// فرم ورود
function setupLogin() {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        const loginError = document.getElementById('loginError');

        const result = loginUser(username, password);
        loginError.textContent = result.message;
        if (result.success) {
            loginError.classList.remove('text-danger');
            loginError.classList.add('text-success');
            loginError.textContent = `Welcome ${username}! Redirecting...`;
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        }
    });
}

// فرم ثبت‌نام با آپلود تصویر
function setupRegister( ) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const imageInput = document.getElementById('registerImage');
        let imageData = 'R.png';
        const joinDate = new Date().toLocaleDateString();

        if (imageInput.files && imageInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imageData = e.target.result;
                saveUser(imageData, joinDate);
            };
            reader.readAsDataURL(imageInput.files[0]);
        } else {
            saveUser(imageData, joinDate);
        }
    });
}

function saveUser(imageData, joinDate) {
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const registerError = document.getElementById('registerError');

    const result = registerUser(username, email, password, imageData, joinDate);
    registerError.textContent = result.message;
    if (result.success) {
        setTimeout(() => window.location.href = 'dashboard.html', 1000);
    }
}

// افزودن خاطره
    const editingDiary = JSON.parse(localStorage.getItem('editingDiary'));
    if (editingDiary) {
        document.getElementById('diaryTitle').value = editingDiary.title;
        document.getElementById('diaryDate').value = editingDiary.date;
        document.getElementById('diaryContent').value = editingDiary.content;
    }

    function setupAddDiary() {
    const addDiaryForm = document.getElementById('addDiaryForm');
    const addError = document.getElementById('addError');

    addDiaryForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('diaryTitle').value.trim();
        const date = document.getElementById('diaryDate').value;
        const content = document.getElementById('diaryContent').value.trim();
        const category = document.getElementById('diaryCategory').value;

        // اعتبارسنجی اولیه
        if (!title || !date || !content) {
            addError.classList.remove('text-success');
            addError.classList.add('text-danger');
            addError.textContent = 'Please fill in all fields!';
            return;
        }

        // ساخت خاطره جدید
        const newDiary = {
            id: Date.now(),
            title,
            date,
            content
        };

        // ذخیره در localStorage
        const diaries = JSON.parse(localStorage.getItem('diaries')) || [];
        const editingDiary = JSON.parse(localStorage.getItem('editingDiary'));

        if (editingDiary) {
            const index = diaries.findIndex(d => d.id === editingDiary.id);
            if (index !== -1) {
                diaries[index] = { ...editingDiary, title, date, content };
            }
            localStorage.removeItem('editingDiary');
        } else {
            diaries.push({ title, date, content, id: Date.now() });
        }

        localStorage.setItem('diaries', JSON.stringify(diaries));

        // پیام موفقیت و انتقال به داشبورد
        addError.classList.remove('text-danger');
        addError.classList.add('text-success');
        addError.textContent = 'Memory saved successfully! Redirecting...';

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
}


// 🔧 Fetch diaries from JSON file
fetch('diaries.json')
  .then(res => res.json())
  .then(data => displayDiaries(data))
  .catch(err => {
    console.error('Failed to load diary data', err);
    diaryList.innerHTML = '<p class="text-danger text-center">Could not load memories.</p>';
  });


// Searching diaries
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const diaries = JSON.parse(localStorage.getItem('diaries')) || [];
    const filtered = diaries.filter(d => d.title.toLowerCase().includes(query));
    displayDiaries(filtered);
  });
}


// نمایش خاطرات
function displayDiaries(diaries) {
  diaryList.innerHTML = '';
  if (diaries.length === 0) {
    diaryList.innerHTML = '<p class="text-center text-muted">No memories yet. Start writing one!</p>';
    return;
  }
  diaries.forEach(diary => {
    const card = document.createElement('div');
    card.className = 'col-md-4 diary-card';
    card.innerHTML = `
      <h4>${diary.title}</h4>
      <p><small>${diary.date}</small></p>
      <p>${diary.content.substring(0, 50)}...</p>
      <button class="btn btn-danger btn-sm" onclick="removeDiary(${diary.id})">Delete</button>
      <button class="btn btn-secondary btn-sm me-2" onclick="editDiary(${diary.id})">Edit</button>
    `;
    diaryList.appendChild(card);
  });
}

// Edit diaries
function editDiary(id) {
  const diaries = JSON.parse(localStorage.getItem('diaries')) || [];
  const diary = diaries.find(d => d.id === id);
  if (!diary) return;

  // ذخیره خاطره انتخاب‌شده در localStorage برای ویرایش
  localStorage.setItem('editingDiary', JSON.stringify(diary));
  window.location.href = 'diary.html';
}


// حذف خاطره با تأیید
function removeDiary(id) {
  if (!confirm('Are you sure you want to delete this memory?')) return;
  let diaries = JSON.parse(localStorage.getItem('diaries')) || [];
  diaries = diaries.filter(diary => diary.id !== id);
  localStorage.setItem('diaries', JSON.stringify(diaries));

  const card = document.querySelector(`button[onclick="removeDiary(${id})"]`)?.parentElement;
  if (card) {
    card.style.transition = 'opacity 0.5s';
    card.style.opacity = '0';
    setTimeout(() => {
      fetchDiaries();
    }, 500);
  } else {
    fetchDiaries();
  }
}


// نمایش پروفایل
function displayProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        profileUsername.textContent = currentUser.username;
        profileEmail.textContent = currentUser.email;
        document.getElementById('profileImage').src = currentUser.image || 'R.png';
        const diaries = JSON.parse(localStorage.getItem('diaries')) || [];
        diaryCount.textContent = diaries.length;
    }

    if (document.getElementById('profileJoinDate')) {
        document.getElementById('profileJoinDate').textContent = currentUser.joinDate;
    }

}

// Dark mode
const darkModeToggle = document.getElementById('darkModeToggle');
function updateDarkModeButton() {
    const isDark = document.body.classList.contains('dark-mode');
    darkModeToggle.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
}

if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}
updateDarkModeButton();

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    updateDarkModeButton();
});

// تغییر تصویر پروفایل
document.getElementById('profileImageInput').addEventListener('change', function (e) {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = function () {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    currentUser.image = reader.result;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    document.getElementById('profileImage').src = reader.result;
  };
  if (file) reader.readAsDataURL(file);
});


// Save email and new password
const imageInput = document.getElementById('profileImageInput');
const previewImage = document.getElementById('previewImage');

if (imageInput && previewImage) {
  imageInput.addEventListener('change', function (e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = function () {
      previewImage.src = reader.result;

      const currentUser = JSON.parse(localStorage.getItem('currentUser'));
      currentUser.image = reader.result;
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      document.getElementById('profileImage').src = reader.result;
    };
    if (file) reader.readAsDataURL(file);
  });
}


// document.getElementById('saveChanges').addEventListener('click', function () {
//   const currentUser = JSON.parse(localStorage.getItem('currentUser'));
//   const users = JSON.parse(localStorage.getItem('users')) || [];

//   const updatedEmail = document.getElementById('newEmail').value;
//   const updatedPassword = document.getElementById('newPassword').value;

//   currentUser.email = updatedEmail || currentUser.email;
//   currentUser.password = updatedPassword || currentUser.password;

//   const index = users.findIndex(u => u.username === currentUser.username);
//   if (index !== -1) users[index] = currentUser;

//   localStorage.setItem('users', JSON.stringify(users));
//   localStorage.setItem('currentUser', JSON.stringify(currentUser));

//   alert('Save Changes!');
// });
