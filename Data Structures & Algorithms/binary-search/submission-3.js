class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let start = 0;
        let end = nums.length - 1;
        console.log({ start, end });

        while (start <= end) {
            let mid = Math.floor((end + start) / 2);
            let midValue = nums[mid];
            console.log({ mid, midValue });

            if (midValue == target) {
                return mid;
            } else if (midValue < target) {
                start = mid+1;
            } else {
                end = mid-1;
            }
        }

        return -1;
    }
}
