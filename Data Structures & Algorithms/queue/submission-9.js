class MyDeque {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    /**
     * @return {boolean}
     */
    isEmpty() {
        return this.head == null && this.tail == null;
    }

    /**
     * @param {number} value
     */
    append(value) {

        let currentHead = this.head;
        let currentTail = this.tail;
        if(currentHead == null && currentTail == null){
            const newNode = {value, previous: null, next: null}
            this.head = newNode;
            this.tail = newNode;
                return;
        }

       

        const newNode = {value, previous: currentTail}
        currentTail.next = newNode;
this.tail = newNode;
       
    }

    /**
     * @param {number} value
     * @return {void}
     */
    appendleft(value) {
        let currentHead = this.head;
        let currentTail = this.tail;
        if(currentHead == null && currentTail == null){
            const newNode = {value, previous: null, next: null}
            this.head = newNode;
            this.tail = newNode;
            return;
        }

        const newNode = {value, next: currentHead}
        currentHead.previous = newNode;
        this.head = newNode;
        if (currentHead == null){
            this.tail = newNode;
        }
    }

    /**
     * @return {number}
     */
    pop() {

        let currentHead = this.head;
        let currentTail = this.tail;
        if(currentTail == null){
            return -1;
        }
        if (currentTail.previous == null) {
            this.head = null;
            this.tail = null;
            return currentTail.value;
        }

        let previous = currentTail.previous;
        currentTail.previous = null;
        previous.next = null;

        this.tail = previous;
        return currentTail.value;
    }

    /**
     * @return {number}
     */
    popleft() {

        let currentHead = this.head;
        let currentTail = this.tail;
        if(currentHead == null){
            return -1;
        }
        if(currentHead.next == null){
            this.head = null;
            this.tail = null;
            return currentHead.value;
        }

        let next = currentHead.next;
        currentHead.next = null;
        next.previous = null;

        this.head = next;
        return currentHead.value;

    }
}
