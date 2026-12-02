// Exercice 1 :
//
// Tableau des questions et réponses
let questions = [
  {
    question: "Qui est le personnage principal de SNK ?",
    reponse: "eren"
  },
  {
    question: "Combien font 52 x 11 ?",
    reponse: "572"
  },
  {
    question: "Quel est la taille de la tour Eiffel ?",
    reponse: "330 mètres"
  },
  {
    question: "Quelle est la couleur du maillot de l'ASSE ?",
    reponse: "vert"
  },
  {
    question: "Combien font 18 x 11 ?",
    reponse: "198"
  }
];

let score = 0;

// On pose chaque question :

for (let i = 0; i < questions.length; i++) {
  let reponseJoueur = prompt(questions[i].question);

// On compare en ignorant les majuscules/minuscules :

  if (reponseJoueur.toLowerCase() === questions[i].reponse) {
    alert("Bien Vu bg !");
    score = score + 1;
  } else {
    alert("Bhahaha tu pue la cac', la bonne réponse c'était : " + questions[i].reponse);
  }
}

// Affichage du score final :

alert("Enough ! Ton score est de : " + score + " / " + questions.length);

if (score === questions.length) {
  alert("Félicitations enorme zgeg ! T'as tout trouvé !");
} else if (score >= questions.length / 2) {
  alert("Bien joué gros bg ! Ty'as un score de tigre.");
} else {
  alert("Continue t'es nul, tu vas pas y arriver !");
}


