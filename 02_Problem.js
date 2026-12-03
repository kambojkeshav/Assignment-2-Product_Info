let courses = [
    "Full Stack Development",
    "React Native",
    "MongoDB Advanced",
    "AWS Cloud Services",
    "Python for Data Science"
];

console.log("Total number of courses available:", courses.length);

courses.push("Machine Learning Basics");
courses.push("Cyber Security Fundamentals");

console.log("Courses after adding new ones:", courses);

console.log(
    "Is 'React Native' available?:",
    courses.includes("React Native")
);

console.log(
    "Is 'MERN Stack Development' still present?:",
    courses.includes("MERN Stack Development")
);

let product = {
    name: "Mechanical Keyboard",
    price: 4500,
    category: "Gaming Accessories",
    stock: 40,
    color: "RGB Black"
};

console.log("Product Name:", product.name);
console.log("Original Price:", product.price);
console.log("Category:", product.category);

product.price = 3999;
product.brand = "Razer";
product.discount = "11%";

console.log("Updated Product Details:", product);
console.log("Final Price after discount:", product.price);
