let saldo = Number(prompt("Qual seu saldo atual:"));
let saque = Number(prompt("Qual seu saldo qua deseja sacar:"));

const total = saldo - saque;
if (saque <= saldo ){
    console.log(`Saque realizado com sucesso! Novo saldo: ${total}`);
    alert(`Saque realizado com sucesso! Novo saldo: ${total}`);
    }
else
console.log(`Saldo insuficiente`);
alert((`Saldo insuficiente`))
;

