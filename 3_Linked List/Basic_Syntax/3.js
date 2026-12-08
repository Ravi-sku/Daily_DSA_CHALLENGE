// Q->Insert at last from tails

class Node{
    constructor(data){
        this.data=data,
        this.next=null
    }
}

class LL{
    constructor(){
        this.head=null,
        this.size=0
    }

    addlast(val){
        this.size++
        let newNode=new Node(val)
        if(this.head==null){
            this.head=newNode
            return
        }

        let temp= this.head
        while(temp.next != null){
            temp=temp.next
        }
        temp.next=newNode
    }
    printLL(){
        if(this.head==null){
            console.log("Empty linked list");
            return
        }
        let temp=this.head
        while(temp != null){
            process.stdout.write(temp.data + "->")
            temp=temp.next
        }
        console.log(null);  
    }

    deleteFirst(){
        if(this.head==null){
            console.log("Empty linked list");
            return
        }
        let temp=this.head
        this.head=temp.next
        delete this.head
    }
}
let obj=new LL()


obj.addlast(10)
obj.addlast(20)
obj.addlast(30)
obj.printLL()
// console.log(obj);

