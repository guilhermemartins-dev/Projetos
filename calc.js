let botao_soma = document.querySelector("#btn-soma");
let botao_sub = document.querySelector("#btn-sub");
let botao_mult = document.querySelector("#btn-mult");
let botao_divi = document.querySelector("#btn-divi");
let botao_limpar = document.querySelector("#btn-limpar");
let result = document.querySelector("#resultado");
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");

let resultado = 0;

botao_soma.addEventListener("click", () => {
  console.log("soma");
  console.log(document.getElementById("num1"));
  let n1 = document.getElementById("num1");
  let n2 = document.getElementById("num2");
  let r = 0;
  console.log("tipo elemento" + n1 + " " + n2);
  console.log("valor do elemento" + n1.value + " " + n2.value);
  r = parseFloat(n1.value) + parseFloat(n2.value);
  result.innerHTML = "<p>" + r + "</p>";
});

botao_sub.addEventListener("click", () => {
  console.log("sub");
  console.log(document.getElementById("num1"));
  let n1 = document.getElementById("num1");
  let n2 = document.getElementById("num2");
  let r = 0;
  console.log("tipo elemento" + n1 + " " + n2);
  console.log("valor do elemento" + n1.value + " " + n2.value);
  r = parseFloat(n1.value) - parseFloat(n2.value);
  result.innerHTML = "<p>" + r + "</p>";
});

botao_mult.addEventListener("click", () => {
  console.log("mult");
  console.log(document.getElementById("num1"));
  let n1 = document.getElementById("num1");
  let n2 = document.getElementById("num2");
  let r = 0;
  console.log("tipo elemento" + n1 + " " + n2);
  console.log("valor do elemento" + n1.value + " " + n2.value);
  r = parseFloat(n1.value) * parseFloat(n2.value);
  result.innerHTML = "<p>" + r + "</p>";
});

botao_divi.addEventListener("click", () => {
  console.log("divi");
  console.log(document.getElementById("num1"));
  let n1 = document.getElementById("num1");
  let n2 = document.getElementById("num2");
  let r = 0;
  console.log("tipo elemento" + n1 + " " + n2);
  console.log("valor do elemento" + n1.value + " " + n2.value);
  r = parseFloat(n1.value) / parseFloat(n2.value);
  result.innerHTML = "<p>" + r + "</p>";
});
botao_limpar.addEventListener("click", () => {
  result.innerHTML = "<p>" + 0 + "</p>";
});

console.log();
