/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        intervals.sort((a,b)=>{
            if(a.start<b.start){
                return -1
            }
            if (a.end<b.end){
                return -1
            }
            return 1;
        })


        for(let i = 0; i < intervals.length-1;i++){
            let curr = intervals[i];
            let currStart = curr.start;
            let currEnd = curr.end;


            let next = intervals[i+1]
            let nextStart = next.start;
            let nextEnd = next.end;

            if(nextStart<currEnd){
                return false;
            }
        }

        return true;
    }
}
