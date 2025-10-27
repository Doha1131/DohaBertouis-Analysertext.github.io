// Sélection des éléments HTML
const text = document.getElementById('text');
const noSpaces = document.getElementById('noSpaces');
const limit = document.getElementById('limit');
const chars = document.getElementById('chars');
const words = document.getElementById('words');
const sentences = document.getElementById('sentences');
const avg = document.getElementById('avg');
const time = document.getElementById('time');
const warning = document.getElementById('warning');
const progress = document.getElementById('progress');

// Fonction d'analyse
function analyser() {
  let contenu = text.value.trim();

  // Nombre de caractères
  let nbChars = noSpaces.checked ? contenu.replace(/\s/g, '').length : contenu.length;

  // Nombre de mots
  let listeMots = contenu.split(/\s+/).filter(w => w.length > 0);
  let nbMots = listeMots.length;

  // Nombre de phrases
  let nbPhrases = contenu.split(/[.!?]+/).filter(p => p.trim().length > 0).length;

  // Longueur moyenne des mots
  let moyenne = nbMots ? Math.round(nbChars / nbMots) : 0;

  // Temps de lecture (200 mots/min)
  let lecture = Math.ceil(nbMots / 200);

  // Limite de mots
  const LIMITE = 50;
  warning.textContent = (limit.checked && nbMots > LIMITE) ? "⚠ Limite de 50 mots dépassée !" : "";

  // Pourcentage de progression
  let pourcent = Math.min((nbMots / LIMITE) * 100, 100);

  // Mise à jour de l'affichage
  chars.textContent = nbChars;
  words.textContent = nbMots;
  sentences.textContent = nbPhrases;
  avg.textContent = moyenne;
  time.textContent = lecture;
  progress.textContent = pourcent.toFixed(1);
}

// Événements
text.addEventListener('input', analyser);
noSpaces.addEventListener('change', analyser);
limit.addEventListener('change', analyser);