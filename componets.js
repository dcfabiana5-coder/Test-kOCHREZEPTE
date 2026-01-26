function toggleStatus(id) {
  const el = document.getElementById(id);
  el.classList.toggle("gekauft");
  if (el.classList.contains("gekauft")) {
    el.textContent = "Gekauft";
  } else {
    el.textContent = "Nicht gekauft";
  }
}
