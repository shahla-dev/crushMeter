function calculateLove() {
  const yourName = document.getElementById("yourName").value.trim();
  const crushName = document.getElementById("crushName").value.trim();
  const resultDiv = document.getElementById("result");

  if (!yourName || !crushName) {
    typeText(resultDiv, "😅 Please enter both names!");
    return;
  }

  const lovePercent = Math.floor(Math.random() * 51) + 50;

  let message = "";

  if (lovePercent > 90) {
    message = "💘 Perfect Match! Made for each other!";
  } else if (lovePercent > 75) {
    message = "💞 Strong Connection! Keep going!";
  } else if (lovePercent > 60) {
    message = "😉 Hmm... there’s a spark!";
  } else {
    message = "✨ Could work... with some magic 😅";
  }

  const fullResult = `
${yourName} ❤️ ${crushName}
Love Compatibility: ${lovePercent}%
${message}
  `;

  resultDiv.innerHTML = ""; // clear previous result
  typeText(resultDiv, fullResult); // typing animation
  createHearts(); // heart rain
}


// ⌨️ Typing animation function
function typeText(element, text, speed = 40) {
  element.innerHTML = "";
  let i = 0;

  function typeChar() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
      i++;
      setTimeout(typeChar, speed);
    }
  }

  typeChar();
}
