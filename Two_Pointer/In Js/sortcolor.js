let  nums = [2,1,0]

// for(let i=0;i<nums.length-1;i++){
//     let pointer=i+1
//     while(pointer<nums.length){
//         if(nums[i]>nums[pointer]){
//             let temp=nums[pointer]
//             nums[pointer]=nums[i]
//             nums[i]=temp
//         }
//         pointer++
//     }
// }
// console.log(nums); // O(n^2)
// const zero=[]
// const one=[]
// const two=[]
// for(let i=0;i<nums.length;i++){
//     if(nums[i]===0){
//         zero.push(nums[i])
//     }
//     else if(nums[i]===1){
//         one.push(nums[i])
//     }
//     else{
//         two.push(nums[i])
//     }
// }
// let index=0
// for(let x of zero){
//     nums[index++]=x
// }
// for(let x of one){
//     nums[index++]=x
// }
// for(let x of two){
//     nums[index++]=x
// }
// console.log(nums);



// Optimal approach: Dutch National Flag Algorithm

// let zero=0
// let one=0
// let two=0
// for(let i=0;i<nums.length;i++){
//     if(nums[i]===0){
//         zero = zero +1
//     }
//     else if(nums[i]===1){
//         one = one +1
//     }
//     else{
//         two = two +1
//     }
// }

// let index=0
// for(let i=0;i<zero;i++){
//     nums[index++]=0
// }
// for(let i=0;i<one;i++){
//     nums[index++]=1
// }for(let i=0;i<two;i++){
//     nums[index++]=2
// }
// console.log(nums);

let low=0
let mid=0
let high=nums.length-1
while(mid<=high){
    if(nums[mid]===2){
        let temp=nums[mid]
        nums[mid]=nums[high]
        nums[high]=temp
        high--
    }
    else if(nums[mid]===1){
        mid++
    }
    else{
        let temp=nums[low]
        nums[low]=nums[mid]
        nums[mid]=temp
        low++
        mid++
    }
}




