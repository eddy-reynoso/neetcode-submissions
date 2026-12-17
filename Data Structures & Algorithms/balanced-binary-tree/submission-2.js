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

    constructor(){
     
    }

    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root) {
 return this.isBalancedHelper(root).isBalanced
    }

    // Returns {isBalanced, height}
    isBalancedHelper(root){
        if(!root) return {isBalanced: true, height: 0}


        let leftResult = this.isBalancedHelper(root.left);
        let rightResult = this.isBalancedHelper(root.right);

        let isBalanced = leftResult.isBalanced == true && rightResult.isBalanced == true && ( Math.abs(leftResult.height-rightResult.height) <=1)
        if(!isBalanced){
            return {isBalanced: false, height: -1}
        }

        let height = Math.max(leftResult.height, rightResult.height) +1;
            return {isBalanced: true, height}
    }

 
}
