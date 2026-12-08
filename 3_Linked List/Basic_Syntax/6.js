// Q InsertedAtPosition

class Node{
    constructor(data){
        this.data=data
        this.next=null
    }
}

class LL{
    constructor(){
        this.head=null
        this.size=0
    }

    addLast(val){
        this.size++
        let newNode = new Node(val)
        if(this.head==null){
            this.head=newNode
            return
        }
        let temp=this.head
        while(temp.next != null){
            temp=temp.next
        }
        temp.next=newNode

    }

    PrintLL(){
        if(this.head==null){
            console.log("Empty");
            return
        }
        let temp=this.head
        while(temp !=null){
            process.stdout.write(temp.data + "->")
            temp=temp.next
        }
        console.log(null);
        console.log("Size Of LinkedList"+ this.size);
        
    }

    addAtPosition(pos,data){
        let newNode = new Node(data)
        if(pos<=0 || pos>this.size+1){
            console.log("not Possible");
            return
        }
        if(pos==1){
            newNode.next=this.head
            this.head=newNode
            this.size++
            return
        }
        let temp=this.head
        for(let i=1;i<pos-1;i++){
            temp=temp.next
        }
        newNode.next=temp.next
        temp.next=newNode
        this.size++
    }
}
let obj=new LL()
obj.addLast(10)
obj.addLast(20)
obj.addLast(30)
obj.PrintLL()
obj.addAtPosition(4,5)
obj.PrintLL()
