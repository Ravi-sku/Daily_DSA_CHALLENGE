// Q->Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.                                                                                                         Example 1:                                                                                                                  Input: nums = [-4,-1,0,3,10]                                                                                                Output: [0,1,9,16,100]          Explanation: After squaring, the array becomes [16,1,0,9,100].                                  After sorting, it becomes [0,1,9,16,100].


let nums=[-5,-3,-2,-1]

// By Brute force TS->O(n^2) SC->O(1)

// for(let i=0;i<nums.length-1;i++){
//     for(let j=i+1;j<nums.length;j++){
//         if(Math.abs(nums[i])>Math.abs(nums[j])){
//             let temp=nums[i]
//             nums[i]=nums[j]
//             nums[j]=temp
//         }
//     }
// }
// for(let i=0;i<nums.length;i++){
//     nums[i]=nums[i]*nums[i]
//     return nums
// }

  // By Sorting function Tc->O(n)



// for(let i=0;i<nums.length;i++){
//     nums[i]=nums[i]*nums[i]
// }
// return nums.sort((a,b)=>a-b)


// BY Two pointer

// galat hai and question shi se padho khi ye nhi bola hai ki extra space use nhi kar sakte isiliye  extra space use karne ka socho
// let a=null
// let b=null
// for(let i=0;i<nums.length;i++){
//     if(nums[i]<0 && nums[i+1]>=0){
//         b=i+1
//         a=0
//         break
//     }
// }
// if(b===null){
//     b=nums.length-1
//    while(a<=b){
//         let temp=nums[a]
//         nums[a]=nums[b]
//         nums[b]=temp
//         a++;
//         b--;
    
// }
// }
// else if(a=null){
//     for(let i=0;i<nums.length;i++){
//     nums[i]=nums[i]*nums[i]
// }
// return nums
// }
// else{
//     for(let i=nums.length-1;i>=b;i--){
    
//     if(Math.abs(nums[a])>Math.abs(nums[i])){
//         let temp=nums[i]
//         nums[i]=nums[a]
//         nums[a]=temp
//     }
// }
// }


// for(let i=0;i<nums.length;i++){
//     nums[i]=nums[i]*nums[i]
// }
// console.log(nums); 


// By brute force


let a=0;
let b=nums.length-1;
let arr=new Array(nums.length);
let k=arr.length-1


while(a<b){
    if(Math.abs(nums[a])>Math.abs(nums[b])){
        arr[k].push(nums[a]*nums[a])
        a++
    }
    else{
            arr[k] = nums[right] * nums[right];
            b--
    }
    k--

}
return arr