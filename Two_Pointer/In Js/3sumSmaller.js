let nums=[-2,0,1,3]
let target=2
let count=0
// for(let i=0;i<nums.length-2;i++){
//     for(let j=i+1;j<nums.length-1;j++){
//         for(let k=j+1;k<nums.length;k++){
//             let sum=nums[i]+nums[j]+nums[k]
//             if(sum<target){
//                 count++
//             }
//         }
//     }
// }
// console.log(count);

for(let i=0;i<nums.length-2;i++){
  let left=i+1
  let right=nums.length-1
  while(left<right){
    let sum=nums[i] + nums[left] +nums[right]
    if(sum<target){
        count += right-left
        left++
    }
else{
    right--
}
  }
    
}
console.log(count);
