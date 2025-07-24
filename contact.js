document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const nomInput = document.getElementById("nom");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const resultat = document.getElementById("resultat");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi par défaut

    const nom = nomInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Vérification du nom (ne doit pas contenir de chiffres)
    const contientChiffres = /\d/.test(nom);
    if (contientChiffres) {
      resultat.textContent = "❌ Le nom ne doit pas contenir de chiffres.";
      resultat.style.color = "red";
      return;
    }

    // Vérification de l'email (doit contenir @gmail.com)
    if (!email.endsWith("@gmail.com")) {
      resultat.textContent = "❌ L'email doit se terminer par @gmail.com.";
      resultat.style.color = "red";
      return;
    }

    // Si tout est valide
    resultat.textContent = "✅ Message validé. Redirection en cours...";
    resultat.style.color = "green";

    // Redirection après 1.5 seconde (par exemple vers l'accueil)
    setTimeout(() => {
      window.location.href = "finale.html";
    }, 1500);
  });
});