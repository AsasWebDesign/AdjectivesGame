const adjectives = ["Cold", "Hot", "Tall", "Short", "Fat", "Thin", "Big", "Small", "Happy", "Sad", "Hungry", "Thirsty", "Heavy", "Light", "Good", "Bad", "Dangerous", "Safe", "Fast", "Slow", "Beautiful", "Ugly", "Dirty", "Clean", "Long", "Short", "Easy", "Hard/Difficult", "Old", "New", "Noisy", "Quiet", "Sunny", "Cloudy", "Strong", "Weak", "Wet", "Dry", "Windy", "Snowy", "Right", "Wrong", "Boring", "Interesting", "Messy", "Tidy", "Large", "Little", "Expensive", "Cheap", "Late", "Open", "Huge", "Tiny", "Quick", "Empty", "Bright", "Crowded", "Healthy", "Unhealthy", "Busy", "Cosy", "Colorful", "Disgusting", "Rainy", "On fire", "Soft", "Smelly", "Dead", "Far away", "Cracked", "Flat", "Exhausted", "Nervous", "Proud", "Surprised", "Unfriendly", "Depressed", "Annoyed", "Confused", "Grumpy", "Cheerful", "Elderly", "Funny", "Angry", "Disappointed", "Romantic", "Athletic", "Pleased", "Jealous", "Scared", "Shy", "Heart-broken", "Bored", "Upset", "Frightened", "Sick", "Excited", "Unhappy", "Tired", "Rich", "Poor", "Delighted", "Hurt", "Warm", "Cool", "Nervous", "Fit"];

const adjectiveTranslations = {
  Angry: "Zangado", Annoyed: "Irritado", Athletic: "Atlético", Bad: "Ruim", Beautiful: "Bonito",
  Big: "Grande", Bored: "Entediado", Boring: "Entediante", Bright: "Brilhante", Busy: "Ocupado",
  Cheap: "Barato", Cheerful: "Alegre", Clean: "Limpo", Cloudy: "Nublado", Cold: "Frio",
  Colorful: "Colorido", Confused: "Confuso", Cool: "Fresco", Cosy: "Aconchegante", Cracked: "Rachado",
  Crowded: "Lotado", Dangerous: "Perigoso", Dead: "Morto", Delighted: "Encantado", Depressed: "Deprimido",
  Dirty: "Sujo", Disappointed: "Decepcionado", Disgusting: "Nojento", Dry: "Seco", Easy: "Fácil",
  Elderly: "Idoso", Empty: "Vazio", Excited: "Empolgado", Expensive: "Caro", Exhausted: "Exausto",
  "Far away": "Distante", Fast: "Rápido", Fat: "Gordo", Fit: "Em forma", Flat: "Plano",
  Frightened: "Amedrontado", Funny: "Engraçado", Good: "Bom", Grumpy: "Mal-humorado", Happy: "Feliz",
  "Hard/Difficult": "Difícil", Healthy: "Saudável", "Heart-broken": "Com o coração partido", Heavy: "Pesado",
  Hot: "Quente", Huge: "Enorme", Hurt: "Machucado", Hungry: "Com fome", Interesting: "Interessante",
  Jealous: "Ciumento", Late: "Atrasado", Large: "Grande", Light: "Leve", Little: "Pequeno", Long: "Longo",
  Messy: "Bagunçado", Nervous: "Nervoso", New: "Novo", Noisy: "Barulhento", Old: "Velho", "On fire": "Em chamas",
  Open: "Aberto", Pleased: "Satisfeito", Poor: "Pobre", Proud: "Orgulhoso", Quick: "Veloz",
  Quiet: "Silencioso", Rainy: "Chuvoso", Rich: "Rico", Right: "Certo", Romantic: "Romântico",
  Safe: "Seguro", Sad: "Triste", Scared: "Assustado", Shy: "Tímido", Sick: "Doente",
  Short: "Baixo / curto", Slow: "Lento", Small: "Pequeno", Smelly: "Fedorento", Snowy: "Nevado",
  Soft: "Macio", Strong: "Forte", Sunny: "Ensolarado", Surprised: "Surpreso", Tall: "Alto",
  Thirsty: "Com sede", Thin: "Magro", Tidy: "Organizado", Tired: "Cansado", Tiny: "Minúsculo",
  Ugly: "Feio", Unfriendly: "Hostil", Unhappy: "Infeliz", Unhealthy: "Não saudável", Upset: "Chateado",
  Warm: "Morno", Weak: "Fraco", Wet: "Molhado", Windy: "Ventoso", Wrong: "Errado"
};

const challenges = [
  { title: "The Sao Paulo Traffic", context: "It is 6 p.m. and thousands of cars are moving slowly through the city.", options: ["Heavy", "Light"], answer: "Heavy", sentence: "The Sao Paulo traffic is heavy." },
  { title: "My Bedroom After a Busy Week", context: "There are clothes on the floor, books on the bed, and cups on the desk.", options: ["Messy", "Tidy"], answer: "Messy", sentence: "My bedroom is messy." },
  { title: "The Shopping Mall on Black Friday", context: "There are people everywhere and almost no space to walk.", options: ["Crowded", "Empty"], answer: "Crowded", sentence: "The shopping mall is crowded." },
  { title: "After Three Tests in One Day", context: "Lucas studied all night and had three difficult tests at school today.", options: ["Exhausted", "Cheerful"], answer: "Exhausted", sentence: "Lucas is exhausted." },
  { title: "The Forgotten Sandwich", context: "It has been inside a backpack for five days and now it smells terrible.", options: ["Smelly", "Bright"], answer: "Smelly", sentence: "The sandwich is smelly." },
  { title: "A Phone After a Bad Fall", context: "The screen hit the floor and now there are lines all across the glass.", options: ["Cracked", "Soft"], answer: "Cracked", sentence: "The phone screen is cracked." },
  { title: "The Small Cabin in Winter", context: "There is a fireplace, warm blankets, soft chairs, and a peaceful atmosphere.", options: ["Cosy", "Dangerous"], answer: "Cosy", sentence: "The cabin is cosy." },
  { title: "My New Gaming PC", context: "I worked hard and saved money to buy this computer. I am very happy with it.", options: ["Proud", "Jealous"], answer: "Proud", sentence: "I am proud of my new gaming PC." },
  { title: "The Surprise Birthday Party", context: "Maria opens the door and sees all her friends waiting for her. She had no idea.", options: ["Surprised", "Bored"], answer: "Surprised", sentence: "Maria is surprised." },
  { title: "The Restaurant Kitchen", context: "There is old food on the floor, dirty plates everywhere, and insects near the trash.", options: ["Disgusting", "Romantic"], answer: "Disgusting", sentence: "The restaurant kitchen is disgusting." },
  { title: "The Winning Team", context: "They trained for months, won the championship, and lifted the trophy together.", options: ["Proud", "Confused"], answer: "Proud", sentence: "The players are proud." },
  { title: "The Group Project", context: "Nobody understands the instructions, and everyone is asking what they are supposed to do.", options: ["Confused", "Pleased"], answer: "Confused", sentence: "The students are confused." },
  { title: "The Old Man Next Door", context: "He is 87 years old and still walks to the park every morning.", options: ["Elderly", "Tiny"], answer: "Elderly", sentence: "The man is elderly." },
  { title: "My Dad Before His Morning Coffee", context: "He does not want to talk, everything annoys him, and he complains about everything.", options: ["Grumpy", "Delighted"], answer: "Grumpy", sentence: "My dad is grumpy." },
  { title: "Opening the Exam Results", context: "Ana expected a high grade, but the result was much lower than she hoped.", options: ["Disappointed", "Excited"], answer: "Disappointed", sentence: "Ana is disappointed." }
];

const $ = id => document.getElementById(id);
const vocabScreen = $('vocabScreen'), gameScreen = $('gameScreen'), resultScreen = $('resultScreen');
const vocabGrid = $('vocabGrid'), startBtn = $('startBtn'), nextBtn = $('nextBtn');
const backToVocabBtn = $('backToVocabBtn'), restartBtn = $('restartBtn'), showVocabBtn = $('showVocabBtn');
const progressBar = $('progressBar'), statusText = $('statusText'), questionCount = $('questionCount'), scoreText = $('scoreText');
const challengeTitle = $('challengeTitle'), challengeContext = $('challengeContext'), choiceGrid = $('choiceGrid');
const feedback = $('feedback'), feedbackLabel = $('feedbackLabel'), sentence = $('sentence'), finalScore = $('finalScore'), finalMessage = $('finalMessage');

let current = 0;
let score = 0;
let answered = false;

adjectives
  .filter((word, index, words) => words.indexOf(word) === index)
  .sort((first, second) => first.localeCompare(second))
  .forEach(word => {
  const translation = adjectiveTranslations[word] || 'Tradução não cadastrada';
  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'word';
  item.setAttribute('aria-expanded', 'false');
  item.innerHTML = `<span class="word-text">${word}</span><span class="word-translation">${translation}</span>`;
  item.addEventListener('click', () => {
    const isOpen = item.classList.toggle('is-open');
    item.setAttribute('aria-expanded', String(isOpen));
  });
  vocabGrid.appendChild(item);
  });

function showOnly(screen) {
  [vocabScreen, gameScreen, resultScreen].forEach(item => item.classList.add('hidden'));
  screen.classList.remove('hidden');
}

function updateProgress() {
  if (gameScreen.classList.contains('hidden')) return;
  progressBar.style.width = `${(current / challenges.length) * 100}%`;
  statusText.textContent = `Challenge ${Math.min(current + 1, challenges.length)} of ${challenges.length}`;
}

function shuffle(options) {
  const shuffled = [...options];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function renderChallenge() {
  answered = false;
  const challenge = challenges[current];
  showOnly(gameScreen);
  questionCount.textContent = `Question ${current + 1} / ${challenges.length}`;
  scoreText.textContent = `Score: ${score}`;
  challengeTitle.textContent = challenge.title;
  challengeContext.textContent = challenge.context;
  choiceGrid.innerHTML = '';
  feedback.classList.add('hidden');
  nextBtn.classList.add('hidden');
  updateProgress();

  shuffle(challenge.options).forEach(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.textContent = option;
    button.addEventListener('click', () => chooseAnswer(button, option));
    choiceGrid.appendChild(button);
  });
}

function chooseAnswer(button, option) {
  if (answered) return;
  answered = true;
  const challenge = challenges[current];
  const isCorrect = option === challenge.answer;
  if (isCorrect) score += 1;
  [...choiceGrid.children].forEach(item => {
    item.disabled = true;
    if (item.textContent === challenge.answer) item.classList.add('correct');
  });
  if (!isCorrect) button.classList.add('wrong');
  feedback.classList.remove('hidden');
  feedbackLabel.textContent = isCorrect ? 'Correct' : `Answer: ${challenge.answer}`;
  feedbackLabel.className = `label ${isCorrect ? 'good-text' : 'bad-text'}`;
  sentence.textContent = challenge.sentence;
  scoreText.textContent = `Score: ${score}`;
  nextBtn.textContent = current === challenges.length - 1 ? 'See results' : 'Next';
  nextBtn.classList.remove('hidden');
}

function finishGame() {
  showOnly(resultScreen);
  progressBar.style.width = '100%';
  statusText.textContent = 'Complete';
  finalScore.textContent = `${score} / ${challenges.length}`;
  const ratio = score / challenges.length;
  finalMessage.textContent = ratio === 1 ? 'Perfect score.' : ratio >= 0.8 ? 'Very strong vocabulary.' : ratio >= 0.6 ? 'Good work. Review the words you missed.' : 'Review the vocabulary list and try again.';
}

function resetToVocabulary() {
  showOnly(vocabScreen);
  progressBar.style.width = '0%';
  statusText.textContent = 'Vocabulary';
}

startBtn.addEventListener('click', () => { current = 0; score = 0; renderChallenge(); });
restartBtn.addEventListener('click', () => { current = 0; score = 0; renderChallenge(); });
nextBtn.addEventListener('click', () => {
  if (!answered) return;
  if (current >= challenges.length - 1) finishGame();
  else { current += 1; renderChallenge(); }
});
backToVocabBtn.addEventListener('click', resetToVocabulary);
showVocabBtn.addEventListener('click', resetToVocabulary);
