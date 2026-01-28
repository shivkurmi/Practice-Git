console.log("My name is shiv kurmi");

console.log(a+b);
 function shiv(a,b){
  return a+b;
 }

 let result=shiv(3,4);

 function  main(){
   return new Promise((resolve, reject) => {
  const success = Math.floor(Math.random()*10)+1;

  if (success>7) {
    resolve("Promise resolved successfully ✅");
  } else {
    reject("Promise rejected ❌");
  }
});
 }

 const value= await main();

 console.log("This is computer ");
 
 console.log("Payment features are added.");
 
let amount =3000;
function checkAmount(){
  return amount;
}
 
function sendAmount(a){
  if(amount >a){
    amount -=a;
    console.log("Amount sended successfully "+a)
    return ;
  }
  console.log("You  have not sufficient balance");
  
}



console.log("Second features of payment");
