//  Q You are given an integer array nums and an integer k. Find the maximum subarray sum of all the subarrays of nums that meet the following conditions: The length of the subarray is k

let nums = [1,5,4,2,9,9,9] 
let k=3

// for(let i=0;i<=nums.length-k;i++){
//     let sum=0
//     for(let j=i;j<i+k;j++){
//         sum += nums[j]
//         }
//         if(new Set(nums.slice(i,i+k)).size===k){
//             max=Math.max(sum,max)
//         }
//     }
let max=0
let sum=0
let left=0

for(let right=0;right<nums.length;right++){
    sum=sum + nums[right]
    if(right -left + 1===k){
        if(new Set(nums.slice(left,right+1)).size===k){
            max=Math.max(max,sum)
        }
        sum=sum-nums[left]
        left++
    }
}

 // TLE kyuki yha har baar set k times iterate ho rha hai
// let n=nums.length
// if(n<k) return 0
// let windowSum=0
// let MaxSum=0

// for(let i=0;i<k;i++){
//     windowSum=windowSum+nums[i]
// }
// MaxSum=windowSum

// for(let i=k;i<n;i++){
//     windowSum=windowSum+nums[i]-nums[i-k]
//     MaxSum=Math.max(MaxSum,windowSum)
// }
// console.log(MaxSum);
