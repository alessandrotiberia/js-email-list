/*   esercizio di oggi: ** Email List **

            nome repo: `js-email-list`

                ** Descrizione **

                Attraverso l'apposita API di Boolean
https://flynn.boolean.careers/exercises/api/random/mail
generare 10 indirizzi email e stamparli in pagina all'interno di una lista.

    ** Bonus **

    - Abbellire con CSS o Bootstrap
        - Inserire un bottone che al click faccia il fetch altre 10 mail(sostituendo le altre) */

    const indirizzi_email = "https://flynn.boolean.careers/exercises/api/random/mail";

    const contenitore_lista = document.getElementById('#lista_email'); // collegato con id ul 

    for (let i = 0; i < 10; i++) {
        fetch (indirizzi_email) //chiamata api

        .then(function(risposta) {
            return risposta.json(); // server risponde convertiamo dati in json
            
        })
    
        .then(function(ricevuto) {
            const email_generata = ricevuto.response;

            console.log(email_generata); // fin qui stampa 10 email random
            
            // crea elementa tag li per html
            const elemento_lista = document.createElement("li");
            // Inseriamo l'email testuale all'interno del tag appena creato
            elemento_lista.innerHTML = email_generata;
   
        });
    }
    