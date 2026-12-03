var quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which keyword is used to declare a variable that can change? (var / let / const)", answer: "let" },
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which symbol is used for single line comments in JavaScript?", answer: "//" },
  { question: "What does the typeof operator return for the value 10?", answer: "number" }
];

// Function that runs the whole quiz
function runQuiz() {
  var score = 0; // counts the correct answers

  // loop through every question
  for (var i = 0; i < quizQuestions.length; i++) {

    // ask the question
    var userAnswer = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question);

    // user pressed Cancel
    if (userAnswer === null) {
      alert("Quiz stopped.");
      return;
    }

    // remove extra spaces and make it lowercase
    userAnswer = userAnswer.toLowerCase().trim();
    var correctAnswer = quizQuestions[i].answer.toLowerCase();

    // check the answer
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // show the final score
  alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);

  // message based on score
  if (score === quizQuestions.length) {
    alert("Perfect score! You are a star!");
  } else if (score >= quizQuestions.length / 2) {
    alert("Good job! Keep practicing.");
  } else {
    alert("Don't worry, try again and you will do better.");
  }

  // restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// start the quiz
runQuiz();
