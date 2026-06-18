// function greet(name) {
//     console.log(`Hello, ${name}!`);
// }
// greet('Karthika');
// greet('Alan');

// function checktemperature(temp){
//     if (temp > 30){
//         console.log("Its hot");
//     } else if (temp < 20 && temp>10){
//         console.log("Its pleasant");
//     }else{
//         console.log("its cold");

//     }
//     }
//     checktemperature(40);
// checktemperature(25);
// checktemperature(5);
let colours = ["red", "green", "blue", "pink"];
console.log(colours);
console.log(colours[0]);
console.log(colours[1]);
console.log(colours[2]);
console.log(colours[3]);

colours.push("Yellow");
console.log(colours);

console.log(colours.length);

for (let i =0; i<colours.length;i ++){
console.log(`colour ${i}: ${colours[i]}`);
}