const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultEl = document.getElementById("result");

function addNumbers(a, b) {
  return a + b;
}

function subtractNumbers(a, b) {
  return a - b;
}

function multiplyNumbers(a, b) {
  return a * b;
}

function divideNumbers(a, b) {
  if (b === 0) {
    return null;
  }
  return a / b;
}

function getValues() {
  const a = parseFloat(num1Input.value);
  const b = parseFloat(num2Input.value);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return null;
  }
  return { a, b };
}

function renderResult(text) {
  resultEl.textContent = text;
}

document.getElementById("btn-add").addEventListener("click", () => {
  const vals = getValues();
  if (!vals) return renderResult("Result: Please enter both numbers.");
  renderResult(`Result: ${addNumbers(vals.a, vals.b)}`);
});

document.getElementById("btn-sub").addEventListener("click", () => {
  const vals = getValues();
  if (!vals) return renderResult("Result: Please enter both numbers.");
  renderResult(`Result: ${subtractNumbers(vals.a, vals.b)}`);
});

document.getElementById("btn-mul").addEventListener("click", () => {
  const vals = getValues();
  if (!vals) return renderResult("Result: Please enter both numbers.");
  renderResult(`Result: ${multiplyNumbers(vals.a, vals.b)}`);
});

document.getElementById("btn-div").addEventListener("click", () => {
  const vals = getValues();
  if (!vals) return renderResult("Result: Please enter both numbers.");
  const quotient = divideNumbers(vals.a, vals.b);
  if (quotient === null) {
    renderResult("Result: Error — cannot divide by zero.");
  } else {
    renderResult(`Result: ${quotient}`);
  }
});