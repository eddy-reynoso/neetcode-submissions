class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        let startOverlap = -1
        let endOverlap = -1

        let newStart = newInterval[0]
        let newEnd = newInterval[1]

        let mergedIntervalStart = -1
        let mergedIntervalEnd = -1

        let result = []
        for(let i = 0; i < intervals.length; i++){
            let currentInterval = intervals[i];
            let currentStart = intervals[i][0];
            let currentEnd = intervals[i][1];

            if(newEnd < currentStart){
result.push([newStart, newEnd])
                return [...result, ...intervals.slice(i)]
            } else if(newStart>currentEnd){
                result.push(currentInterval)
            } else{
                newStart= Math.min(newStart, currentStart)
                newEnd = Math.max(newEnd, currentEnd)
            }
           
        }
        result.push([newStart, newEnd])

        return result
    }


}
