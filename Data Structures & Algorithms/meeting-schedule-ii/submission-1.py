"""
Definition of Interval:
class Interval(object):
    def __init__(self, start, end):
        self.start = start
        self.end = end
"""
import heapq

class Solution:
    def minMeetingRooms(self, intervals: List[Interval]) -> int:
        events = []
        for interval in intervals:
            events.append({"value": interval.start, "points": +1})
            events.append({"value": interval.end, "points": -1})


        events.sort(key=lambda x: (x["value"], x["points"]))

        max_count =0
        count=0
        for e in events:
            count = count + e["points"]
            max_count = max(count, max_count)

        return max_count
        
