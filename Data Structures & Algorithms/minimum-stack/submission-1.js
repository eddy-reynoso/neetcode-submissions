class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        let min = val;
        if(this.getMin() != Number.MIN_VALUE){
            min = Math.min(min, this.getMin());
        }
        this.stack.push(new StackNode(val, min))
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        if(this.stack.length===0){
            return 0;
        }
        return this.stack[this.stack.length-1].val;
    }

    /**
     * @return {number}
     */
    getMin() {
        if(this.stack.length===0){
            return Number.MIN_VALUE;
        }
        return this.stack[this.stack.length-1].min;
    }
}

class StackNode{
    constructor(val, min){
        this.val = val;
        this.min = min;
    }
}
