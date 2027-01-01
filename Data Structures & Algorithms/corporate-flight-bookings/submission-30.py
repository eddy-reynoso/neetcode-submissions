class Solution:
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
        changes = [0] * (n+1) 

        for first, last, seats in bookings:
            changes[first-1]+=seats # seats start at this flight
            changes[last] -= seats # and stop at the flight after last


        answer = []
        curr = 0
        for i in range(n):
            curr+= changes[i]
            answer.append(curr)
        return answer