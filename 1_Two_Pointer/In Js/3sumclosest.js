
// Brute force

let nums=[-1,2,1,-4]
let target=1
let result=Infinity
// for(let i=0;i<nums.length-2;i++){
//     for(let j=i+1;j<nums.length-1;j++){
//         for(let k=j+1;k<nums.length;k++){
//             let sum=nums[i]+nums[j]+nums[k]
//             if(Math.abs(sum - target) < Math.abs(result - target)){
//                 result= sum
//             }
//         }
//     }
// }
// console.log(result);


// Optimized way

nums.sort((a,b)=>a-b)
for(let i=0;i<nums.length-2;i++){
    let left=i+1
    let right=nums.length-1
    while(left<right){
        let sum=nums[i] + nums[left] +nums[right]
        if(Math.abs(sum -target)<Math.abs(result-target)){
            result=sum
        }
        if(sum===target){ 
            return sum
        }
        else if(sum>target){
            right--
        }
        else{
            left++
        }
    } 
}


