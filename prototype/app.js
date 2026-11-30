const app = document.querySelector("#app");
const template = document.querySelector("#search-template");

const search = {
  date: today(),
  start: "10:00",
  end: "12:00",
  capacity: 1,
  location: "",
  building: "",
  features: []
};
const bookings = [];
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

function locationFor(id) {
  return locations.find((location) => location.id === id);
}

function renderSearch() {
  app.replaceChildren(template.content.cloneNode(true));

  const form = document.querySelector("#search-form");
  const dateInput = document.querySelector("#date");
  dateInput.min = today();
  dateInput.value = search.date;
  document.querySelector("#start").value = search.start;
  document.querySelector("#end").value = search.end;
  document.querySelector("#capacity").value = search.capacity;

  const locationSelect = document.querySelector("#location");
  locationSelect.innerHTML += locations.map((location) =>
    `<option value="${location.id}">${escapeHtml(location.name)}</option>`
  ).join("");
  locationSelect.value = search.location;

  document.querySelector("#feature-options").innerHTML = features.map((feature) => `
    <label class="feature-option">
      <input type="checkbox" name="features" value="${feature.id}" ${search.features.includes(feature.id) ? "checked" : ""}>
      <span>${escapeHtml(feature.label)}</span>
    </label>
  `).join("");

  updateBuildingOptions(search.location);
  form.addEventListener("submit", handleSearch);
  locationSelect.addEventListener("change", () => {
    updateBuildingOptions(locationSelect.value);
  });
  document.querySelector("#reset-filters").addEventListener("click", resetFilters);
  updateSearchResults();
}

function updateBuildingOptions(locationId, selectedBuilding = "") {
  const buildingSelect = document.querySelector("#building");
  if (!buildingSelect) return;

  const buildings = [...new Set(rooms
    .filter((room) => !locationId || room.location === locationId)
    .map((room) => room.building))]
    .sort((a, b) => a.localeCompare(b, "de"));

  buildingSelect.innerHTML = `
    <option value="">Alle Gebäude</option>
    ${buildings.map((building) => `<option value="${escapeHtml(building)}">Gebäude ${escapeHtml(building)}</option>`).join("")}
  `;
  buildingSelect.value = buildings.includes(selectedBuilding) ? selectedBuilding : "";
}

function resetFilters() {
  const date = document.querySelector("#date").value || today();
  const start = document.querySelector("#start").value || "10:00";
  const end = document.querySelector("#end").value || "12:00";
  Object.assign(search, {
    date,
    start,
    end,
    capacity: 1,
    location: "",
    building: "",
    features: []
  });
  renderSearch();
}

function handleSearch(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  Object.assign(search, {
    date: String(formData.get("date")),
    start: String(formData.get("start")),
    end: String(formData.get("end")),
    capacity: Number(formData.get("capacity") || 1),
    location: String(formData.get("location") || ""),
    building: String(formData.get("building") || ""),
    features: formData.getAll("features").map(String)
  });

  const feedback = document.querySelector("#search-feedback");
  feedback.className = "feedback";

  if (!search.date || !search.start || !search.end) {
    feedback.textContent = "Bitte Datum, Beginn und Ende auswählen.";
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
  const count = document.querySelector("#results-count");
  if (!list || !feedback || !count) return;

  const matchingRooms = rooms.filter((room) => {
    if (search.location && room.location !== search.location) return false;
    if (search.building && room.building !== search.building) return false;
    if (room.capacity !== null && room.capacity < search.capacity) return false;
    if (!search.features.every((feature) => room.features.includes(feature))) return false;

    return !bookings.some((booking) =>
      booking.status === "bestätigt"
      && booking.roomId === room.id
      && booking.date === search.date
      && overlaps(search.start, search.end, booking.start, booking.end)
    );
  }).sort((roomA, roomB) =>
    roomA.location.localeCompare(roomB.location, "de")
    || roomA.building.localeCompare(roomB.building, "de")
    || roomA.room.localeCompare(roomB.room, "de")
  );

  count.textContent = `${matchingRooms.length} ${matchingRooms.length === 1 ? "Raum" : "Räume"}`;
  feedback.className = "feedback";

  if (matchingRooms.length === 0 && search.features.includes("computerraum")) {
    feedback.textContent = "Für Computerräume gibt es im öffentlich belegten Raumkatalog noch keine verifizierten Einträge.";
    feedback.classList.add("info");
  } else if (matchingRooms.length === 0) {
    feedback.textContent = "Keine Räume für diese Auswahl gefunden. Passe die Filter an und versuche es erneut.";
  } else {
    const locationLabel = search.location ? locationFor(search.location)?.name : "beiden HTW-Standorten";
    feedback.textContent = `Passende Räume am ${locationLabel} für ${formatDate(search.date)}, ${search.start}–${search.end} Uhr.`;
  }

  list.innerHTML = matchingRooms.map((room) => {
    const location = locationFor(room.location);
    const featureLabels = room.features.map((featureId) =>
      features.find((feature) => feature.id === featureId)?.label
    ).filter(Boolean);
    const isOpenUse = Boolean(room.availabilityNote);

    return `
      <article class="room-card">
        <div class="room-card-topline">
          <span class="room-category">${escapeHtml(room.category)}</span>
          <span class="room-building">Haus ${escapeHtml(room.building)}</span>
          ${room.isDemo ? '<span class="demo-label">Demo</span>' : ""}
        </div>
        <div class="room-card-content">
          <p class="room-location">${escapeHtml(location.name)}</p>
          <h3>${escapeHtml(room.name)}</h3>
          <p class="room-description">${escapeHtml(room.description)}</p>
          <div class="room-facts">
            <span class="room-fact"><span aria-hidden="true">⌖</span> ${escapeHtml(room.room)}</span>
            <span class="room-fact"><span aria-hidden="true">♧</span> ${room.capacity === null ? "Größe nicht veröffentlicht" : `Bis zu ${room.capacity} Personen`}</span>
          </div>
          <div class="tags">
            ${featureLabels.map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("")}
            ${isOpenUse ? '<span class="tag tag-open">Offene Nutzung</span>' : ""}
          </div>
        </div>
        <div class="room-card-footer">
          ${room.source
            ? `<a class="source-link" href="${room.source}" target="_blank" rel="noopener noreferrer">Raumdetails bei der HTW ↗</a>`
            : '<span class="source-demo">Fiktiver Raum · Demo</span>'
          }
          ${isOpenUse
            ? `<span class="availability-note">${escapeHtml(room.availabilityNote)}</span>`
            : `<button class="primary" type="button" data-room="${room.id}">Raum ansehen <span aria-hidden="true">→</span></button>`
          }
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll("[data-room]").forEach((button) => {
    button.addEventListener("click", () => renderReserve(button.dataset.room));
  });
}

function renderReserve(roomId) {
  const room = rooms.find((item) => item.id === roomId);
  if (!room) return;
  const location = locationFor(room.location);

  app.innerHTML = `
    <section class="page detail-page">
      <button class="back-button" type="button" data-view="search">← Zurück zur Suche</button>
      <div class="detail-layout">
        <article class="detail-card">
          ${room.isDemo ? '<p class="demo-banner">Fiktiver Beispieldatensatz · nicht offizieller HTW-Raumeintrag</p>' : ""}
          <p class="eyebrow">${escapeHtml(location.name)} · Haus ${escapeHtml(room.building)}</p>
          <h1>${escapeHtml(room.name)}</h1>
          <p class="detail-description">${escapeHtml(room.description)}</p>
          <div class="tags">
            ${room.features.map((id) => features.find((feature) => feature.id === id)?.label)
              .filter(Boolean).map((label) => `<span class="tag">${escapeHtml(label)}</span>`).join("")}
          </div>
          <dl class="detail-facts">
            <div><dt>Standort</dt><dd>${escapeHtml(location.name)}</dd></div>
            <div><dt>Adresse</dt><dd>${escapeHtml(location.address)}</dd></div>
            <div><dt>Raum</dt><dd>${escapeHtml(room.room)}</dd></div>
            <div><dt>Kapazität</dt><dd>${room.capacity === null ? "Nicht öffentlich angegeben" : `${room.capacity} Personen`}</dd></div>
          </dl>
          ${room.source
            ? `<a class="source-link" href="${room.source}" target="_blank" rel="noopener noreferrer">Quelle: HTW Berlin ↗</a>`
            : '<p class="source-demo">Nummerierung und Raumeigenschaften sind für den Prototyp erfunden.</p>'
          }
        </article>
        <aside class="detail-card reservation-card">
          <p class="eyebrow">Dein Zeitfenster</p>
          <h2>Raum reservieren</h2>
          <p class="selected-time">${escapeHtml(formatDate(search.date))}<br>${escapeHtml(search.start)}–${escapeHtml(search.end)} Uhr</p>
          <form id="reserve-form">
            <div class="field">
              <label for="group">Name deiner Gruppe</label>
              <input id="group" name="group" maxlength="60" placeholder="z. B. Team Nachhaltigkeit" required>
            </div>
            <div id="reserve-feedback" class="feedback" aria-live="polite"></div>
            <button class="primary reserve-button" type="submit">Demo-Reservierung bestätigen</button>
          </form>
          <p class="prototype-note">Die Buchung wird nur lokal in diesem Prototyp simuliert.</p>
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
      feedback.textContent = "Dieser Raum wurde inzwischen für dieses Zeitfenster reserviert.";
      feedback.className = "feedback error";
      return;
    }

    const group = String(new FormData(event.currentTarget).get("group") || "").trim();
    if (!group) {
      const feedback = document.querySelector("#reserve-feedback");
      feedback.textContent = "Bitte den Namen deiner Gruppe eintragen.";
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
  const location = locationFor(room.location);

  app.innerHTML = `
    <section class="page detail-page">
      <article class="detail-card confirmation-card">
        <div class="confirmation-icon" aria-hidden="true">✓</div>
        <p class="eyebrow">Demo-Reservierung erstellt</p>
        <h1>${escapeHtml(room.name)}</h1>
        <p class="status">Für diesen Prototyp bestätigt</p>
        <div class="selected-time">
          <strong>${escapeHtml(formatDate(activeBooking.date))}</strong>
          <p>${escapeHtml(activeBooking.start)}–${escapeHtml(activeBooking.end)} Uhr</p>
          <p>${escapeHtml(location.name)} · Haus ${escapeHtml(room.building)}</p>
          <p>Gruppe: ${escapeHtml(activeBooking.group)}</p>
        </div>
        <p class="prototype-note">Dies ist keine echte Buchung bei der HTW Berlin.</p>
        <div class="actions">
          <button class="primary" type="button" data-view="bookings">Meine Reservierungen</button>
          <button class="secondary" type="button" data-view="search">Weiteren Raum finden</button>
        </div>
      </article>
    </section>
  `;
}

function renderBookings() {
  const active = bookings.filter((booking) => booking.status === "bestätigt");

  app.innerHTML = `
    <section class="page detail-page">
      <div class="page-heading">
        <p class="eyebrow">Deine Auswahl</p>
        <h1>Meine Reservierungen</h1>
        <p>Die Einträge bleiben nur erhalten, solange diese Seite geöffnet ist.</p>
      </div>
      ${active.length ? `
        <div class="booking-list">
          ${active.map((booking) => {
            const room = rooms.find((item) => item.id === booking.roomId);
            const location = locationFor(room.location);
            return `
              <article class="booking-card">
                <div>
                  <p class="eyebrow">${escapeHtml(location.name)} · Haus ${escapeHtml(room.building)}</p>
                  <h2>${escapeHtml(room.name)}</h2>
                  <p class="meta">${escapeHtml(formatDate(booking.date))} · ${escapeHtml(booking.start)}–${escapeHtml(booking.end)} Uhr</p>
                  <p>Für ${escapeHtml(booking.group)}</p>
                  <span class="status">Demo · bestätigt</span>
                </div>
                <button class="danger" type="button" data-cancel="${booking.id}">Absagen</button>
              </article>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="empty">
          <h2>Noch keine Reservierungen</h2>
          <p>Finde einen passenden Raum und starte eine Demo-Reservierung.</p>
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
    month: "long",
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
