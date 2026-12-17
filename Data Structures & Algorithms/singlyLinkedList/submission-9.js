class LinkedList {
    array;
    size=-1;
    constructor() {
        this.array = [];
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        if(index > this.size){ return -1;}
        return this.array[index];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        this.array.unshift(val);
        this.size++;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        this.array.push(val);
        this.size++;
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        if(index>this.size) { return false}
        for(let i = index; i < this.size; i++){
            this.array[i] = this.array[i+1];
        }
        this.array.pop();
        this.size--;
        return true;
    }

    /**
     * @return {number[]}
     */
    getValues() {return this.array}
}
