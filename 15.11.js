let inicio = Number(prompt("Digite o número de inicio:"));
let fim = Number(prompt("Digite o número de fim:"));

let soma = 0;

for(let i = inicio; i <= fim; i ++){
  if( (i % 3 === 0) || (i % 5 === 0)) {
            soma += i;
}}
console.log(`A soma dos múltiplos de 3 ou 5 no intervalo é: ${soma}`);


