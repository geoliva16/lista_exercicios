//Bloco 1: variáveis, operadores e console
//
//1. Racha da conta
let value = parseFloat(prompt('Digite o valor da conta:'))
let numero_pessoas  = Number(prompt('Digite a número de pagantes:'))
let taxa_serviço = prompt('Inclui taxa de serviço? (s/n):')

if (taxaServico === "s" || taxaServico === "n") {
  let porPessoa = value / numeroPessoas;
  console.log(`O valor que cada pessoa irá pagar é R$${porPessoa.toFixed(2)}`);
} else {
  console.log("Opção inválida. Digite apenas 's' ou 'n'.");
}

//2. Bilhete Único
let balance = parseFloat(prompt("Digite o saldo atual do bilhete:"));
let tariff = 5;

let trips = Math.floor(balance / tariff);
let remainder = balance % tariff;

console.log(`Saldo: R$ ${balance.toFixed(2)} | Viagens: ${trips}`);
if (remainder > 0) {
  console.log(`Restam R$ ${remainder.toFixed(2)} no bilhete.`);
}