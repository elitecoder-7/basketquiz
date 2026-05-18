const quizTitle = document.querySelector("#numbers");
const btnContainer = document.querySelector("#answer-buttons");
const knop1 = document.querySelector("#choice1");
const knop2 = document.querySelector("#choice2");
const knop3 = document.querySelector("#choice3");
const knop4 = document.querySelector("#choice4");
const backBtn = document.querySelector("#back-button");
const nextBtn = document.querySelector("#next-button");
const resultElement = document.querySelector("#result");
const questionElement = document.querySelector("#question-text");
const imageElement = document.querySelector("#question-img");
const scoreElement = document.querySelector("#score");

let currentQuestionIndex = 0;
let score = 0;
let answerCLicked = false;
let resultProcent =  "";

// const vraagnummer = [
//   "Vraag 1",
//   "Vraag 2",
//   "Vraag 3",
//   "Vraag 4",
//   "Vraag 5",
//   "Vraag 6",
//   "Vraag 7",
//   "Vraag 8",
//   "Vraag 9",
//   "Vraag 10",
// ];

const questions = [
  "Vraag 1: hoeveel punten levert een 'free throw'(vrije worp) op bij basketbal?",
  "Vraag 2: Welke speler staat bekend als 'The King' in de NBA?",
  "Vraag 3: Wat is de maximale duur van een NBA-wedstrijd?",
  "Vraag 4: Welke NBA-speler staat bekend om zijn 'Sky Hook' schot?",
  "Vraag 5: Welke ploeg heeft de meeste NBA-kampioenschappen gewonnen?",
  "Vraag 6: Wie werd de MVP van de NBA Finals in 2020?",
  "Vraag 7: Welke speler heeft de bijnaam 'The Black Mamba'?",
  "Vraag 8: Wat is de standaard hoogte van een basketbalring?",
  "Vraag 9: Welke speler heeft de meeste punten gescoord in een enkele NBA-wedstrijd?",
  "Vraag 10: Welke ploeg werd het eerst opgericht in de NBA?",
];

const images = [
  "img/image-1.jpg",
  "img/image-2.jpg",
  "img/image-3.avif",
  "img/image-4.jpg",
  "img/image-5.webp",
  "img/image-6.avif",
  "img/image-7.avif",
  "img/image-8.webp",
  "img/image-9.webp",
  "img/image-10.webp",
];

const answerA = [
  "twee punten",
  "Kobe Bryant",
  "48 minuten",
  "Kareem Abdul-Jabbar",
  "Boston Celtics",
  "Kawhi Leonard",
  "Kobe Bryant",
  "3 meter",
  "mono kicka",
  "Boston Celtics",
];
const answerB = [
  "één punt",
  "Michael Jordan",
  "60 minuten",
  "Larry Bird",
  "Los Angeles Lakers",
  "Giannis Antetokounmpo",
  "Dwyane Wade",
  "3,05 meter",
  "Michael Jordan",
  "New York Knicks",
];
const answerC = [
  "drie punten",
  "LeBron James",
  "40 minuten",
  "Magic Johnson",
  "Chicago Bulls",
  "Anthony Davis",
  "Allen Iverson",
  "2,9 meter",
  "LeBron James",
  "Chicago Bulls",
];
const answerD = [
  "vier punten",
  "Shaquille O'Neal",
  "30 minuten",
  "Tim Duncan",
  "Golden State Warriors",
  "LeBron James",
  "Tracy McGrady",
  "3,1 meter",
  "Wilt Chamberlain",
  "Los Angeles Lakers",
];

const correctAnswers = [
  "één punt",
  "LeBron James",
  "48 minuten",
  "Kareem Abdul-Jabbar",
  "Boston Celtics",
  "LeBron James",
  "Kobe Bryant",
  "3,05 meter",
  "Wilt Chamberlain",
  "New York Knicks",
];

loadQuestion();

function resetButtons() {
  knop1.classList.remove("green");
  knop1.classList.remove("red");

  knop2.classList.remove("green");
  knop2.classList.remove("red");

  knop3.classList.remove("green");
  knop3.classList.remove("red");

  knop4.classList.remove("green");
  knop4.classList.remove("red");

  knop1.disabled = false;
  knop2.disabled = false;
  knop3.disabled = false;
  knop4.disabled = false;
}

function loadQuestion() {
  resetButtons();
  questionElement.textContent = questions[currentQuestionIndex];
  // vragen.textContent = vraagnummer[currentQuestionIndex];
  quizTitle.textContent = 'Basketball-Quiz';
  imageElement.src = images[currentQuestionIndex];
  knop1.textContent = answerA[currentQuestionIndex];
  knop2.textContent = answerB[currentQuestionIndex];
  knop3.textContent = answerC[currentQuestionIndex];
  knop4.textContent = answerD[currentQuestionIndex];
  scoreElement.textContent = `Score: ${score}`;
  resultElement.textContent = "";
  console.log("gelukt");
}
function disableButtons() {
  knop1.disabled = true;
  knop2.disabled = true;
  knop3.disabled = true;
  knop4.disabled = true;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}
function checkAnswer(gekozeknop){
  disableButtons();
if(gekozeknop.textContent === correctAnswers[currentQuestionIndex]){
  score++;
  resultElement.innerHTML = '<p>juist!</p>';
  resultElement.style.color = "green";
  console.log(resultElement.textContent + " string");
  gekozeknop.classList.add("green");

  console.log('test');
  
}else{
  gekozeknop.classList.add("red");
  resultElement.textContent = "fout!";
  resultElement.style.color = "red";
}}

nextBtn.addEventListener("click", nextQuestion);
knop1.addEventListener('click',function() {checkAnswer(knop1);});
knop2.addEventListener('click',function() {checkAnswer(knop2);});
knop3.addEventListener('click',function() {checkAnswer(knop3);});
knop4.addEventListener('click',function() {checkAnswer(knop4);});

function endQuiz(){
  // questionElement.style.display = 'none';
  questionElement.textContent = "";
  questionElement.style.color = "blue";
  nextBtn.style.display = "none";
  btnContainer.style.display = "none";
  knop1.style.display = 'none';
  knop2.style.display = 'none';
  knop3.style.display = 'none';
  knop4.style.display = 'none';
  imageElement.style.display = 'none';
  quizTitle.textContent = 'Einde quiz !';

  const totalQuestions = questions.length;
  scoreElement.textContent = `EINDRESULTAAT: ${score}/${totalQuestions}`;

 if (score >= 7){
  resultElement.textContent = `Uitstekend je behaalde ${score} van de ${totalQuestions} vragen.`
  resultElement.style.color = "green";
 }else if (score >= 5){
resultElement.textContent = `Goed gedaan Je behaalde ${score} van de ${totalQuestions} vragen .`
 resultElement.style.color = "orange";
 }else{
  resultElement.textContent = `Helaas Je behaalde ${score} van de ${totalQuestions} vragen .`
   resultElement.style.color = "red";
 }
}

console.log("compleet");
function restartQuiz(){
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.style.display = "block";
  btnContainer.style.display = "block";
  knop1.style.display = 'block';
  knop2.style.display = 'block';
  knop3.style.display = 'block';
  knop4.style.display = 'block';
  imageElement.style.display = 'block';
  loadQuestion();
}