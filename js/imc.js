const form = document.getElementById("form-imc");
const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");
const resultado = document.getElementById("resultado");
const valorImc = document.getElementById("imc-valor");
const faixaImc = document.getElementById("imc-faixa");
const erro = document.getElementById("erro");

const FAIXAS = [
  { limite: 18.5, nome: "Abaixo do peso", cor: "#93c5fd" },
  { limite: 25, nome: "Peso normal", cor: "#c4b5fd" },
  { limite: 30, nome: "Sobrepeso", cor: "#d4b98c" },
  { limite: Infinity, nome: "Obesidade", cor: "#fca5a5" },
];

function calcularImc(peso, alturaCm) {
  const alturaM = alturaCm / 100;
  return peso / (alturaM * alturaM);
}

function obterFaixa(imc) {
  return FAIXAS.find((faixa) => imc < faixa.limite);
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erro.textContent = "";

  if (!campoPeso.checkValidity() || !campoAltura.checkValidity()) {
    resultado.hidden = true;
    erro.textContent = "Informe um peso entre 20 e 300 kg e uma altura entre 100 e 250 cm.";
    return;
  }

  const imc = calcularImc(Number(campoPeso.value), Number(campoAltura.value));
  const faixa = obterFaixa(imc);

  valorImc.textContent = imc.toFixed(1).replace(".", ",");
  faixaImc.textContent = faixa.nome;
  faixaImc.style.setProperty("--cor-badge", faixa.cor);
  resultado.hidden = false;
});
