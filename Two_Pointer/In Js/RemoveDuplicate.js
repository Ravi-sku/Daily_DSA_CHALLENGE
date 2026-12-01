// Q Given the head of a sorted array, delete all duplicates such that each element appears only once. Return the number of uniq element input=[1,1,2,2,3,3]-->[1,2,3]--> count=3  

// Brute force

let head=[1,1,2,2,3,5,5,5]
let count=0

// for(let i=0;i<head.length-1;i++){
//     let isuniq=true
//     for(let j=0;j<i;j++){
//         if(head[i]===head[j]){
//             isuniq=false
//             break;
//         }
//     }
//     if(isuniq){
//         count++
//     }
// } 
// console.log(count);  //?--TS=O(n^2) SC=O(1)

//                   ?  ------>>>>>>>>>>>>>>>wrong way u think ki j ko i+1 se end tak chala denge socho kyu jab duplicate mil jayega toh break toh hoga but aage jab usse pehle hi mila duplicate jaise a[0] and a[1] mei a[0] ke liye a[1] duplicate hai but a[1] ke liye koi nhi kuki check j=i+1 se  start ho rha hai


// let set =new Set(head)
// count=set.size
// ? --->>> using extra space ts=O(n) and sc=O(n)


let A=0
let B=1
let Uniq=1

while(B<head.length){
    if(head[A]===head[B]){
        console.log("hii");
        B++
    }
  else{
        A=B
        B++
        Uniq++
    }
}
console.log(Uniq);  // ?-> TS-O(n) SC->O(1)
