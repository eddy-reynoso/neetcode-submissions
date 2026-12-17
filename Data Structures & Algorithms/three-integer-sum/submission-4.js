class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let numToIndexes = {};

        nums.sort()
        for (let i = 0; i < nums.length; i++) {
            let curr = nums[i];
            if (numToIndexes[curr] == null) {
                numToIndexes[curr] = [];
            }
            numToIndexes[curr].push(i);
        }

        let result = [];
        let keySet = new Set();
        for (let i = 0; i < nums.length - 1; i++) {
            for (let j = i + 1; j < nums.length; j++) {

                if (i === j) continue;
                let numA = nums[i];
                let numB = nums[j];
                let target = (numA + numB) * -1;

                let targetIndexes = numToIndexes[target];
                if (targetIndexes == null) {
                    continue;
                }
                    if (targetIndexes[targetIndexes.length-1] > j) {
                        let keyString = `${numA}, ${numB}, ${target}`;

                        if (!keySet.has(keyString)) {
                            result.push([numA, numB, target]);
                            keySet.add(keyString);
                        }
                    }
            }
        }
        return result;
    }
}
