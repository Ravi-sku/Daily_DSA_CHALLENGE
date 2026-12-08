// [ ] Ek Student class banao jisme constructor name aur age accept kare.
// [ ] Student class ka object `new` keyword se create karo.
// [ ] Ek Node class banao jisme data aur next properties hon.
// [ ] Do Nodes banao aur first Node ko second Node se connect karo.
// [ ] Ek List class banao jisme initially head null ho.

// class Node {
//     constructor(data){
//         this.data=data,
//         this.next=null
//     }
// }

// let first=new Node(10)
// let second=new Node(20)
// let third=new Node(30)

// first.next=second
// second.next=third

// console.log(first);



function Node(data){
    this.data=data
    this.next=null
}

let first=new Node(10)
let second=new Node(20)
let third=new Node(30)

first.next=second
second.next=third
console.log(first);

