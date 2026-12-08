// Q -Two sum target By brute froce,average ,optimize

const arr=[2,3,6,8,12]
const tar=9
const arr1=[]
// ->>>>>>>>>>>>>>>>>>>>>> By brute force tc->O(n^2) sc->O(1) -->> any array
// for(let i=0;i<arr.length-1;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]+arr[j]===tar){
//             arr1.push(i)
//             arr1.push(j)
//             return arr1
//         }
//     }
// }

// ->>>>>>>>>>>>>>>>> By Map tc-O(n) Sc->O(n) -->>any array

const map=new Map()
for(let i=0;i<arr.length;i++){
    if(map.has(tar-arr[i])){
        arr1.push(i)
        arr1.push(map.get(tar-arr[i]))
        return arr1
    }
    else{
        map.set(arr[i],i)
    }
}


//->>>>>>>>>>>>>>>>> BY Two pointer but only if { array is sorted } tc->O(n) sc->O(1)

// let s=0
// let e=arr.length-1

// while(s<e){
//             if(arr[s] + arr[e]===tar){
//             arr1.push(s)
//             arr1.push(e)
//             console.log(arr1);
//             return arr1
//         }
//         else if(arr[s]+arr[e]>tar){
//             e=e-1
//         }
//         else{
//             s=s+1
//         }

// }







