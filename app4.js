function NumeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min)) + min;
}

let numero = NumeroAleatorio(0, 11); 
let vidas = 3;

while (vidas > 0){
    let intento = prompt("Adivina el numero (0 a 10). Vidas: " + vidas);

    if (parseInt(intento) == numero){
        alert("Ganaste");
        break;
    }

    vidas--;
}

if (vidas == 0){
    alert("Perdiste. El numero era " + numero);
}