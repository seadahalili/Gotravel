document.addEventListener("DOMContentLoaded", async () => {
  const serviceContainer = document.getElementById("serviceContainer");
  if (!serviceContainer) return;

  let reservationsSection = document.getElementById("reservationsSection");
  if (!reservationsSection) {
    reservationsSection = document.createElement("section");
    reservationsSection.id = "reservationsSection";
    reservationsSection.className = "container";
    reservationsSection.style.marginTop = "3rem";
    reservationsSection.innerHTML = `
      <h2 class="section__title">Reservations</h2>

      <div class="grid" style="gap:2rem">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem">
            <h3 class="section__title" style="font-size:1.25rem">Flight Reservations</h3>
            <button id="clearFlights" class="button button__opa-30">Clear Flights</button>
          </div>
          <div class="table__wrapper" style="overflow:auto;border-radius:12px;border:1px solid #eee; padding:2rem">
            <table id="flightReservationsTable" class="table" style="width:100%;border-collapse:collapse;min-width:900px">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Photo</th>
                  <th>Title</th>
                  <th>From → To</th>
                  <th>Departure</th>
                  <th>Class</th>
                  <th>Date</th>
                  <th>Price</th>
                  <th>User Email</th>
                  <th>Booked At</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
        </div>

        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1rem">
            <h3 class="section__title" style="font-size:1.25rem">Bus Reservations</h3>
            <button id="clearBuses" class="button button__opa-30">Clear Buses</button>
          </div>
          <div class="table__wrapper" style="overflow:auto;border-radius:12px;border:1px solid #eee;padding:2rem">
            <table id="busReservationsTable" class="table" style="width:100%;border-collapse:collapse;min-width:900px">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Photo</th>
                  <th>From → To</th>
                  <th>Time</th>
                  <th>Date</th>
                  <th>Price</th>
                  <th>User Email</th>
                  <th>Booked At</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    serviceContainer.parentElement.appendChild(reservationsSection);
  }

  function fmtCurrency(v){ const n=Number(v); return isNaN(n) ? "-" : `€${n}`; }
  function fmtDate(d){ if(!d) return "-"; return new Date(d).toLocaleDateString(); }
  function fmtDateTime(d){ if(!d) return "-"; return new Date(d).toLocaleString(); }

  async function loadReservations() {
    const res = await fetch("api/get_all_reservations.php");
    const data = await res.json();

    const flightBody = document.querySelector("#flightReservationsTable tbody");
    const busBody = document.querySelector("#busReservationsTable tbody");

    flightBody.innerHTML = "";
    busBody.innerHTML = "";

    if (!data.flights.length) {
      flightBody.innerHTML = `<tr><td colspan="10" style="padding:1rem;text-align:center">No flight reservations yet.</td></tr>`;
    } else {
      data.flights.forEach((r, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${i+1}</td>
          <td>${r.photo ? `<img src="${r.photo}" style="width:60px;height:40px;object-fit:cover;border-radius:8px">` : "-"}</td>
          <td>${r.title}</td>
          <td>${r.from_city} → ${r.to_city}</td>
          <td>${r.departure_time}</td>
          <td>${r.flight_class}</td>
          <td>${fmtDate(r.booking_date)}</td>
          <td>${fmtCurrency(r.price)}</td>
          <td>${r.user_email || "-"}</td>
          <td>${fmtDateTime(r.created_at)}</td>
        `;
        flightBody.appendChild(tr);
      });
    }

    if (!data.buses.length) {
      busBody.innerHTML = `<tr><td colspan="8" style="padding:1rem;text-align:center">No bus reservations yet.</td></tr>`;
    } else {
      data.buses.forEach((r, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${i+1}</td>
          <td>${r.photo ? `<img src="${r.photo}" style="width:60px;height:40px;object-fit:cover;border-radius:8px">` : "-"}</td>
          <td>${r.from_city} → ${r.to_city}</td>
          <td>${r.departure_time}</td>
          <td>${fmtDate(r.booking_date)}</td>
          <td>${fmtCurrency(r.price)}</td>
          <td>${r.user_email || "-"}</td>
          <td>${fmtDateTime(r.created_at)}</td>
        `;
        busBody.appendChild(tr);
      });
    }
  }

  document.getElementById("clearFlights").addEventListener("click", async () => {
    if (!confirm("Clear ALL flight reservations?")) return;
    await fetch("api/clear_flight_reservations.php");
    loadReservations();
  });

  document.getElementById("clearBuses").addEventListener("click", async () => {
    if (!confirm("Clear ALL bus reservations?")) return;
    await fetch("api/clear_bus_reservations.php");
    loadReservations();
  });

  loadReservations();
});