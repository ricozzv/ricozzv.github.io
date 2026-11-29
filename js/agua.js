const form = document.getElementById("form-agua");
const campoPeso = document.getElementById("peso");
const campoTreino = document.getElementById("treino");
const campoClima = document.getElementById("clima");
const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

const ML_POR_KG = 35;          // necessidade básica diária
const ML_POR_HORA_TREINO = 600; // reposição durante o exercício
const ML_POR_COPO = 250;
const META_MINIMA = 1.5;        // litros

function calcularAgua(peso, minutosTreino, fatorClima) {
  const base = peso * ML_POR_KG;
  const treino = (minutosTreino / 60) * ML_POR_HORA_TREINO;
  const total = (base + treino) * fatorClima;
  return { base, treino, total };
}

function emLitros(ml) {
  return (ml / 1000).toFixed(1).replace(".", ",");
}

function preencher(id, texto) {
  document.getElementById(id).textContent = texto;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erro.textContent = "";

  if (!campoPeso.checkValidity() || !campoTreino.checkValidity()) {
    resultado.hidden = true;
    erro.textContent = "Informe um peso entre 30 e 300 kg e um tempo de treino entre 0 e 300 minutos.";
    return;
  }

  const peso = Number(campoPeso.value);
  const minutosTreino = Number(campoTreino.value);
  const fatorClima = Number(campoClima.value);

  const { base, treino, total } = calcularAgua(peso, minutosTreino, fatorClima);
  const litros = Math.max(total / 1000, META_MINIMA);

  preencher("litros", litros.toFixed(1).replace(".", ","));
  preencher("copos", Math.round((litros * 1000) / ML_POR_COPO));

  preencher("parte-base", `${emLitros(base)} L`);
  preencher("parte-treino", `+ ${emLitros(treino * fatorClima)} L`);
  preencher("parte-clima", `+ ${emLitros(total - base - treino)} L`);

  // A barra representa a meta: 4 litros é o máximo visual
  const nivel = Math.min((litros / 4) * 100, 100);
  document.getElementById("agua-nivel").style.height = `${nivel}%`;

  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
