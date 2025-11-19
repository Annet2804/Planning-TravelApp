//  ОТРИМУЄМО ЕЛЕМЕНТИ
const toastContainer = document.getElementById("toast-container");
const modalSignUp = document.getElementById("modalSignUp");
const modalSignIn = document.getElementById("modalSignIn");
const signUpBtn = document.getElementById("signUpBtn");
const signInBtn = document.getElementById("signInBtn");
const signOutBtn = document.getElementById("signOutBtn");
const myPlansBtn = document.getElementById("myPlansBtn");
const closeButtons = document.querySelectorAll(".close-modal");

// НОВИЙ ЕЛЕМЕНТ БАНЕРУ
const welcomeMessage = document.getElementById("welcomeMessage");

// Форми
const formSignUp = document.getElementById("formSignUp");
const formSignIn = document.getElementById("formSignIn");

// Тут іде функція showToast без змін
/**
 * Відображає повідомлення у вигляді тоста.
 */
function showToast(message, type = "info") {
  // Визначення стилів на основі типу
  let bgColor = "bg-blue-500"; // info
  if (type === "success") {
    bgColor = "bg-green-500";
  } else if (type === "error") {
    bgColor = "bg-red-600";
  }

  // Створення елемента тоста
  const toast = document.createElement("div");
  toast.className = `p-4 rounded-lg shadow-xl text-white max-w-xs transition-opacity duration-300 ease-in-out ${bgColor}`;
  toast.textContent = message;

  // Початкове приховування для анімації
  toast.style.opacity = "0";

  // Додавання тоста в контейнер
  toastContainer.appendChild(toast);

  // Анімація: Показати тост
  setTimeout(() => {
    toast.style.opacity = "1";
  }, 10);

  // Видалення тоста через 3 секунди
  setTimeout(() => {
    // Анімація: Приховати тост
    toast.style.opacity = "0";

    // Видалення елемента після завершення анімації
    setTimeout(() => {
      if (toastContainer.contains(toast)) {
        toastContainer.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

//  ідуть функції openModal, closeModal, слухачі подій без змін

// 2. ФУНКЦІЇ ДЛЯ МОДАЛОК (ВІДКРИТИ/ЗАКРИТИ)
function openModal(modal) {
  modal.classList.remove("hidden");
}

function closeModal() {
  modalSignUp.classList.add("hidden");
  modalSignIn.classList.add("hidden");
}

// Слухачі подій для кнопок - Без змін
signUpBtn.addEventListener("click", () => openModal(modalSignUp));
signInBtn.addEventListener("click", () => openModal(modalSignIn));

// Закриття на хрестик - Без змін
closeButtons.forEach((btn) => {
  btn.addEventListener("click", closeModal);
});

// Закриття при кліку поза вікном - Без змін
window.addEventListener("click", (e) => {
  if (e.target === modalSignUp || e.target === modalSignIn) {
    closeModal();
  }
});

// НОВА ФУНКЦІЯ: Оновлення Банера
function updateBanner(username) {
  if (username) {
    // Виводимо ім'я великими літерами
    welcomeMessage.textContent = `HELLO, ${username.toUpperCase()}!`;
  } else {
    // Очищаємо, коли користувач вийшов
    welcomeMessage.textContent = "";
  }
}

// 3. ЛОГІКА РЕЄСТРАЦІЇ (ОНОВЛЕНО)
formSignUp.addEventListener("submit", (e) => {
  e.preventDefault();

  // Отримуємо значення за ID, а не за індексом
  const username = document.getElementById("signupUsername").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!username || !email || !password) return;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const userExists = users.find((u) => u.email === email);

  if (userExists) {
    showToast("Користувач з таким email вже існує!", "error");
    return;
  } // ТЕПЕР ЗБЕРІГАЄМО ІМ'Я КОРИСТУВАЧА

  users.push({ email, password, username, plans: [] });
  localStorage.setItem("users", JSON.stringify(users));

  showToast("Реєстрація успішна! Тепер увійдіть.", "success");
  closeModal();
  e.target.reset();
});

// 4. ЛОГІКА ВХОДУ (ОНОВЛЕНО)
formSignIn.addEventListener("submit", (e) => {
  e.preventDefault();

  // Отримуємо значення за ID
  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || []; // Шукаємо збіг email та паролю

  const validUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (validUser) {
    showToast("Ви успішно увійшли!", "success"); // Зберігаємо об'єкт користувача, який тепер містить username
    localStorage.setItem("currentUser", JSON.stringify(validUser));
    checkAuth();
    closeModal();
    e.target.reset();
  } else {
    showToast("Невірний email або пароль", "error"); //
  }
});

// 5. ЛОГІКА ВИХОДУ (ОНОВЛЕНО)
signOutBtn.addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  checkAuth();
  showToast("Ви вийшли з акаунту", "info");
});

// ПЕРЕВІРКА СТАТУСУ (Хедер та Банер)
function checkAuth() {
  const currentUserJSON = localStorage.getItem("currentUser");

  if (currentUserJSON) {
    const currentUser = JSON.parse(currentUserJSON); // Якщо користувач увійшов
    signUpBtn.classList.add("hidden");
    signInBtn.classList.add("hidden");
    signOutBtn.classList.remove("hidden");
    myPlansBtn.classList.remove("hidden");

    // ОНОВЛЮЄМО БАНЕР
    updateBanner(currentUser.username);
  } else {
    // Якщо ніхто не увійшов
    signUpBtn.classList.remove("hidden");
    signInBtn.classList.remove("hidden");
    signOutBtn.classList.add("hidden");
    myPlansBtn.classList.add("hidden");

    // ОЧИЩУЄМО БАНЕР
    updateBanner(null);
  }
}

// Запускаємо перевірку при завантаженні сторінки - Без змін
checkAuth();
