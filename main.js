// ცვლადის სახელები შევცვალე იმიტომ რომ მეორდებოდა
//დავალება 3.1
let num1 = 7.45,
num2 = '13.56'; 
Number(num2)
let Number1 = Math.round(num1)
let Number2 = Math.round(num2)
let result = Number1 * Number2

document.write(result)

//დავალება 3.2


let num3 = 20.3; 
let num4 = 27.2;
let result1 = num3 + num4
console.log(result1.toFixed(2));

//დავალება 3.3
let num5 =  77;
let result2 = Number(Math.sqrt(num5).toFixed(1));
console.log(result2);

//დავალება 3.4

let num6 =  3.55; 
let result3 = Math.pow(num6,3).toFixed(2)
console.log(result3)

//დავალება 3.5

function info(str){
    alert(str)
}
console.log(info(prompt("შეიყვანეთ ტექსტი")))

//დავალება3.6

function exponentiation(numb1,numb2){
    let result4 = numb1 ** numb2;
    alert(result4)
    return result4;
}
exponentiation(5,5)

//დავალება 3.7

//version 1
function isEven(numb3) {
    return (numb3 % 2 === 0) ? true : false;
}
console.log(isEven(prompt("შეიყვანეთ რიცხვი")))

//version 2
function iseven(numb4) {
    if(numb4 % 2 === 0) {
        console.log("რიცხვი ლუწია")
    }else(console.log("რიცხვი კენტია"))
}
console.log(iseven(prompt("შეიყვანეთ რიცხვი")))

//დავალება 3.8
//ამ ამოცანის შესრულება ცოტა გამიჭირდა და ვიდეოები მოვიხმარე
function getSubstring(str2,length){
    if(length < 0){
        return "";
    }if(length > str2.length){
        return str2
    }
     return str2.substring(0, length);

}
console.log(getSubstring("HelloWorld", 5));
console.log(getSubstring("გამარჯობა", 4)); 

//დავალება 3.9
//შემდეგ მივუბრუნდები
// function  address(addr){
//     const element = document.getElementById("my-Address")
//     let html = promt(element.innerHTML())

// }
// address();

//დავალება 3.10

function double(num1, num2) {
  let sum = num1 * num2;
  return [
    Math.round(sum / 10) * 10,   
    Math.round(sum / 100) * 100, 
    Math.round(sum)]           
}

console.log(double(4, 5))

//დავალება 3.11

function html(){
    let text = "მე მიყვარს html"
    return text.replaceAll("html","")
}
console.log(html())

//დავალება 3.11

function square(num){
    return num * num
}
console.log(square(5))