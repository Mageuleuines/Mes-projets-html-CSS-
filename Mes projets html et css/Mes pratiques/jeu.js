
// nombre aleatoire entre 1 et 100

let nombreSecret=Math.floor(Math.random() * 100) + 1;
let message= document.getElementById("message");
let btnRejouer= document.getElementById("btnRejouer");

document.getElementById("btnVerifier").addEventListener("click", function(){
    let choix= Number(document.getElementById("nombreEntre").value);

    if (choix===nombreSecret) {
        message.textContent="Bravo ! Tu as trouver le bon nombre !";
        message.style.display="inline-block"; 
    }

    else if (choix > nombreSecret) {
        message.textContent="Trop grand ! Essaie un nombre plus petit !";
        message.style.color="red";
    }

    else if (choix < nombreSecret) {
        message.textContent="Trop petit ! Essaie un nombre plus grand !";
        message.style.color="red";    
    }
});