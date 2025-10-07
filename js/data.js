      // Fonction pour afficher les résultats des tours
function afficherDonnees(data) {
  const tbody = document.getElementById('rounds-tbody');  // Récupérer le tbody du tableau
  
  // Parcourir les résultats des tours dans le fichier JSON
  data.rounds.forEach((round, index) => {
    const row = document.createElement('tr');
    
    const tourCell = document.createElement('td');
    tourCell.textContent = round.id;  // Affiche le numéro du tour
    row.appendChild(tourCell);
    
    const challengeCell = document.createElement('td');
    challengeCell.textContent = round.results[0].challenge;  // Affiche le challenge du tour
    row.appendChild(challengeCell);
    
    const player1Cell = document.createElement('td');
    player1Cell.textContent = `${round.results[0].score}`;  // Affiche le score du joueur 1
    row.appendChild(player1Cell);
    
    const player2Cell = document.createElement('td');
    player2Cell.textContent = `${round.results[1].score}`;  // Affiche le score du joueur 2
    row.appendChild(player2Cell);
    
    tbody.appendChild(row);
  });
}

// Fonction pour afficher les scores finaux
function afficherScoresFinaux(data) {
  const player1Score = data.final_result[0].score + data.final_result[0].bonus;
  const player2Score = data.final_result[1].score + data.final_result[1].bonus;
  
  document.getElementById('final-score-1').textContent = player1Score;
  document.getElementById('final-score-2').textContent = player2Score;
}

// Charger les données depuis l'API ou fichier JSON
fetch('data/fichier1json.json')  // Remplacez par l'URL ou le chemin de votre fichier JSON
  .then(response => response.json())
  .then(data => {
    afficherDonnees(data);  // Insérer les résultats des tours dans le tableau
    afficherScoresFinaux(data);  // Afficher les scores finaux
    const gameCode = document.getElementById('game-code');
    const gameDate = document.getElementById('game-date');
    const player1 = document.getElementById('player1');
    const player2 = document.getElementById('player2');
    
    // Insérez les valeurs récupérées du JSON dans les éléments HTML
    gameCode.textContent = data.parameters.code;
    gameDate.textContent = data.parameters.date;
    player1.textContent = data.players[0].pseudo;
    player2.textContent = data.players[1].pseudo;
  })
  .catch(error => {
    console.error('Erreur lors de la récupération des données :', error);
  });
