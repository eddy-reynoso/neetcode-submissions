class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.linkedList = new LinkedList();
        this.map = {}; //key -> node
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        let currentNode = this.map[key];

        if (currentNode == null) {
            return -1;
        }

        const currentValue = currentNode.value;

        this.linkedList.removeNode(currentNode);
        
        this.map[key]= this.linkedList.addHead(currentNode.key, currentNode.value);
        return currentValue;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        let currentNode = this.map[key];
        if (currentNode != null) {
            this.linkedList.removeNode(currentNode);
            
            this.map[key] = this.linkedList.addHead(key, value);
            return;
        }

        if (this.size >= this.capacity) {
            let tailKey = this.linkedList.removeTail();
            delete this.map[tailKey]
            this.size--;
        }
                    this.map[key] = this.linkedList.addHead(key, value);
        this.size++;


    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    addHead(key, value) {
        let newNode = new Node(key, value, null, null);
        let currentHead = this.head;
        if (currentHead != null) {
             currentHead.previous = newNode;
            newNode.next = currentHead;
        } else{
            this.tail = newNode;
        }
        this.head = newNode;
        return newNode;
    }

    removeTail() {
        let currentTail = this.tail;
        if (currentTail == null) {
            return null;
        }
        if (currentTail.previous == null) {
    this.head = null;
    this.tail = null;
    return currentTail.key;
}

        let previous = currentTail.previous;
        previous.next = null;
        currentTail.previous = null;

        this.tail = previous;
        return currentTail.key;
    }

    removeNode(node) {
        let previousNode = node.previous;
        let nextNode = node.next;

        if (previousNode == null && nextNode == null) {
            this.head = null;
            this.tail = null;
        } else if (previousNode == null) {
            nextNode.previous = null;
            node.next = null;
            this.head = nextNode;
        } else if (nextNode == null) {
            previousNode.next = null;
            node.previous = null;
            this.tail = previousNode;
        } else {
            previousNode.next = nextNode;
            nextNode.previous = previousNode;
        }
    }
}

class Node {
    constructor(key, value, next, previous) {
        this.key = key;
        this.value = value;
        this.next = next;
        this.previous = previous;
    }
}
