function corriger() {
  let score = 0;

  const bonnesReponses = {
    q1: "existe dans l'IIT",
    q2: "chat",
    q3: "Dr. Issam Ksentini",
    q4: "Enseignante chez l'IIT",
    q5: "2",
    q6: "23 Août 2012",
    q7: "Dr. Chafik Abid",
    q8: "(+216) 74 46 50 20",
    q9: "non",
    q10: "4éme étage",
  };
  ch = "";
  for (let question in bonnesReponses) {
    const radios = document.getElementsByName(question);

    for (let radio of radios) {
      if (radio.checked && radio.value === bonnesReponses[question]) {
        score++;
      }
    }
    ch = ch + bonnesReponses[question] + "<br> ";
  }

  document.getElementById("resultat").innerHTML =
    "Votre score est : " +
    score +
    " / 10 <br>" +
    "les bon résultats sont :<br> " +
    ch;
}
