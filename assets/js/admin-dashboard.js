let services = [];
const serviceContainer = document.getElementById("serviceContainer");
const adminForm = document.getElementById("adminForm");
let editId = null;

function formatTime(time24) {
  if (!time24) return "-";
  const [hour, minute] = time24.split(":").map(Number);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minute.toString().padStart(2, "0")} ${ampm}`;
}

async function loadFlights() {
  const res = await fetch("api/get_flights.php");
  services = await res.json();
  renderServices();
}

function renderServices() {
  serviceContainer.innerHTML = "";
  services.forEach((service) => {
    const wrapper = document.createElement("div");
    wrapper.style.marginBottom = "2rem";

    const card = document.createElement("article");
    card.className = "destination__card";
    card.innerHTML = `
      <img src="${service.photo}" alt="image" class="destination__img" />
      <div class="destination__data">
        <h3 class="destination__subtitle">${service.title}</h3>
        <h2 class="destination__title">€${service.price}</h2>
        <p class="destination__country">${service.description}</p>
        <p>From: ${service.from_city}</p>
        <p>To: ${service.to_city}</p>
        <p>Departure Time: ${formatTime(service.departure_time)}</p>
      </div>
    `;

    const btns = document.createElement("div");
    btns.className = "admin__buttons";
    btns.style.cssText = `display:flex;justify-content:center;background-color:transparent;gap:1rem;border-radius:0 0 1rem 1rem;`;

    btns.innerHTML = `
      <a href="#admin"><button class="button" onclick="editService(${service.id})">Edit</button></a>
      <button class="button" onclick="deleteService(${service.id})">Delete</button>
    `;

    wrapper.appendChild(card);
    wrapper.appendChild(btns);
    serviceContainer.appendChild(wrapper);
  });
}

window.editService = function (id) {
  const service = services.find((s) => Number(s.id) === Number(id));
  if (!service) return;

  document.getElementById("title").value = service.title;
  document.getElementById("description").value = service.description;
  document.getElementById("price").value = service.price;
  document.getElementById("photo").value = service.photo;
  document.getElementById("from").value = service.from_city;
  document.getElementById("to").value = service.to_city;
  document.getElementById("departureTime").value = service.departure_time;

  editId = id;
  document.getElementById("saveChanges").style.display = "inline-block";
};

window.deleteService = async function (id) {
  if (!confirm("A je i sigurt qe deshiron te fshish kete sherbim?")) return;

  const res = await fetch("api/delete_flight.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  });

  const result = await res.json();
  alert(result.message);
  loadFlights();
};

adminForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const newService = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    price: parseFloat(document.getElementById("price").value),
    photo: document.getElementById("photo").value,
    from: document.getElementById("from").value,
    to: document.getElementById("to").value,
    departureTime: document.getElementById("departureTime").value,
  };

  const res = await fetch("api/save_flight.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newService)
  });

  const result = await res.json();
  alert(result.message);
  this.reset();
  loadFlights();
});

document.getElementById("saveChanges").addEventListener("click", async () => {
  if (!editId) return;

  const updatedService = {
    id: editId,
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    price: parseFloat(document.getElementById("price").value),
    photo: document.getElementById("photo").value,
    from: document.getElementById("from").value,
    to: document.getElementById("to").value,
    departureTime: document.getElementById("departureTime").value,
  };

  const res = await fetch("api/update_flight.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedService)
  });

  const result = await res.json();
  alert(result.message);
  adminForm.reset();
  document.getElementById("saveChanges").style.display = "none";
  editId = null;
  loadFlights();
});

document.getElementById("clearAll").addEventListener("click", async function () {
  if (!confirm("A je i sigurt qe deshiron te fshish te gjitha sherbimet?")) return;

  for (const service of services) {
    await fetch("api/delete_flight.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: service.id })
    });
  }

  loadFlights();
});

loadFlights();













// // Array qe permban 30 vende turistike ne Europe
// let services = JSON.parse(localStorage.getItem("services")) || [
//   {
//     title: "Paris",
//     description:
//       "Explore the Eiffel Tower, Louvre, and romantic Seine river cruises.",
//     price: 250,
//     photo:
//       "https://images.unsplash.com/photo-1655666707446-fbaf4a4fa4c5?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM5fHx8ZW58MHx8fHx8",
//     from: "Tirana",
//     to: "Paris",
//     departureTime: "10:00",
//   },
//   {
//     title: "Santorini",
//     description: "Whitewashed houses, blue domes, and beautiful sunsets.",
//     price: 220,
//     photo:
//       "https://images.unsplash.com/photo-1703339160213-5ef99f4ceb9b?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fHNhbnRvcmluaXxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Santorini",
//     departureTime: "10:00",
//   },
//   {
//     title: "Barcelona",
//     description: "Visit Sagrada Familia, Park Güell, and vibrant beaches.",
//     price: 190,
//     photo:
//       "https://images.unsplash.com/photo-1654684784883-3423612c0629?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFBhcmslMjBHJUMzJUJDZWxsfGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Barcelona",
//     departureTime: "10:00",
//   },
//   {
//     title: "Rome",
//     description: "Discover the Colosseum, Vatican City, and historic ruins.",
//     price: 230,
//     photo:
//       "https://plus.unsplash.com/premium_photo-1716975574438-e816527cb415?q=80&w=1462&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.unsplash.com/photo-1509024644558-2f56ce76c490?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     from: "Tirana",
//     to: "Rome",
//     departureTime: "10:00",
//   },
//   {
//     title: "Amsterdam",
//     description: "Charming canals, tulips, and art museums await you.",
//     price: 210,
//     photo:
//       "https://images.unsplash.com/photo-1518622923628-f909e4f7c583?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fEFtc3RlcmRhbXxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Amsterdam",
//     departureTime: "10:00",
//   },
//   {
//     title: "Prague",
//     description: "Old town charm, Charles Bridge, and Gothic architecture.",
//     price: 180,
//     photo:
//       "https://images.unsplash.com/photo-1600623471616-8c1966c91ff6?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UHJhZ3VlfGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Prague",
//     departureTime: "10:00",
//   },
//   {
//     title: "Vienna",
//     description: "Elegant palaces, coffee houses, and classical music.",
//     price: 200,
//     photo:
//       "https://images.unsplash.com/photo-1518551992989-45ac41ae0fd2?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fFZpZW5uYXxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Vienna",
//     departureTime: "10:00",
//   },
//   {
//     title: "Venice",
//     description: "Gondola rides through picturesque canals and bridges.",
//     price: 240,
//     photo:
//       "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8VmVuaWNlfGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Venice",
//     departureTime: "10:00",
//   },
//   {
//     title: "Dubrovnik",
//     description: "Stunning Adriatic coast with medieval city walls.",
//     price: 195,
//     photo:
//       "https://images.unsplash.com/photo-1623005490503-8ab8577fd3c5?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fER1YnJvdm5pa3xlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Dubrovnik",
//     departureTime: "10:00",
//   },
//   {
//     title: "Athens",
//     description: "Cradle of Western civilization with ancient ruins.",
//     price: 180,
//     photo:
//       "https://plus.unsplash.com/premium_photo-1661964068107-6d7f6f4fea51?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8QXRoZW5zfGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Athens",
//     departureTime: "10:00",
//   },
//   {
//     title: "London",
//     description:
//       "Experience iconic sites like Big Ben, Tower Bridge, and more.",
//     price: 260,
//     photo:
//       "https://images.unsplash.com/photo-1513026705753-bc3fffca8bf4?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fExvbmRvbnxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "London",
//     departureTime: "10:00",
//   },
//   {
//     title: "Florence",
//     description: "Home of the Renaissance with museums and stunning art.",
//     price: 210,
//     photo:
//       "https://plus.unsplash.com/premium_photo-1676652987601-734d5a34633f?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8RmxvcmVuY2V8ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Florence",
//     departureTime: "10:00",
//   },
//   {
//     title: "Nice",
//     description: "Sunny Mediterranean coast with blue beaches and charm.",
//     price: 215,
//     photo:
//       "https://plus.unsplash.com/premium_photo-1661962506417-f6056afac074?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fE5pY2V8ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Nice",
//     departureTime: "10:00",
//   },
//   {
//     title: "Reykjavik",
//     description: "Iceland’s capital with access to waterfalls and hot springs.",
//     price: 270,
//     photo:
//       "https://images.unsplash.com/photo-1601650904409-0ba17f32926a?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fFJleWtqYXZpa3xlbnwwfHwwfHx8MA%3D%3D
//     from: "Tirana",
//     to: "Reykjavik",
//     departureTime: "10:00",
//   },
//   {
//     title: "Copenhagen",
//     description: "Colorful harbors, bike culture, and modern Nordic design.",
//     price: 230,
//     photo:
//       "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29wZW5oYWdlbnxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Copenhagen",
//     departureTime: "10:00",
//   },
//   {
//     title: "Lisbon",
//     description: "Rolling hills, trams, and colorful buildings.",
//     price: 200,
//     photo:
//       "https://images.unsplash.com/photo-1525207934214-58e69a8f8a3e?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TGlzYm9ufGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Lisbon",
//     departureTime: "10:00",
//   },
//   {
//     title: "Edinburgh",
//     description: "Medieval castles and Scottish history.",
//     price: 220,
//     photo:
//       "https://images.unsplash.com/photo-1578770701978-0b6bfec6e492?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fEVkaW5idXJnaHxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Edinburgh",
//     departureTime: "10:00",
//   },
//   {
//     title: "Bruges",
//     description: "Fairytale town with canals and cobblestone streets.",
//     price: 185,
//     photo:
//       "https://images.unsplash.com/photo-1661971645582-eb406693b81e?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fEJydWdlc3xlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Bruges",
//     departureTime: "10:00",
//   },
//   {
//     title: "Hallstatt",
//     description: "Alpine lakeside village with picturesque scenery.",
//     price: 190,
//     photo:
//       "https://images.unsplash.com/photo-1698871061456-1834361d4e44?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fEhhbGxzdGF0dHxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Hallstatt",
//     departureTime: "10:00",
//   },
//   {
//     title: "Lucerne",
//     description: "Swiss town with mountain views and wooden bridges.",
//     price: 230,
//     photo:
//       "https://images.unsplash.com/photo-1551724481-dfdfeafdb139?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEx1Y2VybmV8ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Lucerne",
//     departureTime: "10:00",
//   },
//   {
//     title: "Interlaken",
//     description: "Adventure hub in the heart of the Swiss Alps.",
//     price: 240,
//     photo:
//       "https://images.unsplash.com/photo-1578569516094-33063f8acb44?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SW50ZXJsYWtlbnxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Interlaken",
//     departureTime: "10:00",
//   },
//   {
//     title: "Tromsø",
//     description: "Northern lights and Arctic adventures in Norway.",
//     price: 250,
//     photo:
//       "https://images.unsplash.com/photo-1518210329954-e94b5acb69f0?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
//     from: "Tirana",
//     to: "Tromsø",
//     departureTime: "10:00",
//   },
//   {
//     title: "Seville",
//     description: "Andalusian flair with flamenco and Moorish palaces.",
//     price: 195,
//     photo:
//       "https://images.unsplash.com/photo-1688404808661-92f72f2ea258?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2V2aWxsZXxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Seville",
//     departureTime: "10:00",
//   },
//   {
//     title: "Valencia",
//     description: "Beaches, arts, and futuristic architecture.",
//     price: 200,
//     photo:
//       "https://plus.unsplash.com/premium_photo-1754265612720-f38695eec756?q=80&w=775&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     from: "Tirana",
//     to: "Valencia",
//     departureTime: "10:00",
//   },
//   {
//     title: "Bled",
//     description: "Lakeside fairytale castle in Slovenia.",
//     price: 175,
//     photo:
//       "https://images.unsplash.com/photo-1504737248747-c20346f782b5?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QmxlZHxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Bled",
//     departureTime: "10:00",
//   },
//   {
//     title: "Riga",
//     description: "Latvian capital with Art Nouveau and medieval town.",
//     price: 160,
//     photo:
//       "https://images.unsplash.com/photo-1522054541898-adc6abd570e5?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UmlnYXxlbnwwfHwwfHx8MA%3D%3D",
//     from: "Tirana",
//     to: "Riga",
//     departureTime: "10:00",
//   },
//   {
//     title: "Tallinn",
//     description: "Charming Baltic capital with cobbled lanes.",
//     price: 170,
//     photo:
//       "https://images.unsplash.com/photo-1547918641-759efa55629a?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFRhbGxpbm58ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Tallinn",
//     departureTime: "10:00",
//   },
//   {
//     title: "Budapest",
//     description: "Thermal baths, Danube river views and nightlife.",
//     price: 200,
//     photo:
//       "https://images.unsplash.com/photo-1610752400564-c97cbbb5cfba?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEJ1ZGFwZXN0fGVufDB8fDB8fHww",
//     from: "Tirana",
//     to: "Budapest",
//     departureTime: "10:00",
//   },
//   {
//     title: "Kotor",
//     description: "Bay of Kotor with medieval streets and mountains.",
//     price: 185,
//     photo:
//       "https://images.unsplash.com/photo-1614122027743-50a9e6e8002f?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8S290b3J8ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Kotor",
//     departureTime: "10:00",
//   },
//   {
//     title: "Split",
//     description: "Dalmatian coast and Roman palaces by the sea.",
//     price: 200,
//     photo:
//       "https://images.unsplash.com/photo-1555990538-c48ab0a194b5?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3BsaXR8ZW58MHx8MHx8fDA%3D",
//     from: "Tirana",
//     to: "Split",
//     departureTime: "10:00",
//   },
// ];



