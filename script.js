let n= 922;
let i;
let sum=0;
let factor;
console.log("these are first n=9 numbers");
for( i = 0; i<=n; i++){
    
    sum =sum + i;
    console.log(i);   
}
console.log("sum of n number where n=9 as defnined! ",sum);
for( i=1; i<=10; i++ ){
    console.log(i*n);
}
console.log("⬆️ upper is the table of n where n=9 ⤴️");
console.log("Now checking n is prime number or not!");

for( i = 1; i<10; i++){
if( n / i==0){
    console.log("n is a prime number");
    
}
else{
    console.log(" n is not a prime number"); 
}
}

for( i = 1; i<=n; i++){
    if( n % i==0){
        console.log(i," is a factor of", n);
    }
    
}

let reminder;
let sum2 =0;
while(n > 0){
    reminder = n % 10;
    sum2 = sum2 + reminder;
    n = Math.floor(n / 10);
}
console.log(" This is the sum of all digits of n =",sum2);

// Check the number is Armstrong number or not

let a = 153;
let original = a;
let sum3 = 0;
let count = 0;

while (a > 0) {
    a = Math.floor(a / 10)
    count++;
}
a = original;

while (a > 0) {
    let digit = a % 10;
    sum3 = sum3 + digit ** count;
    a = Math.floor(a / 10);
}
if (sum3 === original) {
    console.log(original, "is an Armstrong number");

} else {
    console.log(original, "is NOT an Armstrong number");

}
