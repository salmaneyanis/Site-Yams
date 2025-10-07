// Déclaration des variables
let currentRoundIndex = 0;  // Indice du tour actuel
let roundsData = [];        // Tableau pour stocker les données des tours
let player1Score = 0;       // Score total du joueur 1
let player2Score = 0;       // Score total du joueur 2

// Fonction pour charger les données JSON à partir d'un fichier
document.getElementById('file-form').addEventListener('submit', function(event) {
    event.preventDefault();  // Empêche l'envoi du formulaire

    const fileInput = document.getElementById('file-input');
    const file = fileInput.files[0];  // Récupère le fichier sélectionné

    if (file && file.name.endsWith('.json')) {
        const reader = new FileReader();

        reader.onload = function(e) {
            const jsonData = JSON.parse(e.target.result);  // Parse les données JSON
            roundsData = jsonData.rounds;  // Récupère les tours du fichier

            // Affiche le premier tour
            displayRound(currentRoundIndex);
        };

        reader.onerror = function(e) {
            console.error("Erreur lors de la lecture du fichier:", e);
        };

        reader.readAsText(file);  // Lit le fichier comme texte
    } else {
        alert("Veuillez sélectionner un fichier JSON.");
    }
});

// Fonction pour afficher les informations du tour actuel
function displayRound(index) {
    const round = roundsData[index];

    // Mise à jour de l'en-tête
    document.getElementById('header-text').textContent = "Tour " + round.id;

    // Mise à jour du titre et de la description du tour
    document.getElementById('tour-title').textContent = "Tour " + round.id;

    // Affichage des dés, du challenge et des points gagnés
    const player1Result = round.results[0];
    const player2Result = round.results[1];

    document.getElementById('dés-info').textContent = `Dés obtenus (Joueur 1): ${player1Result.dice.join(', ')}`;
    document.getElementById('challenge-info').textContent = `Challenge: ${round.results[0].challenge}`;
    document.getElementById('score-info').textContent = `Score du tour (Joueur 1): ${player1Result.score}`;

    document.getElementById('dés-info').textContent += ` - Dés obtenus (Joueur 2): ${player2Result.dice.join(', ')}`;
    document.getElementById('score-info').textContent += ` | Score du tour (Joueur 2): ${player2Result.score}`;

    // Calcul et affichage des scores totaux
    player1Score = roundsData.reduce((acc, round) => acc + round.results[0].score, 0);
    player2Score = roundsData.reduce((acc, round) => acc + round.results[1].score, 0);

    document.getElementById('final-score').textContent = `Score Final - Joueur 1: ${player1Score} | Joueur 2: ${player2Score}`;

    // Mettre à jour les informations du tour suivant/précédent
    updateNavigationButtons();
}

// Fonction pour mettre à jour les boutons de navigation
function updateNavigationButtons() {
    document.getElementById('prev').disabled = currentRoundIndex === 0;
    document.getElementById('next').disabled = currentRoundIndex === roundsData.length - 1;
}

// Gestion des événements de navigation
document.getElementById('prev').addEventListener('click', function() {
    if (currentRoundIndex > 0) {
        currentRoundIndex--;
        displayRound(currentRoundIndex);
    }
});

document.getElementById('next').addEventListener('click', function() {
    if (currentRoundIndex < roundsData.length - 1) {
        currentRoundIndex++;
        displayRound(currentRoundIndex);
    }
});
 