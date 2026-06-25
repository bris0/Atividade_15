let A = Number(prompt(" Digite o valor do lado A:"));
let B = Number(prompt(" Digite o valor do lado B:"));
let C = Number(prompt(" Digite o valor do lado C:"));

if( (A === B) && (B === C) && (A ===C )){
    console.log( "Equilátero" );
}
else if ((A === B) || (B === C) || (A === C)){
    console.log( "Isósceles");
}
else{
console.log("Escaleno");
}