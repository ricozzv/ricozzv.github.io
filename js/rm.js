const form = document.getElementById("form-rm");
const campoPeso = document.getElementById("peso");
const campoRepeticoes = document.getElementById("repeticoes");
const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

// Percentual do 1RM para cada número de repetições (tabela de referência)
const TABELA_PERCENTUAL = [
  { repeticoes: 1, percentual: 100 },
  { repeticoes: 2, percentual: 95 },
  { repeticoes: 3, percentual: 93 },
  { repeticoes: 4, percentual: 90 },
  { repeticoes: 5, percentual: 87 },
  { repeticoes: 6, percentual: 85 },
  { repeticoes: 7, percentual: 83 },
  { repeticoes: 8, percentual: 80 },
  { repeticoes: 9, percentual: 77 },
  { repeticoes: 10, percentual: 75 },
  { repeticoes: 11, percentual: 73 },
  { repeticoes: 12, percentual: 70 },
];

// Fórmula de Epley
function calcular1Rm(peso, repeticoes) {
  return peso * (1 + repeticoes / 30);
}

function formatarPeso(valor) {
  return valor.toFixed(1).replace(".", ",");
}

function montarTabela(umRm, repeticoesFeitas) {
  const corpo = document.getElementById("tabela-repeticoes");
  corpo.innerHTML = "";

  TABELA_PERCENTUAL.forEach((linha) => {
    const peso = (linha.percentual / 100) * umRm;
    const tr = document.createElement("tr");
    if (linha.repeticoes === repeticoesFeitas) tr.classList.add("table__destaque");

    tr.innerHTML = `
      <td>${linha.repeticoes}</td>
      <td>${linha.percentual}%</td>
      <td>${formatarPeso(peso)} kg</td>
    `;
    corpo.appendChild(tr);
  });
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erro.textContent = "";

  if (!campoPeso.checkValidity() || !campoRepeticoes.checkValidity()) {
    resultado.hidden = true;
    erro.textContent = "Informe um peso entre 1 e 500 kg e um número de repetições entre 1 e 15.";
    return;
  }

  const peso = Number(campoPeso.value);
  const repeticoes = Number(campoRepeticoes.value);
  const umRm = calcular1Rm(peso, repeticoes);

  document.getElementById("rm-valor").textContent = formatarPeso(umRm);

  const nota = document.getElementById("rm-nota");
  if (repeticoes > 10) {
    nota.textContent = "Repetições acima de 10 deixam a estimativa menos precisa.";
  } else {
    nota.innerHTML = `Você fez <strong>${formatarPeso(peso)} kg</strong> para <strong>${repeticoes} ${repeticoes === 1 ? "repetição" : "repetições"}</strong>.`;
  }

  montarTabela(umRm, repeticoes);
  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
