class Solution:
    """
    n flights numbered 1 to n

    booking[i] 
    - Each list element is a list of 3 integers
    - First list element is first_i
    - Second list element is last_i
    - Third list element is seats_i
    answer[i] is how many seats are booked in total
    """
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
        answer = [0]*n
        starts = [0]*n
        ends =   [0]*n

        """
        [10,45,0,0,0]
        [0,-10,-20,0,0]
        [10, 55, 45, 25, 25]
        """
        for b in bookings:
            first = b[0]
            last = b[1]
            starts[first-1] += b[2]
            if last <len(ends):
                ends[last-1] +=b[2]*-1  
        for i,a in enumerate(answer):
            answer[i] = starts[i] 
            
            if i>0:
                answer[i]+=answer[i-1]
                answer[i]+=ends[i-1]
        return answer

        
