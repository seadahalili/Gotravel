document.addEventListener("DOMContentLoaded", async function () {
  const serviceContainer = document.getElementById("flightContainer");
  const modal = document.getElementById("flightModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalPrice = document.getElementById("modalPrice");
  const bookingDate = document.getElementById("bookingDate");
  const confirmBooking = document.getElementById("confirmBooking");
  const bookingLink = document.getElementById("bookingLink");
  const flightClass = document.getElementById("flightClass");

  let selectedFlight = null;
  let services = [];

  async function loadFlights() {
    const res = await fetch("api/get_flights.php");
    services = await res.json();
    renderFlightCards();
  }

  const todayStr = new Date().toISOString().split("T")[0];
  bookingDate.min = todayStr;

  function renderFlightCards() {
    serviceContainer.innerHTML = "";

    services.forEach((service, index) => {
      const card = document.createElement("article");
      card.className = "destination__card";
      card.innerHTML = `
        <img src="${service.photo}" alt="image" class="destination__img" />
        <div class="destination__data">
          <h3 class="destination__subtitle">${service.title}</h3>
          <h2 class="destination__title">€${service.price}</h2>
          <p class="destination__country">${service.description}</p>
        </div>
      `;

      card.addEventListener("click", () => openModal(index));
      serviceContainer.appendChild(card);
    });
  }

  function openModal(index) {
    selectedFlight = services[index];
    modalImg.src = selectedFlight.photo;
    modalTitle.textContent = selectedFlight.title;
    modalDesc.innerHTML = `
      <p><strong>From:</strong> ${selectedFlight.from_city || "N/A"}</p>
      <p><strong>To:</strong> ${selectedFlight.to_city || "N/A"}</p>
      <p><strong>Departure:</strong> ${selectedFlight.departure_time}</p>
      <p>${selectedFlight.description}</p>
    `;
    modalPrice.textContent = `€${selectedFlight.price}`;
    modal.style.display = "flex";

    bookingDate.min = todayStr;
    bookingDate.value = "";
    bookingLink.href = "https://www.booking.com/";
    bookingLink.target = "_blank";
  }

  document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
    bookingDate.value = "";
  };

  confirmBooking.onclick = async () => {
    if (!selectedFlight) {
      alert("Zgjedh nje fluturim fillimisht.");
      return;
    }

    const date = bookingDate.value;
    const flightClassValue = flightClass.value;

    if (!date) {
      alert("Ju lutem zgjidhni daten.");
      return;
    }

    const pendingEmail = localStorage.getItem("pendingEmail") || "";

    const res = await fetch("api/save_flight_reservation.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        flight_id: selectedFlight.id,
        user_email: pendingEmail,
        flight_class: flightClassValue,
        booking_date: date
      })
    });

    const result = await res.json();
    alert(result.message);

    if (result.success) {
      localStorage.removeItem("pendingEmail");
      modal.style.display = "none";
    }
  };

  await loadFlights();
});