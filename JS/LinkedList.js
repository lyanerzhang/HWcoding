// 链表

function Node(element) {
    this.element = element;
    this.next = null;
}
function LLlist() {
    this.head = new Node('head');
    this.find = find;
    this.insert = insert;
    this.remove = remove;
    this.display = display;
}

function find(item){
    let curNode = this.head
    while(curNode.element != item){
        curNode = curNode.next
    }
    return curNode
}

function findPrevious(item) {
    let curNode = this.head
    while(curNode.next && curNode.next.element !== item) {
        curNode = curNode.next
    }
    return curNode
}

function insert(newElement, item){
    let newNode = new Node(newElement)
    let current = this.find(item)
    newNode.next = current.next
    current.next = newNode
}

function remove(item) {
    let prevNode = this.findPrevious(item)
    if (prevNode.next) {
        prevNode.next = prevNode.next.next
    }
}