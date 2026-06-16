
/* function to display favorite food */
function favoriteFood(food){
    console.log("i love eating " + food)
}

favoriteFood("Rice and chicken 🍗")


/* function to calculate/get price discount  */
function calculateDiscount(price, discountPercent){
let discount = (price * discountPercent) / 100;
let finalPrice = price - discount;

console.log("Final price  #" + finalPrice)


}

calculateDiscount(70000, 15);


/* function to greet users */
function greet(name = "Guest"){
    console.log("Hello " + name)
}
greet("Quincy")




/* function to calculate students' average score  */
function calcualteAverage(...scores){
let average = 0;
for(let number of scores){
 average += number ;
}
return Math.floor(average / scores.length);
}
console.log("Your average is " + calcualteAverage(60, 75, 80))




/* function for name of withdrawer and amount withdrawn */
function withdraw(name, amount){
    console.log(name + " withdrew #" + amount)
}
withdraw("chinedu", 5000)




/* function for student dashboard app */
function examResult(name, score){

    if(score >= 50){
        return `${name}: PASS`
    }
    else{
        return `${name}: FAIL`
    }
}

let student1 = examResult("Victor", 69);
let student2 = examResult("Queenth", 80);
console.log(student1);
console.log(student2);
