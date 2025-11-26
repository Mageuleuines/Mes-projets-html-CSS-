

//alert('salut js')
//console.log("couccou");

var unTexte="voici un texte";

console.log(unTexte);

const prenom="justine";

console.log(prenom);

// let=variable peut evoluer

let unChiffre=24;

unChiffre=22;

console.log(unChiffre);

let chaine="je suis une chaine de caractere";

//la concatenation

let nouvelleChaine="chaine precedente:" + chaine;

console.log(nouvelleChaine);

// type de donnees

let string="je suis une chaine caratere";
let number=24;
let boolean=false;

// tableau:il y'a les crochets
let array=["je"  ,47,true]

// objet:il y'a les accolade

let objet={
    prenom:"audrey" 
}

// les operateurs

console.log(5 + 6);
console.log(5 - 6);
console.log(5 / 6);
console.log(5 * 6);
// puissance
console.log(5 ** 6);

// operateurs d'affectation

let total=3;
total=total+1;
// total++;  /*incrementation*/
// total--; /*decrementation*/
// total+=5;
// total-=5;

console.log(total);

// structure de controle
let x=2;
let y=2;

/*if(x>y){
    alert("YES x plus gros que y");
}
    else if(y>x)
    {
        alert("y plus grand !");
    }
    else{
        alert("LES DEUX SONT EGAUX");
    }*/

// on teste si la variable est 'TRUE'

if (x) {
    // console.log("x existe !");
    
}

// === teste l'egalite
if ((x===y)){
//    console.log("les deux sont egaux");
    
} else{
    // console.log("pas egaux");
    
}

let a=2;
let b="2"
// == teste l'egalite de la valeur sans prendre en compte le type
if ((a==b)){
//    console.log("les deux sont egaux");
    
} else{
    console.log("pas egaux");
    
}

// || ou soit l'un soit l'autre
// && et il faut que toutes les conditions soient reunir

if (x<y || x>1) {
//    console.log("UI");
    
}

if (x<y && x>1) {
   console.log("UI");
    
}


// les fonctions

function faireQuelqueChose() {
    console.log("je fais un truc");
    console.log(5+6);
    alert("calcul termine")
}
// il faut imperativement appeler la fonction pour qu'elle se joue
//  appel de la fonction: faireQuelqueChose();

// fonction fleche
const addition=(a,b) => {
    console.log(a+b);  
};

//  addition=(4,3);
//   addition=(432,5745);

//   la porte des variables

function add2() {
   let a=4;
   console.log(a+2);  
}

add2();

// Application sur le index.js
// -SELECTEURS
// document.querySelector("h4").style.background='yellow';

// const baliseHTML =document.querySelector("h4");

// console.log(baliseHTML);

// baliseHTML.style.background="yellow";


// -comment gerer les evenements sur le CLICK

const questionContainer= document.querySelector(".click-event");
const btn1 =document.querySelector('#btn-1');
const btn2 =document.getElementById('btn-2');  /*ici plus besion de mettre #  */
const response=document.querySelector("p");

console.log('response');


console.log(btn1,btn2);

// console.log(questionContainer);

questionContainer.addEventListener('click',()=>{
    // questionContainer.style.background="red"
    // questionContainer.style.border="3px solid teal"

    questionContainer.classList.toggle("question-clicked");   /*toggle:permet d'activer ou desactiver une chose automatiquement */ 
})

// j'ajoute un evenement aux boutons.
btn1.addEventListener("click",()=>{
   response.classList.add("show-response"); /*Add:permet d'ajouter une classe CSS */
   response.style.background="green";
 
});

btn2.addEventListener("click",()=>{
    response.classList.add("show-response");
    response.style.background="red";

});

// ....................................................................

// MOUSE EVENT: creation d'un cercle qui suit la souris

const mousemove=document.querySelector(".mousemove");

window.addEventListener("mousemove",(e)=>{
mousemove.style.left=e.pageX + "px"; /* le cercle suit la souris de maniere horizontale */
mousemove.style.top=e.pageY + "px"; /*le cercle suit la souris de maniere verticale */

})

window.addEventListener("mousedown",() =>{
mousemove.style.transfore= "scale(2) translate(-25px, -25px)"; 
})

window.addEventListener("mouseup",() =>{
mousemove.style.transfore= "scale(1) translate(-50px, -50px)"; 
mousemove.style.border="2px solid teal";
})

// quand la souris survol une zone mais c'est le cover

questionContainer.addEventListener("mouseenter",() =>{
    questionContainer.style.background= "rgba(0,0,0,0.6)"
})

questionContainer.addEventListener("mouseout",() =>{
questionContainer.style.background="pink";    
})

response.addEventListener("mouseover",() =>{
response.style.transform="rotate(2deg)";
})


// .............................................................................
// keypress event

const keypressContainer=document.querySelector(".keypress");
const key=document.getElementById("key");

document.addEventListener("keypress",(e) =>{
    key.textContent=e.key;
    
    if (e.key==="j") {
        keypressContainer.style.background="pink";   
    } else if (e.key==="h") {
        keypressContainer.style.background="teal";   
    } else{
        keypressContainer.style.background="red";   

    }
});

// donner un song

// const ring=()=>{
//     const audio=new Audio();
//     audio.src="chemin"
// }

// document.addEventListener("keypress",(e) =>{
//     key.textContent=e.key;
    
//     if (e.key==="j") {
//         keypressContainer.style.background="pink";   
//     } else if (e.key==="h") {
//         keypressContainer.style.background="teal";   
//     } else{
//         keypressContainer.style.background="red";   

//     }
// });


// ........................................................................
// scroll event

const nav=document.querySelector("nav");

window.addEventListener("scroll",() =>{
    console.log("test!");
    
});
