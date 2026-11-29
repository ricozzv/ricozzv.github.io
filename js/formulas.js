// Fórmulas compartilhadas entre as calculadoras

// Taxa Metabólica Basal: fórmula de Mifflin-St Jeor
function calcularTmb({ sexo, peso, altura, idade }) {
  const base = 10 * peso + 6.25 * altura - 5 * idade;
  return sexo === "m" ? base + 5 : base - 161;
}

// Formata número no padrão brasileiro (ex: 2.672)
function formatar(valor) {
  return Math.round(valor).toLocaleString("pt-BR");
}
