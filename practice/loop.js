// print number from 1 to 10
// for (let i=1;i<=10;i++){
//     console.log(i)
// }
// print only even numbers from 1 to 50
// let x=1;
// while(x<=50){
//     if(x%2===0){
//     console.log(x);
//     }
//     x++
// }
// print only odd numbers from 1 to 50
// let x=1;
// while(x<=50){
//     console.log(x);
//     x+=2;
// }
// print numbers from 10 to 1(reverse)
// for(let i=10;i>=1;i--){
//     console.log(i); 
// }
// print numbers from 1 to 100 but skip multiples of 5
// for(let i=1;i<=100;i++){
//     if(i%5 !==0){
//         console.log(i);
//     }
// }
// print all numbers from 1 to 50 but stop loop when number=17
// for(let i=1;i<=50;i++){
//     if(i===17){
//         break;
//     }
//     console.log(i)
// }
// print the sum of numbers from 1 to 50.
// let sum=0;
// for(let i=1;i<=50;i++){
//     sum=sum+i;
// }
// console.log(sum);
// print the multiplication table of any Number(example:7).
// let num=7;
// for(i=1;i<=10;i++){
//     console.log(num+"x"+i + "="+(num*i));
// }
// Print Hello 10 times. 
// for(let i=1;i<=10;i++){
//     console.log("Hello")
// }
// 10. Print numbers from 1 to 20, but only print numbers divisible by both 2 and 3. 
// for(let i=1;i<=20;i++){
//     if(i%2===0&&i%3===0)
//         console.log(i)
// }
// 11. Print numbers from 1 to 100 and label them as EVEN or ODD. 
// Output example: 1 Odd, 2 Even, 3 Odd, 4 Even … 
// for(let i=1;i<=100;i++){
//     if(i%2===0)
//         console.log(i + "Even")
//     else if(i%2 !==0)
//         console.log(i + "Odd")
// }
// 12. Count how many numbers between 1 and 100 are divisible by 7. 
// Output only the final count. 
// let count=0;
// for(i=1;i<=100;i++){
//     if(i%7===0){
//         count=count+1
//     }
// }
// console.log(count);
// 13. Calculate factorial of a given number. 
// Example → 5! = 1×2×3×4×5 
// let num=5;
// let fact=1;
// for(i=1;i<=num;i++){
//     fact=fact*i;
// }
// console.log(fact);
// 14. Print numbers from 1 to 100: 
// • If number divisible by 3 → print "Fizz" 
// • If number divisible by 5 → print "Buzz" 
// • If divisible by both → print "FizzBuzz" 
// • Else → print number 
// for(let i=1;i<=100;i++){
//     if(i%3===0){
//         console.log("Fizz");
//     }
//     else if(i%5===0){
//         console.log("Buzz");
//     }
//     else if(i%3===0 && i%5===0){
//     console.log("FizzBuzz");
//     }
// else{
// console.log(i);
// }
// }
// 15. Print sum of only EVEN numbers from 1 to 100.
// let sum=0;
// for(i=1;i<=100;i++){
//     if(i%2===0)
//         sum=sum+i
// }
// console.log(sum);
// 16. Print sum of only ODD numbers from 1 to 100.
// let sum=0;
// for(i=1;i<=100;i++){
//     if(i%2!==0)
//         sum=sum+i
// }
// console.log(sum); 
// 17. Find largest digit in a number (input: 58792 → output: 9) 
// No array allowed. Must extract digits using % and / 
// let num=58792;
// let largest=0;
// while(num>0){
//     let digit=num%10;
//     if(digit>largest){
//         largest=digit;
// }
// num=Math.floor(num/10);
// }
// console.log(largest);
// 18. Reverse a number. 
// 12345 → 54321 (no string functions allowed) 
// let num=12345;
// let rev=0;
//  while(num>0){
//     let digit=num%10;
//     rev=rev*10+digit;
//     num=Math.floor(num/10);
//  }
//  console.log(rev);
// 19. Check if a number is prime (only divisible by 1 and itself). 
// let n = 17;
// let isPrime=true;
// if(n<=1){
//    isPrime=false;
// }
// for(let i=2;i<n;i++){
//    if(n%i===0){
//       isPrime=false;
//       break;
//    }
// }
// if(isPrime){
//    console.log(n+"is Prime");
// }else{
//    console.log(n+"is Not Prime")
// }
// 20. Print all prime numbers from 1 to 100. 
// for (let n=2;n<=100;n++){
//     let isPrime=true;

// for(let i=2;i<n;i++){
//     if(n%i===0){
//         isPrime=false;
//     break;
// }
// }
// if(isPrime){
//     console.log(n);
// }
// }
// 21. Print this pattern: 
// 1 
// 12 
// 123 
// 1234 
// 12345
// for(let n=1;n<=5;n++){
//     let line="";
//     for(let j=1;j<=n;j++){
//         line=line+j;
//     }
//     console.log(line);
// }
// 22. Print this pattern: 
// ***** 
// **** 
// *** 
// ** 
// *
// for(let i=5;i>=1;i--){
//     let line="";
//     for(let j=1;j<i;j++){
//         line=line+"*";
//     }
//     console.log(line);
// }
// 23. Print this pattern: 
// 1
// 22
// 333 
// 4444 
// 55555
// for(let i=1;i<=5;i++){
//     let line="";
//     for(let j=1;j<=i;j++){
//         line=line+i;
//     }
//     console.log(line);
// }
// 24. Print square of numbers from 1 to 20 
// Output: 1 4 9 16 25
// for(let i=1;i<=20;i++){
//     console.log(i*i);
// } 
// 25. Given a number → how many digits does it have? 
// Example: 49825 → 5 digits
// let num=49825;
// let count=0;
// while(num>0){
//     num=Math.floor(num/10);
//     count++;
// }
// console.log("Digits",count);







