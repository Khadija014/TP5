 let secretnumber = Math.floor(Math.random()*10)+1;
 let tries ;
 let score = 0;
 while (tries != secretnumber) {
    tries = prompt("Devinez un nombre entre 1 et 10:");
    tries = Number(tries);
    score++;
    if (tries<secretnumber) {
        alert("le nombre à deviner est plus grand")
        
    }else if (tries>secretnumber) {
        alert("le nomre à deviner est plus petit")
        
    }else{
        alert("le nombre deviné est correcte")
        alert("votre score est:"+ score)
    }
 }

