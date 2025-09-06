// ---------------------- MENU RESPONSIVO ----------------------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ---------------------- POPUP ----------------------
const popup = document.getElementById("popup");
const popupClose = document.getElementById("popup-close");
const popupBtn = document.getElementById("popup-btn");

// Fecha o popup no "X"
popupClose.addEventListener("click", () => {
  popup.style.display = "none";
});

// Fecha popup ao clicar fora
window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// Fecha popup no botão
popupBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// ---------------------- FORMULÁRIO COM POPUP ----------------------
const form = document.getElementById("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      popup.style.display = "flex"; // Mostra popup
      form.reset(); // Limpa formulário
    } else {
      alert("⚠️ Ocorreu um erro ao enviar. Tente novamente.");
    }
  } catch (error) {
    alert("⚠️ Falha na conexão. Tente novamente.");
  }
});
// ---------------------- FORMULÁRIO DE EVENTOS ----------------------
const eventForm = document.getElementById("event-form");

eventForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(eventForm);

  try {
    const response = await fetch(eventForm.action, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      popup.style.display = "flex"; // Mostra popup
      eventForm.reset(); // Limpa formulário
    } else {
      alert("⚠️ Ocorreu um erro ao enviar. Tente novamente.");
    }
  } catch (error) {
    alert("⚠️ Falha na conexão. Tente novamente.");
  }
});
