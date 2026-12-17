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

        const result = [intervals[0]];
        for (let i = 1; i < intervals.length; i++) {
            const last = result[result.length - 1];
            let currentInterval = intervals[i];

            let currentStart = currentInterval[0];
            let currentEnd = currentInterval[1];


            if (currentStart <= last[1]) {
               last[1] = Math.max(last[1], currentEnd)
            } else {
                result.push(currentInterval);
            }
        
        }


        return result;
    }
}
