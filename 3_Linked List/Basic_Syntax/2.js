 // Q -> Insert at first from head
 
 class Node {
  constructor(data, next = null) {
    this.data=data,
    this.next=next
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }
  addfirst(val) {
    this.size++;
    let newNode = new Node(val);
    if (this.head == null) {
      this.head = newNode;
      return;
    }
    newNode.next = this.head;
    this.head = newNode;
  }

  PrintLinkedList(head) {
    if (head == null) {
      console.log("Empty linked list");
      return;
    }
    let temp=head
    while (temp != null) {
      process.stdout.write(temp.data + "->");
      temp = temp.next;
    }
    console.log("null");
  }
}
let list = new LinkedList();
console.log(list);
list.PrintLinkedList(list.head);
list.addfirst(30);
list.PrintLinkedList(list.head);

list.addfirst(40);
list.PrintLinkedList(list.head);

list.addfirst(50);
list.PrintLinkedList(list.head);

