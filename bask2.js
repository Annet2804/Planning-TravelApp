let map, geocoder, directionsService;
let points = []; // масив всіх точок
const mapSection = document.getElementById("map-section");
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const buildBtn = document.getElementById("buildRouteBtn");
const addWrapper = document.getElementById("addLocationWrapper");

function showToast(message) {
  const cont = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className =
    "bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in";
  el.textContent = message;
  cont.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function initGoogleMaps() {
  geocoder = new google.maps.Geocoder();
  directionsService = new google.maps.DirectionsService();

  buildBtn.addEventListener("click", () => {
    const start = startInput.value.trim();
    const end = endInput.value.trim();
    if (!start || !end) return showToast("Введіть старт і кінець маршруту");

    // ініціалізація карти
    if (!map) {
      map = new google.maps.Map(document.getElementById("map"), {
        zoom: 6,
        center: { lat: 50.4501, lng: 30.5234 },
      });
    }

    // Будуємо перший маршрут
    directionsService.route(
      { origin: start, destination: end, travelMode: "DRIVING" },
      (result, status) => {
        if (status === "OK") {
          const renderer = new google.maps.DirectionsRenderer({
            map: map,
            preserveViewport: true,
            polylineOptions: { strokeColor: getRandomColor(), strokeWeight: 5 },
          });
          renderer.setDirections(result);
          showToast("Перший маршрут побудовано!");
          createAddLocationField(end); // додаємо поле для нових точок
        } else {
          showToast("Не вдалося побудувати маршрут");
        }
      }
    );
  });
}

function createAddLocationField(lastPoint) {
  const wrapper = document.createElement("div");
  wrapper.className = "flex gap-2 mb-4 mt-4";

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Додайте локацію";
  input.className =
    "flex-grow p-3 rounded-lg border border-gray-300 text-blue-600";

  const btn = document.createElement("button");
  btn.textContent = "Add";
  btn.className = "bg-green-600 text-white py-2 px-4 rounded-lg";

  wrapper.appendChild(input);
  wrapper.appendChild(btn);
  addWrapper.appendChild(wrapper);

  // додаємо першу точку
  geocoder.geocode({ address: lastPoint }, (results, status) => {
    if (status === "OK") {
      const loc = results[0].geometry.location;
      points.push(loc);
      new google.maps.Marker({
        position: loc,
        map: map,
        label: `${points.length}`,
      });
    }
  });

  btn.addEventListener("click", () => {
    const destination = input.value.trim();
    if (!destination) return showToast("Введіть локацію");

    geocoder.geocode({ address: destination }, (results, status) => {
      if (status === "OK") {
        const loc = results[0].geometry.location;
        points.push(loc);

        new google.maps.Marker({
          position: loc,
          map: map,
          label: `${points.length}`,
        });

        if (points.length > 1) {
          new google.maps.Polyline({
            path: [points[points.length - 2], points[points.length - 1]],
            geodesic: true,
            strokeColor: getRandomColor(),
            strokeOpacity: 1.0,
            strokeWeight: 5,
            map: map,
          });
        }
        map.panTo(loc);
        showToast(`Додано точку маршруту: ${destination}`);
      } else {
        showToast("Не вдалося знайти місце");
      }
    });

    input.value = "";
  });
}

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) color += letters[Math.floor(Math.random() * 16)];
  return color;
}

window.initGoogleMaps = initGoogleMaps;
const rebuildBtn = document.getElementById("rebuildBtn");

rebuildBtn.addEventListener("click", () => {
  // Видаляємо всі маркери та лінії
  map = null;
  points = [];
  addWrapper.innerHTML = "";
  document.getElementById("start").value = "";
  document.getElementById("end").value = "";
  showToast("Карта очищена. Можна будувати заново!");

  // Повертаємо контейнер map
  document.getElementById("map").innerHTML = "";
});

document.getElementById("savePlanBtn").addEventListener("click", () => {
  // Отримуємо базові дані
  const planName = document.getElementById("tripName")?.value || "Нова поїздка";
  const startDate = document.getElementById("departureDate")?.value || "";
  const endDate = document.getElementById("returnDate")?.value || "";

  // Беремо значення бюджетів
  const housingValue =
    parseFloat(document.getElementById("accommodation")?.value) || 0;
  const transportValue =
    parseFloat(document.getElementById("transport")?.value) || 0;
  const foodValue = parseFloat(document.getElementById("food")?.value) || 0;
  const funValue =
    parseFloat(document.getElementById("entertainment")?.value) || 0;

  const totalBudget = housingValue + transportValue + foodValue + funValue;

  // Створюємо об’єкт плану
  const plan = {
    name: planName,
    dates: { start: startDate, end: endDate },
    budget: {
      housing: housingValue,
      transport: transportValue,
      food: foodValue,
      fun: funValue,
      total: totalBudget,
    },
    mapPoints: points, // точки маршруту
  };

  savePlanToUser(plan);
});

// Функція збереження в currentUser
function savePlanToUser(planData) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    showToast("You must be logged in to save plans!", "error");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const index = users.findIndex((u) => u.email === currentUser.email);
  if (index === -1) return;

  if (!users[index].plans) users[index].plans = [];
  users[index].plans.push(planData);

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(users[index]));

  showToast("Plan saved successfully!", "success");
}
