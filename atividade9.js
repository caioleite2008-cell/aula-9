let nome = prompt("Qual é o seu nome completo?");
let idade = parseInt(prompt("Qual é a sua idade?"));
let estudante = prompt("Você é estudante? (sim/não)") === "sim";

alert(`
  Nome: ${nome}
  Idade: ${idade}
  Estudante: ${estudante ? "Sim" : "Não"}
`);

console.log("Informações coletadas:");
console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Estudante:", estudante ? "Sim" : "Não");
