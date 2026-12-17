class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 0;
        let end = numbers.length-1;
        while(start<end){
            let startNum = numbers[start]
            let endNum = numbers[end]

            let sum = startNum+endNum;
            if(sum==target){
                return [start+1, end+1]
            } else if (sum>target){
                end--;
            } else{
                start++;
            }
        }
    }
}
