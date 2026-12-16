// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    let num1 = inT1Pes.value
    let num2 = inT1Alcada.value
    let imc = num1 / (num2 * num2)
    outT1.textContent = imc

    if(imc < 18.5){

    }
    else if(imc > 25){

    }
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

let contador = 0

function entrarTasca2(){
    if (contador < 5){
    contador = contador + 1
    outT2.textContent = `Persones dins: ${contador} / 5`
    }
    else if (contador === 5){
    outT2.textContent = `AFORAMENT MAXIM`
    outT2.classList.add = ('alerta-activa')
    }
}

function sortirTasca2() {
    if (contador > 0){
    contador = contador - 1
    outT2.textContent = `Persones dins: ${contador} / 5`
    }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    let pass = inT3Pass.value;
    if(pass.length < 6){
    outT3.textContent = `Dèbil`
    outT3.style.backgroundColor = "#fee2e2"
    }

    else if(pass.length >= 6){
    outT3.textContent = `Mitjana`
    outT3.style.backgroundColor = "#fef08a"
    }

    else if(pass.length > 10){
    outT3.textContent = `Fort`
    outT3.style.backgroundColor = "#dcfce7"
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {

}


// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {

}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {

}


// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {

}