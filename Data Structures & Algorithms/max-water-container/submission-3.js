class Solution {

    /**
     *  s                              e
     * [1,7,2,5,12,3,500,500,7,8,4,7,3,6]
     *  s=0
     *  e=13
     *  min=1
     *  a=13
     * 
     */
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let start = 0;
        let end = heights.length - 1;
        let maxAmount = 0;

        while (start < end) {
            let startValue = heights[start];
            let endValue = heights[end];
            let indexDifference = end-start;
            let minValue = Math.min(startValue, endValue)

            let amount =  minValue * indexDifference
            maxAmount = Math.max(amount, maxAmount)

            if(startValue<endValue){
                start++
            } else{
                end--
            }

            
        }

        return maxAmount;
    }
}
