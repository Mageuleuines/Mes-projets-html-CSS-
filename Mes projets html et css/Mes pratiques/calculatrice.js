
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        // Bouton Clear (C)
        if(button.id === "clear"){
            display.value = "";
        }

        // Bouton Égal (=)
        else if(button.id === "equal"){
            try {
                display.value = eval(display.value); // calcule l'expression
            } catch {
                display.value = "Erreur";
            }
        }

        // Boutons normaux (chiffres et opérateurs)
        else {
            display.value += button.textContent;
        }
    });
});


