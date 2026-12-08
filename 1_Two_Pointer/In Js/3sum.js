let arr=[-2,0,1,1,2]

let result=[]


// for(let i=0;i<arr.length-2;i++){
//     for(let j=i+1;j<arr.length-1;j++){
//         for(let k=j+1;k<arr.length;k++){
//             if(arr[i]+arr[j]+arr[k]===0){
//                 result.push([arr[i],arr[j],arr[k]])
//             }
//         }
//     }
// }

// console.log(result);

arr.sort()

for(let i=0;i<arr.length-2;i++){
    let left=i+1
    let right=arr.length-1
     if(i>0 && arr[i]===arr[i-1]){
            continue
        }
    while(left<right){


        if(arr[left]+arr[right] === (-1*arr[i])){
            result.push([arr[left],arr[right],arr[i]])
            left++;
            right--;
        while(arr[right]===arr[right+1] && left<right){
                right--
            }
        while(arr[left]===arr[left-1] && left<right){
                left++
            }
        }
        if(arr[left]+arr[right] > (-1*arr[i])){
            right--
        }
        if(arr[left]+arr[right] < (-1*arr[i])){
            left++
        }
    }
}
console.log(result);
