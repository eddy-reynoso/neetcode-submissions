class HashTable {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.hashTable = {};
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    insert(key, value) {
        let shard = this.getShard(key, this.capacity);
        let curr = this.hashTable[shard];

        while (curr != null) {
            if (curr.key == key) {
                curr.value = value;
                return;
            }

            if (curr.next == null) {
                curr.next = new Node(key, value, null);
                this.handleSizeIncrease();
                return;
            }
            curr = curr.next;
        }

        this.hashTable[shard] = new Node(key, value, null);
        this.handleSizeIncrease();
    }

    handleSizeIncrease() {
        this.size++;
        if (this.getLoadFactor() >= 0.5) {
            this.resize();
        }
    }

    getLoadFactor() {
        return this.getSize() / this.getCapacity();
    }

    getShard(key, shardCount) {
        return key % shardCount;
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key) {
        let shard = this.getShard(key, this.capacity);

        let curr = this.hashTable[shard];

        while (curr != null) {
            if (curr.key == key) {
                return curr.value;
            }
            curr = curr.next;
        }
        return -1;
    }

    /**
     * @param {number} key
     * @returns {boolean}
     */
    remove(key) {
        let shard = this.getShard(key, this.capacity);
        let curr = this.hashTable[shard];

        let prev = null;
        while (curr != null) {
            if (curr.key == key) {
                if (prev == null) {
                    this.hashTable[shard] = curr.next;
                } else {
                    prev.next = curr.next;
                }
                curr.next = null;
                this.size--;
                return true;
            }

            prev = curr;
            curr = curr.next;
        }

        return false;
    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.size;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.capacity;
    }

    /**
     * @return {void}
     */
    resize() {
        this.capacity *= 2;
        let newHashTable = {};

        for (let list of Object.values(this.hashTable)) {
            let curr = list;
            while (curr != null) {
                let newShard = this.getShard(curr.key, this.capacity);

                let next=curr.next;
                curr.next = newHashTable[newShard];
                newHashTable[newShard] = curr;
                curr = next;
            }
        }

        this.hashTable = newHashTable;
    }
}

class Node {
    constructor(key, value, next) {
        this.key = key;
        this.value = value;
        this.next = next;
    }
}
