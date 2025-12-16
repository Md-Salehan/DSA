class Node {
    constructor(data){
        this.data = data;
        this.next = null
    }
}

class SinglyLinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    
    isEmpty() {
        return this.length === 0;
    }
    
    append(data) {
        const newNode = new Node(data);
        if(this.isEmpty()){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.tail.next = newNode;
            this.tail = newNode
        }
        
        this.length++;
    }
    
    print(){
        let node = this.head;
        let str = ""
        while(node.next){
            str += node.data;
            str += " --> ";
            node = node.next
        }
        str += node.data+" --> null"
        console.log(str);
    }
}

const list = new SinglyLinkedList()

list.append(7)
list.append(8)
list.append(6)

list.print()