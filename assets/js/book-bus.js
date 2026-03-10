document.addEventListener("DOMContentLoaded", async function () {
  const busContainer = document.getElementById("busContainer");
  const searchCity = document.getElementById("searchCity");
  const searchTime = document.getElementById("searchTime");
  const clearFilters = document.getElementById("clearFilters");

  const modal = document.getElementById("ticketModal");
  const closeModal = document.getElementById("closeModal");

  const modalPhoto = document.getElementById("modalPhoto");
  const modalRoute = document.getElementById("modalRoute");
  const modalTime = document.getElementById("modalTime");
  const modalPrice = document.getElementById("modalPrice");
  const bookingDate = document.getElementById("bookingDate");
  const confirmBooking = document.getElementById("confirmBooking");

  let tickets = [];
  let currentList = [];
  let selectedTicket = null;

  async function loadBusTickets() {
    const res = await fetch("api/get_buses.php");
    tickets = await res.json();
    currentList = [...tickets];
    renderTickets(tickets);
  }

  function renderTickets(data) {
    currentList = data;
    busContainer.innerHTML = "";

    if (!data.length) {
      busContainer.innerHTML = "<p>Nuk ka bileta per kete kerkim.</p>";
      return;
    }

    data.forEach((ticket, index) => {
      const card = document.createElement("div");
      card.className = "bus__card";
      card.innerHTML = `
        <img src="${ticket.photo}" alt="Destination" class="bus__img">
        <div class="bus__info">
          <h3>${ticket.from_city} → ${ticket.to_city}</h3>
          <p><strong>Ora:</strong> ${ticket.departure_time}</p>
          <p><strong>Çmimi:</strong> €${ticket.price}</p>
          <button class="btn__book" data-index="${index}">Shiko Detajet</button>
        </div>
      `;
      busContainer.appendChild(card);
    });

    document.querySelectorAll(".btn__book").forEach(btn => {
      btn.addEventListener("click", function () {
        const idx = Number(this.getAttribute("data-index"));
        selectedTicket = currentList[idx];
        openModal(selectedTicket);
      });
    });
  }

  function openModal(ticket) {
    modal.style.display = "block";
    modalPhoto.src = ticket.photo || "";
    modalRoute.textContent = `${ticket.from_city} → ${ticket.to_city}`;
    modalTime.textContent = ticket.departure_time || "-";
    modalPrice.textContent = ticket.price ?? "-";
    bookingDate.min = new Date().toISOString().split("T")[0];
    bookingDate.value = "";
  }

  closeModal.onclick = () => modal.style.display = "none";
  window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

  confirmBooking.addEventListener("click", async () => {
    if (!bookingDate.value) {
      alert("Ju lutem zgjidhni nje date!");
      return;
    }

    const pendingEmail = localStorage.getItem("pendingEmail") || "";

    const res = await fetch("api/save_bus_reservation.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bus_id: selectedTicket.id,
        user_email: pendingEmail,
        booking_date: bookingDate.value
      })
    });

    const result = await res.json();
    alert(result.message);

    if (result.success) {
      localStorage.removeItem("pendingEmail");
      modal.style.display = "none";
    }
  });

  function filterTickets() {
    const city = (searchCity.value || "").toLowerCase();
    const time = searchTime.value;

    const filtered = tickets.filter(t =>
      (t.from_city.toLowerCase().includes(city) || t.to_city.toLowerCase().includes(city)) &&
      (time ? t.departure_time === time : true)
    );

    renderTickets(filtered);
  }

  searchCity.addEventListener("input", filterTickets);
  searchTime.addEventListener("change", filterTickets);
  clearFilters.addEventListener("click", () => {
    searchCity.value = "";
    searchTime.value = "";
    renderTickets(tickets);
  });

  await loadBusTickets();
});