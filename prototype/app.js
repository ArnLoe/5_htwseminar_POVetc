const app = document.querySelector("#app");
const template = document.querySelector("#search-template");

let search = {
  date: "",
  start: "",
  end: "",
  capacity: 1
};
let bookings = [];
let activeBooking = null;

function today() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function overlaps(startA, endA, startB, endB) {
  return startA < endB && startB < endA;
}

function renderSearch() {
  app.replaceChildren(template.content.cloneNode(true));

  const dateInput = document.querySelector("#date");
  dateInput.min = today();
  dateInput.value = search.date || today();
  document.querySelector("#start").value = search.start || "10:00";
  document.querySelector("#end").value = search.end || "12:00";
  document.querySelector("#capacity").value = search.capacity;

  const form = document.querySelector("#search-form");
  form.addEventListener("submit", handleSearch);
  updateSearchResults();
}

function handleSearch(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  search = {
    date: String(formData.get("date")),
    start: String(formData.get("start")),
    end: String(formData.get("end")),
    capacity: Number(formData.get("capacity") || 1)
  };

  const feedback = document.querySelector("#search-feedback");
  feedback.className = "feedback";

  if (!search.date || !search.start || !search.end) {
    feedback.textContent = "Bitte Datum, Startzeit und Endzeit auswählen.";
    feedback.classList.add("error");
    return;
  }

  if (search.start >= search.end) {
    feedback.textContent = "Die Endzeit muss nach der Startzeit liegen.";
    feedback.classList.add("error");
    return;
  }

  if (search.date < today()) {
    feedback.textContent = "Das Datum darf nicht in der Vergangenheit liegen.";
    feedback.classList.add("error");
    return;
  }

  updateSearchResults();
}

function updateSearchResults() {
  const list = document.querySelector("#room-list");
  const feedback = document.querySelector("#search-feedback");
  if (!list) return;

  const available = rooms.filter((room) => {
    if (room.capacity < search.capacity) return false;

    return !bookings.some((booking) => {
      return booking.status === "bestätigt"
        && booking.roomId === room.id
        && booking.date === search.date
        && overlaps(search.start, search.end, booking.start, booking.end);
    });
  });

  if (!available.length) {
    list.innerHTML = "";
    feedback.textContent = "Für dieses Zeitfenster ist kein passender Raum frei.";
    feedback.className = "feedback";
  } else {
    feedback.textContent = `${available.length} passende Räume gefunden.`;
    feedback.className = "feedback";
  }

  list.innerHTML = available.map((room) => `
    <article class="room-card">
      <div>
        <h2>${escapeHtml(room.name)}</h2>
        <p class="meta">${escapeHtml(room.building)} · ${room.capacity} Plätze</p>
        <div class="tags">
          ${room.quiet ? '<span class="tag">Ruhige Zone</span>' : ""}
          ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
      <button class="primary" type="button" data-room="${room.id}">Raum auswählen</button>
    </article>
  `).join("");

  list.querySelectorAll("[data-room]").forEach((button) => {
    button.addEventListener("click", () => renderReserve(button.dataset.room));
  });
}

function renderReserve(roomId) {
  const room = rooms.find((item) => item.id === roomId);
  if (!room) return;

  app.innerHTML = `
    <section class="page">
      <div class="page-heading">
        <p class="eyebrow">Reservierung</p>
        <h1>${escapeHtml(room.name)}</h1>
      </div>
      <div class="detail-layout">
        <div class="detail-card">
          <h2>Projektgruppe hinterlegen</h2>
          <form id="reserve-form">
            <div class="field">
              <label for="group">Name der Gruppe oder reservierende Person</label>
              <input id="group" name="group" maxlength="60" required>
            </div>
            <div class="summary">
              <strong>Gewähltes Zeitfenster</strong>
              <p>${escapeHtml(formatDate(search.date))}<br>${escapeHtml(search.start)} bis ${escapeHtml(search.end)} Uhr</p>
            </div>
            <div id="reserve-feedback" class="feedback" aria-live="polite"></div>
            <div class="actions">
              <button class="primary" type="submit">Reservierung bestätigen</button>
              <button class="secondary" type="button" data-view="search">Zurück zur Suche</button>
            </div>
          </form>
        </div>
        <aside class="detail-card">
          <h2>Raumdetails</h2>
          <p class="meta">${escapeHtml(room.building)} · ${room.capacity} Plätze</p>
          <div class="tags">
            ${room.quiet ? '<span class="tag">Ruhige Zone</span>' : ""}
            ${room.equipment.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </aside>
      </div>
    </section>
  `;

  document.querySelector("#reserve-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const conflict = bookings.some((booking) =>
      booking.status === "bestätigt"
      && booking.roomId === room.id
      && booking.date === search.date
      && overlaps(search.start, search.end, booking.start, booking.end)
    );

    if (conflict) {
      const feedback = document.querySelector("#reserve-feedback");
      feedback.textContent = "Dieser Raum wurde inzwischen für das Zeitfenster reserviert.";
      feedback.className = "feedback error";
      return;
    }

    const group = new FormData(event.currentTarget).get("group").toString().trim();
    if (!group) {
      const feedback = document.querySelector("#reserve-feedback");
      feedback.textContent = "Bitte eine Gruppe oder Person eintragen.";
      feedback.className = "feedback error";
      return;
    }

    activeBooking = {
      id: `reservation-${Date.now()}`,
      roomId: room.id,
      group,
      date: search.date,
      start: search.start,
      end: search.end,
      status: "bestätigt"
    };
    bookings.push(activeBooking);
    renderConfirmation();
  });
}

function renderConfirmation() {
  if (!activeBooking) return;
  const room = rooms.find((item) => item.id === activeBooking.roomId);

  app.innerHTML = `
    <section class="page">
      <div class="detail-card">
        <p class="eyebrow">Erfolgreich reserviert</p>
        <h1>${escapeHtml(room.name)}</h1>
        <p class="status">Bestätigt</p>
        <div class="summary">
          <strong>${escapeHtml(formatDate(activeBooking.date))}</strong>
          <p>${escapeHtml(activeBooking.start)} bis ${escapeHtml(activeBooking.end)} Uhr</p>
          <p>Für: ${escapeHtml(activeBooking.group)}</p>
        </div>
        <div class="actions">
          <button class="primary" type="button" data-view="bookings">Meine Reservierungen</button>
          <button class="secondary" type="button" data-view="search">Weiteren Raum suchen</button>
        </div>
      </div>
    </section>
  `;
}

function renderBookings() {
  const active = bookings.filter((booking) => booking.status === "bestätigt");

  app.innerHTML = `
    <section class="page">
      <div class="page-heading">
        <p class="eyebrow">Meine Buchungen</p>
        <h1>Reservierungen</h1>
      </div>
      ${active.length ? `
        <div class="booking-list">
          ${active.map((booking) => {
            const room = rooms.find((item) => item.id === booking.roomId);
            return `
              <article class="booking-card">
                <div>
                  <h2>${escapeHtml(room.name)}</h2>
                  <p class="meta">${escapeHtml(formatDate(booking.date))} · ${escapeHtml(booking.start)}–${escapeHtml(booking.end)} Uhr</p>
                  <p>Für ${escapeHtml(booking.group)}</p>
                  <span class="status">Bestätigt</span>
                </div>
                <button class="danger" type="button" data-cancel="${booking.id}">Reservierung absagen</button>
              </article>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="empty">
          <h2>Noch keine Reservierungen</h2>
          <p>Finde einen freien Raum und reserviere ein Zeitfenster.</p>
          <button class="primary" type="button" data-view="search">Raum finden</button>
        </div>
      `}
    </section>
  `;

  app.querySelectorAll("[data-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const booking = bookings.find((item) => item.id === button.dataset.cancel);
      if (!booking) return;
      booking.status = "abgesagt";
      renderBookings();
    });
  });
}

function formatDate(dateValue) {
  if (!dateValue) return "";
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(`${dateValue}T12:00:00`));
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (!viewButton) return;
  if (viewButton.dataset.view === "search") renderSearch();
  if (viewButton.dataset.view === "bookings") renderBookings();
});

renderSearch();
