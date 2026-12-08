// Q 3. Longest Substring Without Repeating Characters
 // Given a string s, find the length of the longest substring without duplicate characters.

// ? Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.

// ? Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.


let s = "abcabcbb"
let low=0
let high=0
let res=-1
let map=new Map()
let n=s.length
while(high<n){
    map.set(s[high],(map.get(s[high]) || 0) + 1 )
 
    if(map.get(s[high])===1){
    let len=high-low+1
    res=Math.max(res,len)
    }

    if(map.get(s[high])>1){
       while(s[low] != s[high]){
      map.set(s[low], map.get(s[low]) - 1);
    if (map.get(s[low]) === 0) {
    map.delete(s[low]);
    }
    low++;
       }
    map.set(s[low], map.get(s[low]) - 1);
         if (map.get(s[low]) === 0) {
    map.delete(s[low]);
    }
    low++;
       
    }

    high++
    
}
console.log(res);
