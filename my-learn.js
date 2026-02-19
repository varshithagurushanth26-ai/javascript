//example1
/*let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "*";
  console.log(str.repeat(i));
}

let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "*";
  console.log(str.repeat(i));
}*/

/*//example2
let arr = [1, 2, 3, 4, 5, 6];
let final = 7;
let result = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] + arr[j] === final) {
      result.push([i, j]);
    }
  }
}
console.log(result);*/

//example3 palindrome
let str = "madam";
let op = str.split("").reverse().join("");
if (str === op) {
  console.log("This is a palindrome.");
}
