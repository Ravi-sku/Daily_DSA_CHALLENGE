// Q You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

// Return the length of the longest substring containing the same letter you can get after performing the above operations.

 

// ->Example 1:

// Input: s = "ABAB", k = 2
// Output: 4
// Explanation: Replace the two 'A's with two 'B's or vice versa.

let s="ABAB"
let low=0
let high=0
let maxfreq=0
let res=0
let n=s.length
let k=2
let map=new Map()
while(high<n){
    map.set(s[high],(map.get(s[high]) || 0) + 1)

    maxfreq=Math.max(maxfreq,map.get(s[high]))

    let len=high - low + 1

    if(len-maxfreq>k){
        map.set(s[low],map.get(s[low])-1)
        low++
    }

    res=Math.max(res,high-low+1)
    high++
}
console.log(res);

