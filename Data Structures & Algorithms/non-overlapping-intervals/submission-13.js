class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals) {
        intervals.sort((a,b)=>a[0]-b[0])
        let result = [intervals[0]]
        

        let count = 0
        for(let i = 1; i < intervals.length; i++){
            let currentInterval = intervals[i]
            let last = result[result.length-1]

           if(currentInterval[0] < last[1]){
            count++
                last[1] = Math.min(last[1], currentInterval[1])
           } else {
            result.push(currentInterval)
           }
        }


        return intervals.length-result.length
    }
}
