class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        start = 0
        end = 0
    
        res = 0
        curr_sum = 0
        while end < len(arr):
            curr_sum+=arr[end]
            if end>=k:
                curr_sum-=arr[start]
                start+=1
            end+=1
            if end-start==k and curr_sum/k>=threshold:
                res+=1
            
        return res