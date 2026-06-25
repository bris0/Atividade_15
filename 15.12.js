function IMC(peso,altura) {
    let imc = peso / (altura * altura)
    
   if(imc < 18.5){
        console.log("Abaixo do peso")
    }
    else if(imc > 18.5 && imc < 24.9){
        console.log('Peso normal')
    }
    else if(imc > 24.9 && imc < 29.9){
        console.log('Sobrepeso')
    }
    else if(imc > 30 ){
        console.log('Obesidade')
    }
    else{
        console.log("Valor Incorreto")
    }
    return imc
}

let peso = Number(prompt("Digite seu peso atual:"));
let altura = Number(prompt("Digite sua altura atual:"));
let imc = IMC(peso,altura)


