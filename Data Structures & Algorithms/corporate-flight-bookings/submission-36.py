class Solution:
    """
    first_flight_index
    last_flight_index
    seats taken on flight 
    """
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
            start, end = [],[]
            for booking in bookings:
                start.append((booking[0],booking[2]))
                end.append((booking[1],booking[2]))
        
            startP, endP = 0,0
            sumHelper = [0] * (n + 2)
            solution = [0] * (n + 2)
            while startP < len(start):
                if start[startP][0] <= end[endP][0]:
                    sumHelper[start[startP][0]] += start[startP][1]
                    startP += 1
                else:
                    sumHelper[end[endP][0]+1] -= end[endP][1]
                    endP += 1
            # Loop through rest of end
            while endP < len(end):
                sumHelper[end[endP][0]+1] -= end[endP][1]
                endP += 1
        
            for i in range(1,len(solution)-1):
                solution[i] = solution[i-1] + sumHelper[i]
            return solution[1:n+1]

