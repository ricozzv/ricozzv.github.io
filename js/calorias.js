const form = document.getElementById("form-calorias");
const campos = {
  idade: document.getElementById("idade"),
  peso: document.getElementById("peso"),
  altura: document.getElementById("altura"),
  atividade: document.getElementById("atividade"),
};
const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

const OBJETIVOS = { perder: 0.8, manter: 1, ganhar: 1.1 };

function exibir(id, texto) {
  document.getElementById(id).textContent = texto;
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

  const tmb = calcularTmb(dados);
  const get = tmb * Number(campos.atividade.value);

  exibir("tmb", formatar(tmb));
  exibir("get", formatar(get));
  exibir("meta-perder", `${formatar(get * OBJETIVOS.perder)} kcal`);
  exibir("meta-manter", `${formatar(get * OBJETIVOS.manter)} kcal`);
  exibir("meta-ganhar", `${formatar(get * OBJETIVOS.ganhar)} kcal`);

  resultado.hidden = false;
  resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
