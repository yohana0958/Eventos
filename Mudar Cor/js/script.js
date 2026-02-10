const botao = document.getElementById("btn");

botao.addEventListener("click", () => {
  const cores = ["#ff6b6b", "#4ecdc4", "#ffe66d", "#6a4c93", "#1a1a1a"];
  const corAleatoria = cores[Math.floor(Math.random() * cores.length)];

  document.body.style.backgroundColor = corAleatoria;
});
