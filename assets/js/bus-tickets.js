 document.addEventListener("DOMContentLoaded", () => {
  const busForm = document.getElementById("busForm");
  if (!busForm) return;

  const tableBody = document.getElementById("busTableBody");
  const saveEditBtn = document.getElementById("saveEdit");
  const clearAllBtn = document.getElementById("clearAll");
  let editId = null;
  let busTickets = [];

  const $ = (id) => document.getElementById(id);

  function fmtTime12h(t24) {
    if (!t24) return "-";
    const d = new Date(`1970-01-01T${t24}`);
    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  async function loadBusTickets() {
    const res = await fetch("api/get_buses.php");
    busTickets = await res.json();
    renderTickets();
  }

  function renderTickets() {
    tableBody.innerHTML = "";
    busTickets.forEach((ticket, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${ticket.from_city}</td>
        <td>${ticket.to_city}</td>
        <td>€${Number(ticket.price)}</td>
        <td>${fmtTime12h(ticket.departure_time)}</td>
        <td>${
          ticket.photo
            ? `<img src="${ticket.photo}" width="60" height="40" style="object-fit:cover;border-radius:6px">`
            : "-"
        }</td>
        <td>
          <a href="#busticket"><button class="btn btn-sm btn-warning me-2" onclick="editTicket(${ticket.id})">Edit</button></a>
          <button class="btn btn-sm btn-danger" onclick="deleteTicket(${ticket.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }

  window.editTicket = function (id) {
    const t = busTickets.find((b) => Number(b.id) === Number(id));
    if (!t) return;

    $("from").value = t.from_city;
    $("to").value = t.to_city;
    $("price").value = t.price;
    $("time").value = t.departure_time;
    $("photo").value = t.photo || "";
    saveEditBtn.classList.remove("d-none");
    editId = id;
  };

  window.deleteTicket = async function (id) {
    if (!confirm("Are you sure you want to delete this ticket?")) return;

    const res = await fetch("api/delete_bus.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });

    const result = await res.json();
    alert(result.message);
    loadBusTickets();
  };

  busForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newTicket = {
      from: $("from").value.trim(),
      to: $("to").value.trim(),
      price: Number($("price").value),
      time: $("time").value,
      photo: $("photo").value.trim(),
    };

    const res = await fetch("api/save_bus.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTicket)
    });

    const result = await res.json();
    alert(result.message);
    busForm.reset();
    loadBusTickets();
  });

  saveEditBtn.addEventListener("click", async () => {
    if (!editId) return;

    const updated = {
      id: editId,
      from: $("from").value.trim(),
      to: $("to").value.trim(),
      price: Number($("price").value),
      time: $("time").value,
      photo: $("photo").value.trim(),
    };

    const res = await fetch("api/update_bus.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });

    const result = await res.json();
    alert(result.message);
    busForm.reset();
    saveEditBtn.classList.add("d-none");
    editId = null;
    loadBusTickets();
  });

  clearAllBtn?.addEventListener("click", async () => {
    if (!confirm("Delete all tickets?")) return;

    for (const ticket of busTickets) {
      await fetch("api/delete_bus.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: ticket.id })
      });
    }

    loadBusTickets();
  });

  loadBusTickets();
});













  // const seed = [
  //   {
  //     from: "Berlin",
  //     to: "Prague",
  //     price: 30,
  //     time: "08:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UHJhZ3VlfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Vienna",
  //     to: "Budapest",
  //     price: 25,
  //     time: "09:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1616432902940-b7a1acbc60b3?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8QnVkYXBlc3R8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "Paris",
  //     to: "Brussels",
  //     price: 28,
  //     time: "07:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1626013969117-8c13864fdb2d?w=700&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QnJ1c3NlbHN8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "Rome",
  //     to: "Florence",
  //     price: 22,
  //     time: "10:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1543429257-3eb0b65d9c58?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RmxvcmVuY2V8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "Barcelona",
  //     to: "Valencia",
  //     price: 26,
  //     time: "12:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1725208179317-c5e56702816a?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fHZhbGVuY2lhfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Amsterdam",
  //     to: "Rotterdam",
  //     price: 18,
  //     time: "14:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1526505917130-857817501277?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Um90dGVyZGFtfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Lisbon",
  //     to: "Porto",
  //     price: 30,
  //     time: "09:45",
  //     photo:
  //       "https://images.unsplash.com/photo-1513735492246-483525079686?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UG9ydG98ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "Copenhagen",
  //     to: "Hamburg",
  //     price: 34,
  //     time: "13:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1598790969148-62630087609e?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8SGFtYnVyZ3xlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Warsaw",
  //     to: "Krakow",
  //     price: 20,
  //     time: "11:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1670166819528-aadfddc48070?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8S3Jha293fGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Milan",
  //     to: "Venice",
  //     price: 27,
  //     time: "15:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1655853059431-f214f52f0e02?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     from: "Athens",
  //     to: "Thessaloniki",
  //     price: 33,
  //     time: "06:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1641758140558-ee487bb94c0e?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGhlc3NhbG9uaWtpfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Berlin",
  //     to: "Munich",
  //     price: 35,
  //     time: "16:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1577462281852-279bf4986f7b?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TXVuaWNofGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Zurich",
  //     to: "Geneva",
  //     price: 40,
  //     time: "08:15",
  //     photo:
  //       "https://images.unsplash.com/photo-1574904935745-7e40279f589d?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z2VuZXZhJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Oslo",
  //     to: "Bergen",
  //     price: 38,
  //     time: "07:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1609951022212-7aff21c1ab1f?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QmVyZ2VufGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Ljubljana",
  //     to: "Zagreb",
  //     price: 20,
  //     time: "10:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1563708848350-2b7f37174b94?q=80&w=861&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     from: "Sofia",
  //     to: "Plovdiv",
  //     price: 18,
  //     time: "11:45",
  //     photo:
  //       "https://images.unsplash.com/photo-1633210181101-774c588bc997?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGxvdmRpdnxlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Sarajevo",
  //     to: "Mostar",
  //     price: 17,
  //     time: "14:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1544329095-a7c19df83018?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TW9zdGFyfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Skopje",
  //     to: "Ohrid",
  //     price: 15,
  //     time: "13:15",
  //     photo:
  //       "https://images.unsplash.com/photo-1629390548034-0b2b2f039444?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fE9ocmlkfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Belgrade",
  //     to: "Novi Sad",
  //     price: 14,
  //     time: "09:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1635183529733-df2fc30650be?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Tm92aSUyMFNhZHxlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Tirana",
  //     to: "Shkodra",
  //     price: 10,
  //     time: "12:15",
  //     photo:
  //       "https://images.unsplash.com/photo-1659853436314-60603692b105?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     from: "Tirana",
  //     to: "Durres",
  //     price: 8,
  //     time: "08:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1622748823624-7ac15755a690?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8RHVycmVzfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Thessaloniki",
  //     to: "Skopje",
  //     price: 25,
  //     time: "14:45",
  //     photo:
  //       "https://images.unsplash.com/photo-1600779899814-40d237afe7db?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U2tvcGplfGVufDB8fDB8fHww",
  //   },
  //   {
  //     from: "Podgorica",
  //     to: "Kotor",
  //     price: 12,
  //     time: "17:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1614122027743-50a9e6e8002f?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8S290b3J8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "Split",
  //     to: "Dubrovnik",
  //     price: 30,
  //     time: "18:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1626699848008-7e419bc4e237?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fER1YnJvdm5pa3xlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Riga",
  //     to: "Vilnius",
  //     price: 24,
  //     time: "07:45",
  //     photo:
  //       "https://images.unsplash.com/flagged/photo-1569359268637-aea1d77614c9?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     from: "Tallinn",
  //     to: "Riga",
  //     price: 22,
  //     time: "09:00",
  //     photo:
  //       "https://images.unsplash.com/photo-1567669721460-221b82865ee0?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UmlnYXxlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Helsinki",
  //     to: "Turku",
  //     price: 28,
  //     time: "15:30",
  //     photo:
  //       "https://images.unsplash.com/photo-1659707068454-3547777260c7?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8VHVya3V8ZW58MHx8MHx8fDA%3D",
  //   },
  //   {
  //     from: "London",
  //     to: "Manchester",
  //     price: 32,
  //     time: "17:45",
  //     photo:
  //       "https://images.unsplash.com/photo-1724135869739-6055627ba5df?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWFuY2hlc3RlcnxlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Edinburgh",
  //     to: "Glasgow",
  //     price: 19,
  //     time: "11:15",
  //     photo:
  //       "https://images.unsplash.com/photo-1621519604512-85ea63c15ca2?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8R2xhc2dvd3xlbnwwfHwwfHx8MA%3D%3D",
  //   },
  //   {
  //     from: "Dublin",
  //     to: "Galway",
  //     price: 29,
  //     time: "10:45",
  //     photo:
  //       "https://images.unsplash.com/photo-1692804239075-4d4dc0cd565b?w=1000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8R2Fsd2F5fGVufDB8fDB8fHww",
  //   },
  // ];

