const form = document.getElementById("grade-form");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const mark1 = Number(document.getElementById("subject1").value);
  const mark2 = Number(document.getElementById("subject2").value);
  const mark3 = Number(document.getElementById("subject3").value);

  if (
    mark1 < 0 || mark1 > 100 ||
    mark2 < 0 || mark2 > 100 ||
    mark3 < 0 || mark3 > 100
  ) {
    result.style.display = "block";
    result.textContent = "Please enter marks between 0 and 100.";
    return;
  }

  const total = mark1 + mark2 + mark3;
  const average = total / 3;
  const status = average >= 50 ? "Pass" : "Fail";

  result.style.display = "block";
  result.innerHTML = `
    <p>Total: ${total} / 300</p>
    <p>Average: ${average.toFixed(2)}%</p>
    <p class="${status === "Pass" ? "pass" : "fail"}">Result: ${status}</p>
  `;
});
