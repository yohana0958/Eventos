const form = document.getElementById("form");

form.addEventListener("submit", function(event) {


  const valor1 = Number(document.getElementById("valor1").value);
  const valor2 = Number(document.getElementById("valor2").value);

  const resultado = valor1 + valor2;

  alert("Resultado: " + resultado);
});
