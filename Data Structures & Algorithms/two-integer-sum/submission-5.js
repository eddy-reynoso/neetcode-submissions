class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numMap = {}
        for(let i=0; i < nums.length; i++){
            const difference = target - nums[i];


            if(numMap[difference]!=null){
                return [i, numMap[difference]]
            }
            numMap[nums[i]] = i;
        }

    }
}
