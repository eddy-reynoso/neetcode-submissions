class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    /**
     * @param {number} index
     * @return {number}
     */

    get(index) {
        if (!this.head || index>=this.size) {
            return -1;
        }
        let tracker = index;
        let currNode = this.head;
        while (tracker > 0) {
            if (!currNode) return -1
            currNode = currNode.next;
            tracker--;
        }

        return currNode.val;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        let currentHead = this.head;
        this.size++;
        this.head = { val: val, next: currentHead };
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        let currentNode = this.head;
        if (!currentNode) {
            this.insertHead(val);
            return;
        }

        while (currentNode.next != null) {
            currentNode = currentNode.next;
        }
        currentNode.next = {
            val: val,
        };
        this.size++;
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        let tracker = index;
        let currentNode = this.head;
        console.log("values", this.getValues())
        if(index >= this.size){ return false;}
        if (currentNode == null) {
            return false;
        }
        if (currentNode.next == null) {
            if (index == 0) {
                this.head = null;
                this.size--;
                return true;
            }
            return false;
        }

        if(index == 0){
            this.head = currentNode.next;
            this.size--;
            currentNode = null;
            return true;
        }

        // a -> b -> c -> d
        let previousNode = null;
        while (tracker > 0) {
            previousNode = currentNode;
            
            tracker--;
                        currentNode = currentNode.next;

            if (tracker == 0) {
                previousNode.next = currentNode.next;
                this.size--;
                return true;
            }
            
        }
        console.log("values 2", this.getValues())

        return false;
    }

    /**
     * @return {number[]}
     */
    getValues() {
        let values = [];
        let currNode = this.head;

        while (currNode != null) {
            values.push(currNode.val);
            currNode = currNode.next;
        }
        return values;
    }
}


/*
H(1)->1
H(2)-> 21
T(3)-> 213
T(4)->2134
H(5)->52134
G(0)-> 5
G(2)-> 1
G(4) ->4
R(2)->  5234
R(0)->  234
*/

