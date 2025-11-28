//variables
let carta1 = null;
let carta2 = null;
let resultado1 = null;
let resultado2 = null;
let cartasDestapadas = 0;
let movimientos = 20;
let aciertos = 0;
let tiempo = 0;

//Etiquetas de HTML
let resultadoMovimientos = document.getElementById("movimientos");
let resultadoAciertos = document.getElementById("aciertos");
let resultadoTiempoRestante = document.getElementById("tiempoRestante");

//Selector de dificultad
let selectorDificultad = document.getElementById("dificultad");

//Funcion para elegir la dificultad
function configurarDificultad() {
    let dificultad = selectorDificultad.value;

    if (dificultad === "facil") {
        tiempo = 60;
        movimientos = 60;
        aciertos = 0
    } 
    else if (dificultad === "media") {
        tiempo = 45;
        movimientos = 40;
        aciertos = 0;
    } 
    else if (dificultad === "dificil") {
        tiempo = 30;
        movimientos = 20;
        aciertos = 0;
    }

    //Mostrar los valores desde el inicio
    resultadoTiempoRestante.innerHTML = `Tiempo restante ${tiempo} segundos`;
    resultadoMovimientos.innerHTML = `Movimientos restantes: ${movimientos}`;
    resultadoAciertos.innerHTML = `Aciertos: ${aciertos}`;
}

//Cambiar los valores automaticamente al seleccionar la dificultad
selectorDificultad.addEventListener("change", configurarDificultad);

configurarDificultad();

//Funcion tiempo
function iniciarTiempo(){
    const intervalo = setInterval(() => {
        tiempo--;
        resultadoTiempoRestante.innerHTML = `Tiempo restante ${tiempo} segundos`;
        if((tiempo == 0)){
            clearInterval(intervalo);
            alert("El tiempo se agoto");
        }
    }, 1000);
}

//Generar un numero aleatorio
let numeros = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numeros = numeros.sort(() => {return Math.random() -0.5} );
console.log(numeros);

iniciarTiempo();

//voltear cartas
function destapar(id) {
    cartasDestapadas++;
    //mostrar numero 1
    if(cartasDestapadas == 1){
        carta1 = document.getElementById(id);
        resultado1 = numeros[id];
        carta1.innerHTML = resultado1;

        //deshabilitar carta 1
        carta1.disabled = true;
    }

    //mostrar numero 2

    else if(cartasDestapadas == 2){
        carta2 = document.getElementById(id);
        resultado2 = numeros[id];
        carta2.innerHTML = resultado2;

        carta2.disabled = true;
        
        if(resultado1 == resultado2){

            //Acumular los aciertos y mostrarlos
            aciertos++;
            resultadoAciertos.innerHTML = `Aciertos: ${aciertos}`;
            if(aciertos == 8){
                alert("Terminaste el memorama");
                location.reload();
            }

            //Resetear contador de cartas 
            cartasDestapadas = 0;

        }
        
        else{
            cartasDestapadas = 0;
            setTimeout(() => {    
                cartasDestapadas = 0;
                carta1.innerHTML = "";
                carta2.innerHTML = "";
                carta1.disabled = false;
                carta2.disabled = false;
            }, 500);

            
        }
        //Cuando se destapen dos cartas restamos un movimiento
        movimientos--;
        resultadoMovimientos.innerHTML = `Movimientos restantes: ${movimientos}`;
        if(movimientos == 0){
        alert(":( se terminaron los movimientos")
        }
    }
}