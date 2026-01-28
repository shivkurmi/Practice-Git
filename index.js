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
 