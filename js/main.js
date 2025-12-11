import { questions } from "./questions.js";



const modeBtn = document.getElementById("mode-btn");
modeBtn.textContent = "Light mode";

modeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");

  if (document.documentElement.classList.contains("light")) {
    modeBtn.textContent = "Dark mode";
  } else {
    modeBtn.textContent = "Light mode";
  }
});




const quizDiv = document.getElementById("quiz");

questions.forEach((q, i) => {
  const div = document.createElement("div");
  div.classList.add("question");

  div.innerHTML = `<h3>${q.question}</h3>`;

  if (q.type === "truefalse" || q.type === "multiple") {
    q.options.forEach(opt => {
      div.innerHTML += `
        <label>
          <input type="radio" name="q${i}" value="${opt}">
          ${opt}
        </label><br>
      `;
    });
  }

  if (q.type === "checkbox") {
    q.options.forEach(opt => {
      div.innerHTML += `
        <label>
          <input type="checkbox" name="q${i}" value="${opt}">
          ${opt}
        </label><br>
      `;
    });
  }

  quizDiv.appendChild(div);
});





const resultBtn = document.getElementById("result-btn");
const resultDiv = document.getElementById("result");

resultBtn.addEventListener("click", () => {
  let correct = 0;
  resultDiv.innerHTML = "";

  questions.forEach((q, i) => {
    const checkedInputs = document.querySelectorAll(`input[name="q${i}"]:checked`);
    const selected = [];


    checkedInputs.forEach(input => {
      selected.push(input.value);
    });


    let isCorrect = false;
    if (q.type === "checkbox") {
      isCorrect = selected.sort().toString() === q.correct.sort().toString();
    } else {
      isCorrect = selected[0] === q.correct[0];
    }

    if (isCorrect) correct++;

    const div = document.createElement("div");

    let statusColor;
    let statusText;
    if (isCorrect) {
      statusColor = "green";
      statusText = "Rätt!";
    } else {
      statusColor = "red";
      statusText = "Fel!";
    }

    let userAnswer;
    if (selected.length > 0) {
      userAnswer = selected.join(", ");
    } else {
      userAnswer = "Ej besvarad";
    }

    div.innerHTML = `
      <h3>${q.question}</h3>
      <p style="color:${statusColor}"><b>${statusText}</b></p>
      <p>Ditt svar: <b> ${userAnswer} </b></p>
      <p>Korrekt svar: <b>${q.correct.join(", ")} </b></p>
    `;
    resultDiv.appendChild(div);
  });

  const resultPercentage = (correct / questions.length) * 100;

  let resultColor;
  let resultText;

  if (resultPercentage < 50) {
    resultColor = "red";
    resultText = "Underkänt";
  } else if (resultPercentage <= 75) {
    resultColor = "orange";
    resultText = "Bra!";
  } else {
    resultColor = "green";
    resultText = "Riktigt bra jobbat!";
  }

  const summary = document.createElement("h2");
  summary.style.color = resultColor;
  summary.textContent = `Du fick ${correct} av ${questions.length} rätt - ${resultText} - ${resultPercentage.toFixed(1)}%`;
  resultDiv.prepend(summary);

  /* Lat restart
  resultBtn.disabled = true;

  const restartBtn = document.createElement("button");
  restartBtn.textContent = "Börja om";
  restartBtn.addEventListener("click", () => location.reload());
  resultDiv.appendChild(restartBtn);
  */

});