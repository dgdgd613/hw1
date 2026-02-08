let myArr = [5, "A", true, 20, "B", false];
console.log(myArr);

myArr[0] = 50; 
myArr[2] = "New"; 
myArr[myArr.length - 1] = "Last";

console.log(myArr);








let fruits = ["Apple", "Orange", "Banana", "Kiwi"];

if (fruits.includes("Banana")) {
    console.log("this array contains banana. Index is " + fruits.indexOf("Banana"));
} else {
    console.log("ეს array არ შეიცავს მსგავს ხილს.");
}







let movies = ["Batman", "Spider-man", "Joker", "Avatar"];

if (movies[0] === "Batman") {
    console.log("პირველი ელემენტი არის 'Batman'");
} else if (movies[1] === "Batman") {
    console.log("მეორე ელემენტი არის 'Batman'");
} else {
    console.log("Batman არ შედის ამ ფილმებში");
}




let items = ["computer", "Phone", "Mouse", "Keyboard"];
console.log(items);

items[0] = items[0].toUpperCase(); 
items[items.length - 1] = items[items.length - 1].toLowerCase(); 

console.log(items);





let str1 = "     Hello    ";
str1 = str1.trim(); 

console.log(str1);