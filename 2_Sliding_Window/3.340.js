// Q You are given a string s consisting only lowercase alphabets and an integer k. Your task is to find the length of the longest substring that contains exactly k distinct characters.

// ? Note : If no such substring exists, return -1. 

let  string= "aabacbebebe"
let k= 3
let n=string.length
let high=0
let freq=new Map()
let res=-1
let low=0


while(high<n){
   freq.set(string[high],(freq.get(string[high]) || 0) + 1)

    if(freq.size===3){
        let len=high-low+1
        res=Math.max(res,len)
       
    }
    while(freq.size>3){
        freq.set(string[low],freq.get(string[low])-1)
        if(freq.get(string[low])===0){
            freq.delete(string[low])
        }
        low++
    }
    high++
}
console.log(res);
