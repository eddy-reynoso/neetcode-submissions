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
    maxDepth(root) {
        if(root == null) return 0;

        let maxDepthLeft = 0;
        let maxDepthRight = 0;
        if(root.left) maxDepthLeft = this.maxDepth(root.left);
        if(root.right) maxDepthRight = this.maxDepth(root.right);

        return Math.max(maxDepthLeft, maxDepthRight) + 1;
    }
}
