class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals) {
        intervals.sort((a,b)=>a[0]-b[0])
        let prevEnd = intervals[0][1]
        

        let count = 0
        for(let i = 1; i < intervals.length; i++){
            let currentInterval = intervals[i]
            let currStart = currentInterval[0]
            let currEnd = currentInterval[1]

           if(currStart >= prevEnd){
                prevEnd = currEnd
           } else {
            count++
            prevEnd = Math.min(currEnd, prevEnd)
           }
        }


        return count
    }
}
