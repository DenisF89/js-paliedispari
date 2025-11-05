// funzione trova numero random tra 1 e 5
// nessun parametro
// @return {number} Intero casuale
function chooseNumber()
{
    const result = Math.floor(Math.random()*5)+1;   //random tra 0 e 1, moltiplico 5, arrotondo al numero intero più basso (0-4) e aumento di 1 (0-5)
    return result;
}

// funzione controlla numero se pari
// @param {number} numero da controllare
// @return {bool} vero se pari, falso se dispari
function checkEven(num)
{
    let result = false;   //dichiaro risultato false (dispari)
    if (num%2 == 0){  //se il numero si divide per 2 e restituisce 0 lo dichiaro true (pari)
        result = true;
    }
    return result;
}

//chiedo all'utente di scegliere pari o dispari e controllo che il valore sia valido
let userChoice ="";
while(userChoice != "pari" && userChoice != "dispari"){     //finché è diverso sia da pari che da dispari
     userChoice = prompt("Scegli pari o dispari");          //chiedo di scegliere
      if(userChoice != "pari" && userChoice != "dispari"){  //se è diverso sia da pari che da dispari
        alert("Il valore inserito non è valido");           //alert
        }
}
console.log("l'utente ha scelto ",userChoice);

//poi gli chiedo di inserire un numero tra 1 e 5
let userNumber = NaN;
while(isNaN(userNumber)||userNumber<1||userNumber>5){
    userNumber = parseInt(prompt("Scegli un numero tra 1 e 5"));

      if(isNaN(userNumber)||userNumber<1||userNumber>5){
        alert("Il valore inserito non è valido");
        }
}
console.log("l'utente ha scelto il numero ",userNumber);


//richiamo funzione chooseNumber() per generare numero per il computer
let pcNumber = chooseNumber();
console.log("il Pc sceglie ",pcNumber);

//sommo i numeri
let sum = userNumber + pcNumber;
console.log("La somma fa ",sum);

//controllo se la somma è pari o dispari
let isEven = checkEven(sum);
console.log("il numero è pari? ",isEven);

//Dichiaro chi ha vinto: 
// se è vero che è pari E utente ha scelto pari OPPURE  se è falso che è pari (dispari) e utente ha scelto dispari 
if ( (isEven && userChoice=="pari") || (!isEven && userChoice =="dispari") ){ 
    console.log("Hai vinto!");
    alert("Hai vinto!");
}
else{
    console.log("Hai perso!");
    alert("Hai perso!");
}