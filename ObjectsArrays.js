// Object
const user = {
  name: "Alice",
  age: 55,
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  },
};

// Array
const colors = ["red", "green", "blue"];

// Array methods (ES6+)
colors.forEach((color) => console.log(color));
const lengths = colors.map((color) => color.length);
console.log(lengths);
lengths.forEach((len) => {
  console.log(len);
  console.log(`one Less, ${len - 1}`);
});
