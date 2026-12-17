/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root) {
        return this.diameterOfBinaryTreeHelper(root).maxDiameter;
    }

    diameterOfBinaryTreeHelper(root) {
        if (!root) return { maxDepth: 0, maxDiameter: 0 };

        let left = this.diameterOfBinaryTreeHelper(root.left);
        let right = this.diameterOfBinaryTreeHelper(root.right);
        console.log({root, left, right})


        return {
            maxDiameter: Math.max(left.maxDiameter, right.maxDiameter, left.maxDepth+right.maxDepth),
            maxDepth: Math.max(left.maxDepth, right.maxDepth)+1,
        };
    }

    /*
    maxDepth:
    maxDiameter:  
    */
}
