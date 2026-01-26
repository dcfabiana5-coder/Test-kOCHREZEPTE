function toggleStatus(id) {
  const buy = document.getElementById(id);
  buy.classList.toggle("gekauft");
  if (buy.classList.contains("gekauft")) {
    buy.textContent = "Gekauft";
  } else {
    buy.textContent = "Nicht gekauft";
  }
  // Speichere den Status im localStorage
  localStorage.setItem(
    id,
    buy.classList.contains("gekauft") ? "gekauft" : "nicht",
  );
}

function initStatuses() {
  const statuses = document.querySelectorAll(".status");
  statuses.forEach((status) => {
    const id = status.id;
    const stored = localStorage.getItem(id);
    if (stored === "gekauft") {
      status.classList.add("gekauft");
      status.textContent = "Gekauft";
    } else {
      status.classList.remove("gekauft");
      status.textContent = "Nicht gekauft";
    }
  });
}

window.onload = initStatuses;
