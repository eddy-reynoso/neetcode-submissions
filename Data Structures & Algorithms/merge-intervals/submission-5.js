class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        if(intervals.length==1){
            return intervals
        }
        intervals.sort((a, b) => a[0] - b[0]);

        let result = [];
        for (let i = 1; i < intervals.length; i++) {
            let previousInterval = intervals[i - 1];
            let currentInterval = intervals[i];

            let currentStart = currentInterval[0];
            let currentEnd = currentInterval[1];

            let previousStart = previousInterval[0];
            let previousEnd = previousInterval[1];

            if (currentStart <= previousEnd) {
                currentStart =Math.min(currentStart, previousStart)
                currentEnd = Math.max(currentEnd, previousEnd)
                intervals[i] = [
                    currentStart,
                    currentEnd,
                ];
            } else {
                result.push([previousStart, previousEnd]);
            }
            
            if(i == intervals.length-1){
                  result.push([currentStart, currentEnd]);
            }
        }


        return result;
    }
}
