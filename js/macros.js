const form = document.getElementById("form-macros");
const campos = {
  idade: document.getElementById("idade"),
  peso: document.getElementById("peso"),
  altura: document.getElementById("altura"),
  atividade: document.getElementById("atividade"),
};
const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

// Ajuste de calorias e proteína (g por kg) para cada objetivo
const OBJETIVOS = {
  perder: { fatorKcal: 0.8, proteinaPorKg: 2.2 },
  manter: { fatorKcal: 1.0, proteinaPorKg: 1.8 },
  ganhar: { fatorKcal: 1.1, proteinaPorKg: 2.0 },
};
const GORDURA_POR_KG = 0.9;
const KCAL_POR_GRAMA = { proteina: 4, carboidrato: 4, gordura: 9 };

function calcularMacros(kcal, peso, objetivo) {
  const proteina = peso * objetivo.proteinaPorKg;
  const gordura = peso * GORDURA_POR_KG;
  const kcalRestante = kcal - proteina * KCAL_POR_GRAMA.proteina - gordura * KCAL_POR_GRAMA.gordura;
  const carboidrato = Math.max(kcalRestante / KCAL_POR_GRAMA.carboidrato, 0);
  return { proteina, carboidrato, gordura };
}

function exibir(id, texto) {
  document.getElementById(id).textContent = texto;
}

function mostrarMacro(prefixo, gramas, kcalPorGrama, kcalTotal, peso) {
  const kcal = gramas * kcalPorGrama;
  const porcentagem = kcalTotal > 0 ? (kcal / kcalTotal) * 100 : 0;
  exibir(`${prefixo}-g`, `${formatar(gramas)} g`);
  exibir(`${prefixo}-info`, `${Math.round(porcentagem)}% · ${(gramas / peso).toFixed(1).replace(".", ",")} g/kg`);
  document.getElementById(`barra-${prefixo}`).style.width = `${porcentagem}%`;
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erro.textContent = "";

  const invalido = Object.values(campos).some((campo) => !campo.checkValidity());
  if (invalido) {
    resultado.hidden = true;
    erro.textContent = "Confira os dados: idade entre 15 e 90 anos, peso entre 30 e 300 kg e altura entre 120 e 250 cm.";
    return;
  }

  const dados = {
    sexo: form.querySelector('input[name="sexo"]:checked').value,
    idade: Number(campos.idade.value),
    peso: Number(campos.peso.value),
    altura: Number(campos.altura.value),
  };
  const objetivo = OBJETIVOS[form.querySelector('input[name="objetivo"]:checked').value];

  const gastoTotal = calcularTmb(dados) * Number(campos.atividade.value);
  const kcalMeta = gastoTotal * objetivo.fatorKcal;
  const macros = calcularMacros(kcalMeta, dados.peso, objetivo);

  // Total real somando os macros (fica igual à meta, exceto em casos extremos)
  const kcalTotal =
    macros.proteina * KCAL_POR_GRAMA.proteina +
    macros.carboidrato * KCAL_POR_GRAMA.carboidrato +
    macros.gordura * KCAL_POR_GRAMA.gordura;

  exibir("total-kcal", formatar(kcalTotal));
  mostrarMacro("prot", macros.proteina, KCAL_POR_GRAMA.proteina, kcalTotal, dados.peso);
  mostrarMacro("carb", macros.carboidrato, KCAL_POR_GRAMA.carboidrato, kcalTotal, dados.peso);
  mostrarMacro("gord", macros.gordura, KCAL_POR_GRAMA.gordura, kcalTotal, dados.peso);

  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
