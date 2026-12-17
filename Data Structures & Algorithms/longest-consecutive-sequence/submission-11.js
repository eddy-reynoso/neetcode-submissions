class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if(nums.length ==0){
            return 0
        }
        let indexMap = {};
        let min = Number.MAX_VALUE;
        let max = Number.MIN_VALUE;
        for (let i = 0; i < nums.length; i++) {
            if (indexMap[nums[i]] == null) {
                indexMap[nums[i]] = i;
            }
            min = Math.min(nums[i], min);
            max = Math.max(nums[i], max);
        }
        let longest = 0;

        for (let i = 0; i <= nums.length; i++) {
            let currentValue = nums[i];


            let currentSequence = 1;
            let nextValue = currentValue + 1;
            let nextValueIndex = indexMap[nextValue];
            if(indexMap[nums[i]-1]==null){
            while ( nextValueIndex != null) {
                currentSequence++;

                currentValue = nextValue;
                nextValue = currentValue + 1;
                nextValueIndex = indexMap[nextValue];
               
            }
            }
            longest = Math.max(longest, currentSequence);
        }

        // Start index1 0
        // Start index2 at minIndex
        // If next value exists in map, index 2 goes to nextIndex

        return longest;
    }
}
