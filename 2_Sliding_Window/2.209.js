// Q 209. Minimum Size Subarray Sum
// let nums=[2,3,1,2,4,3]
// let target=7
// let high=0
// let low=0
// let n=nums.length
// let res=Infinity
// let sum=0
// while(high<n){
//     sum=sum+nums[high]
//     while(sum>=target){
//         let len=high-low+1
//         res=Math.min(len,res)
//         sum=sum-nums[low]
//         low++
//     }
//     high++
// }
// return res===Infinity?0:res


