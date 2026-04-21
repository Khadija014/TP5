const Num1= Number(prompt("sasissez un nombre:"))
const Num2= Number(prompt("sasissez un nombre:"))
console.log("la somme est:", (Num1+Num2))
console.log("la  defference est:", (Num1-Num2))
console.log("le produit est:",(Num1*Num2))
if (Num2 != 0) {
    console.log("le quotion est:",(Num1/Num2))
}else{
    console.log("erreur")
}