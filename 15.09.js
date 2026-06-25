let senha = prompt("Digite a senha:");
const senhareal = "segredo123"
let tentativas = 3

while((tentativas>1) && (senha!== senhareal)){
    tentativas--
    if(senha !== senhareal){
    alert(`Tentativas restantes: ${tentativas}.`);
    senha = prompt("Digite a senha:"); 
}}

if(senha === senhareal){
     console.log("Acesso Permitido");
}
else{
     console.log("Acesso Negado");}
