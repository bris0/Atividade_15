function calcularMediaPonderada(n1, n2, p1, p2){
     const media = (n1 + n2 + p1 + p2) / 4 
    
    return media;
}

     const n1 = Number(prompt("Digite a nota 1:"));
    
     const n2 = Number(prompt("Digite a nota 2:"));

     const p1 = Number(prompt("Digite o peso 1:"));
    
     const p2 = Number(prompt("Digite o peso 2:"));
     
console.log(calcularMediaPonderada(n1, n2, p1, p2)) 

