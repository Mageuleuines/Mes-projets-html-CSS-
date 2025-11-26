// Quand on clique sur le bouton "Par ici", on descend vers la section steps
document.querySelector(".button").addEventListener("click", function() {
    document.querySelector("#steps").scrollIntoView({ 
        behavior: "smooth" 
    });
});


// Sélectionne tous les boutons "Plus d'infos"
const infoButtons = document.querySelectorAll(".possibility .button");

infoButtons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Merci de votre intérêt ! Plus d'informations arrivent bientôt 😊");
    });
});


// Validation + effet "Envoi..."
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");
    const submitBtn = document.querySelector("#submitBtn");

    if (form && submitBtn) {
        form.addEventListener("submit", (event) => {
            event.preventDefault(); // Empêche l'envoi classique

            const name = document.querySelector("#nom").value.trim();
            const email = document.querySelector("#email").value.trim();

            if (name === "" || email === "") {
                alert("⚠️ Veuillez remplir tous les champs !");
                return;
            }

            // Bouton passe en mode "chargement"
            submitBtn.disabled = true;
            submitBtn.textContent = "Envoi...";

            // Simulation d’un délai (ex: serveur qui traite la demande)
            setTimeout(() => {
                alert("✅ Merci " + name + "! Nous vous contacterons à " + email);

                // Réinitialisation
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = "Envoyer";
            }, 2000); // 2 secondes
        });
    }
});



