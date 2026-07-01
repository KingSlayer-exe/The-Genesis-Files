// setting the temperature variable to 293 kelvin
// const kelvin = 293;
const kelvin = 0;
// converts kelvin to celsius
const celsius = kelvin - 273;
//finds fahrenheit from celsius
let fahrenheit = celsius * (9/5) + 32;
//gets a more precise fahrenheit number rounded down
fahrenheit = Math.floor(fahrenheit);
console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.`);
//Temperature in Newton Scale (convert from Celsius)
//Use Math.floor() method to round number to whole number
let newton = Math.floor(celsius * (33 / 100));
console.log(`The temperature is ${kelvin} degrees Kelvin.`);
console.log(`The temperature is ${celsius} degrees Celsius.`);
console.log(`The temperature is ${newton} degrees Newton.`)
