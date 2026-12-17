class TreeMap {
    constructor() {
        this.root = null;
    }

    /**
     * @param {number} key
     * @param {number} val
     * @returns {void}
     */
    insert(key, val) {
        if (this.root == null) {
            this.root = new TreeNode(key, val);
            return;
        }

        let curr = this.root;
        while (curr) {
            if (curr.key == key) {
                curr.val = val;
                return;
            }
            if (key < curr.key) {
                if(curr.left == null){ curr.left = new TreeNode(key, val, null, null); return;}
                curr = curr.left;
            } else {
                if(curr.right == null){ curr.right = new TreeNode(key, val, null, null); return;}
                curr = curr.right;
            }
        }
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key) {
        let curr = this.root;
        while (curr) {
            if (key === curr.key) {
                return curr.val;
            }
            curr = key < curr.key ? curr.left : curr.right;
        }

        return -1;
    }

    /**
     * @returns {number}
     */
    getMin() {
        if (this.root == null) {
            return -1;
        }
        let curr = this.root;
        let stack = [curr];
        while (stack.length > 0) {
            while (curr != null && curr.left != null) {
                curr = curr.left;
                stack.push(curr);
            }

            return stack.pop().val;
        }
    }

    /**
     * @returns {number}
     */
    getMax() {
        let curr = this.root;
        if (curr == null) {
            return -1;
        }

        let stack = [curr];

        while (stack.length > 0) {
            while (curr != null && curr.right != null) {
                curr = curr.right;
                stack.push(curr);
            }
            return stack.pop().val;
        }
    }

    /**
     * @param {number} key
     * @returns {void}
     */
remove(key) {
    let parent = null;
    let curr = this.root;

    // 1. Find the node and its parent
    while (curr != null && curr.key !== key) {
        parent = curr;
        curr = key < curr.key ? curr.left : curr.right;
    }
    if (curr == null) return; // key not found

    // 2. Two children: copy in the successor, then remove the successor instead
    if (curr.left != null && curr.right != null) {
        let succParent = curr;
        let succ = curr.right;
        while (succ.left != null) {
            succParent = succ;
            succ = succ.left;
        }
        curr.key = succ.key;
        curr.val = succ.val;

        parent = succParent;
        curr = succ; // succ has no left child, so it's an easy case below
    }

    // 3. Now curr has 0 or 1 child: splice it out
    const child = curr.left != null ? curr.left : curr.right;

    if (parent == null) {
        this.root = child;
    } else if (parent.left === curr) {
        parent.left = child;
    } else {
        parent.right = child;
    }
}

    /**
     * @returns {number[]}
     */
    getInorderKeys() {
        if (this.root == null) {
            return [];
        }

        let curr = this.root;
        let stack = [curr];
        let keys = [];

        while (stack.length > 0) {
            while (curr && curr.left != null) {
                curr = curr.left;
                stack.push(curr);
            }
            curr = stack.pop();
            keys.push(curr.key);

            if (curr.right != null) {
                curr = curr.right;
                stack.push(curr);
            } else {
                curr = null;
            }
        }

        return keys;
    }
}

class TreeNode {
    constructor(key, val, left, right) {
        this.key = key;
        this.val = val;
        this.left = left;
        this.right = right;
    }
}
