class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let buckets = Array(nums.length)
        let counts = {}
        for(let i = 0; i < nums.length; i++){
            let num = nums[i];
            let count = counts[num];
            if(count == null){
                counts[num] = 0
            }
            counts[num]++;
        }

        let numKeys = Object.keys(counts)
        for(let i = 0; i < numKeys.length; i++){
            let num = numKeys[i]
            let count = counts[num];
            if(buckets[count] == null){
                buckets[count] = []
            }
            buckets[count].push(num)
        }

        let result = []
        console.log({buckets})
        for(let i = buckets.length-1; i >=0; i--){
            if (buckets[i] == null){
                continue;
            }

            while(buckets[i].length>0){
                result.push(buckets[i].pop())
                k--
                if(k==0){
                    break
                }
            }
            if(k==0){
                return result;
            }
        }
    }
}
