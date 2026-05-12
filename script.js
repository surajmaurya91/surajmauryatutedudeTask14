let n= 9;   // this programme is for printing the sum of first n number where the value of n  is 9
let i;
let sum=0;
for( i = 0; i<=n; i++){
    sum =sum + i; 
}
console.log(sum);  
// output
// 45


// Print table of  n2 
let n2 = 7
console.log("This is the table of n2=7:");

for( i=1; i<=10; i++ ){
    console.log(i*n2);
}
// output 
// 7
// 14
// 21
// 28
// 35
// 42
// 49
// 56
// 63
// 70


// Check if n3 is prime number or not
let n3 = 5;
let isPrime = true;

if (n3 < 2) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(n3); i++) {
        if (n3 % i === 0) {
            isPrime = false;
            break;
        }
    }
}
if (isPrime) {
    console.log("n3  is a prime number");
} else {
    console.log("n3 not a prime number");
}
// output
// n3 is a prime number


// find out the factor of the n4
let n4 = 8;                     
for( i = 1; i<=n; i++){
    if( n4 % i==0){
        console.log(i," is a factor of", n4);
    }
    
}
// output
// 1 ' is a factor of' 8
// 2 ' is a factor of' 8
// 4 ' is a factor of' 8
// 8 ' is a factor of' 8


// Find the sum of all digit of an number n5
let n5= 6234;
let reminder;
let sum2 =0;
while(n5 > 0){
    reminder = n5 % 10;
    sum2 = sum2 + reminder;
    n5 = Math.floor(n5 / 10);
}
console.log(" This is the sum of all digits of n =",sum2);
// output
// This is the sum of all digits of n5 = 15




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
// output
// 153 is an Armstrong number
