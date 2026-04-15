fetch("https://www.boolean.careers/api/random/boolean")
  .then(response => response.json())
  .then(data => {
  	// codice per far qualcosa con la risposta
  	console.log(data);
  })
  .catch(error => {
  	// codice da eseguire in caso di errore
    console.error(error);
  });



