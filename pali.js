
//Dichiaro funzione per controllo parola palindroma
//@param {String}, parola da controlalre
//@return {Bool}, true se palindroma o false.
function CheckPalindrome(word){

    let arr = word.split("");               //trasformo la parola in un array di caratteri
    let reverseArr = arr.reverse();         //ribalto i caratteri con reverse
    let reverseWord = reverseArr.join("");  //ritrasformo l'array in una stringa

    let IsEqual;
    if (reverseWord == word){               //se la nuova parola(al contrario) coincide con la parola originale
        IsEqual = true;                     //è palindroma
    }else{
        IsEqual = false;
    }
    console.log(reverseWord);
    return IsEqual;
}

//Chiedo all'utente di inserire una parola
let input = prompt("inserisci una parola e ti dirò se è palindroma");

//Per le frasi palindrome
let subject = "";
let inputnospace = "";
if (input.includes(" ")){
    inputnospace = input.replaceAll(" ",""); // per le frasi palindrome elinimo gli spazi
    subject = "frase ";
 }
 else{
    subject = "parola ";
    inputnospace = input;
 }
//Controllo se la parola è palindroma e restituisco risultato in alert
 if( CheckPalindrome(inputnospace) ){
    alert("La "+subject+input+" è palindroma");
 }
 else{
    alert("La "+subject+input+" non è palindroma");
 }