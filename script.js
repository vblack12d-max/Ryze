document.getElementById("calculateBtn").addEventListener("click", function () {
  // 1. Get values from inputs
  const name = document.getElementById("studentName").value.trim();
  const scoreInput = document.getElementById("studentScore").value;
  const resultDisplay = document.getElementById("resultDisplay");

  // 2. Validation: Ensure fields aren't empty and score is within range
  if (name === "" || scoreInput === "") {
    alert("Please fill out both fields!");
    return;
  }

  const score = parseFloat(scoreInput);
  if (score < 0 || score > 100 || isNaN(score)) {
    alert("Please enter a valid score between 0 and 100.");
    return;
  }

  // 3. Determine Pass/Fail Status (Pass >= 50)
  let status = score >= 50 ? "Pass" : "Fail";

  // 4. Challenge Extension: Determine Grade Level (A, B, C, D, F)
  let grade = "";
  if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  // 5. Update UI with the result and dynamically style based on status
  resultDisplay.innerHTML = `
        <strong>Student:</strong> ${name}<br>
        <strong>Score:</strong> ${score} / 100<br>
        <strong>Grade:</strong> ${grade}<br>
        <strong>Status:</strong> ${status}
    `;

  // Show the box and switch styles depending on Pass or Fail
  resultDisplay.classList.remove("hidden");
  if (status === "Pass") {
    resultDisplay.classList.remove("fail");
  } else {
    resultDisplay.classList.add("fail");
  }
});
