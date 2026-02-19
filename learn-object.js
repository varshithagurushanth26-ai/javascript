/*let laptop = {
  name: "hp",
  model: "victus",
  generation: "i5",
  color: "black",
  price: 75000,
};
//console.log(laptop["name"]);
//console.log(laptop.name);
console.log(laptop);
*/

/*let employee = {
  name: "David",
};
employee.programming = "JavaScript"; //add new properties
employee["id"] = 1234;
console.log(employee);*/

/*let tv = {
  name: "samsung",
  color: "Black",
};
console.log(tv.name);*/

/*let employee = {
  name: "David",
  id: 1234,
};
//console.log(Object.keys(employee));//it will print the object
console.log(Object.values(employee));//it print the value of the object*/

/*let person1 = {
  name: "David",
};
let person2 = {
  Number: 1234,
};
let op = Object.assign(person1, person2);
console.log(op);*/

/*//Nested object
let person = {
  name: "david",
  number: "1234",
  address: {
    city: "Banglore",
    area: "Rajajinagar",
  },
};
console.log(person);*/

//Array of objects
let response = [
  {
    brand: "Iphone",
    color: "black",
    brand: "Samsung",
    color: "blue",
    brand: "Redmi",
    color: "gray",
    brand: "Iphone",
    color: "blue",
  },
];
let filterData = [];
for (let i = 0; i < response.length; i++) {
  console.log(response[i]);
  if (response[i].brand === "Iphone") {
    filterData.push(response[i]);
  }
}
