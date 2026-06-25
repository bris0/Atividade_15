let base = Number(prompt("Digite a base:"));
let expoente = Number(prompt("Digite o expoente:"));

let resultado = 1;
for (let i = 0; i < expoente; i++) {
    
    resultado = resultado * base
}
    console.log(`${base} elevado a ${expoente} é: ${resultado}`);