class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let prefix = Array(nums.length);
        let postfix = Array(nums.length);
        let result = Array(nums.length);
        for (let i = 0; i < nums.length; i++) {
            prefix[i] = 1;
            postfix[i] = 1;
        }

        for (let i = 1; i < nums.length; i++) {
            prefix[i] = prefix[i - 1] * nums[i - 1];
        }
        for (let j = nums.length - 2; j >= 0; j--) {
            postfix[j] = postfix[j+1] * nums[j+1]
        }
        
        for(let i = 0; i < nums.length; i++){
            result[i] = prefix[i]*postfix[i];
        }

        return result;
    }
}
