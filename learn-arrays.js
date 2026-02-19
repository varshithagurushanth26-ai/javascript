/*let arr = ["1", "2", "3", "4"];
console.log(arr[0]);
console.log(arr.length);
for (let i = 0; i < arr.length; i++) {
  console.log("value is", arr[i]);
}*/

/*let str = "i am in Bangalore";
console.log(str.split("a"));*/

//number of accurances
let str = "I am in Bangalore";
let count = str.split("a").length - 1;

console.log(count);

//largest value
let text = "I am in Bangalore";
let words = text.split(" ");
let largest = "";

for (let i = 0; i < words.length; i++) {
  if (words[i].length > largest.length) {
    largest = words[i];
  }
}
console.log(largest);
