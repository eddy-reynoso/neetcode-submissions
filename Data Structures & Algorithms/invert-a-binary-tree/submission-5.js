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
     * @return {TreeNode}
     */
    invertTree(root) {
        if(!root) return root;
        let leftBranch = root.left;
        let rightBranch = root.right;
        if(!leftBranch && !rightBranch) return root;

        /*if(!leftBranch) {
            root.left = rightBranch;
            this.invertTree(root.left)
            
        }
        if(!rightBranch){
            root.right = leftBranch;
            this.invertTree(root.right);
        }*/
        root.left = rightBranch;
        root.right = leftBranch;
        this.invertTree(leftBranch);
        this.invertTree(rightBranch);
        return root;
    }
}
