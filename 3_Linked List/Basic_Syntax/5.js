// Q DELETE LAST
function Node(data){
    this.data=data
    this.next=null
}

function LL(){
    this.head=null
    this.size=0


     this.addFirst=function(val){
        this.size++
        let newNode=new Node(val)
        if(this.head==null){
            this.head=newNode
            return
        }
        newNode.next=this.head
        this.head=newNode
    }
     this.DeleteLast=function(){
        if(this.head==null){
            console.log("Empty Linked List");
            return
        }
        if(this.head.next==null){
            this.head=null
            return
        }
        let temp=this.head
        while(temp.next.next != null){
            temp=temp.next
        }
        temp.next=null
        temp.size--
        // console.log(temp);
        
    }
    this.printLL=function(){
        let temp=this.head
        while(temp !=null){
            process.stdout.write(temp.data + "->")
            temp=temp.next
        }
        console.log(null);
        
    }
}

let obj=new LL()
obj.addFirst(10)

obj.printLL()
obj.DeleteLast()
obj.printLL()
