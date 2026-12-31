class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        start = 0
        end = 0
    
        res = 0
        sum = 0
        while end < len(arr):
            sum+=arr[end]
            if end>=k:
                sum-=arr[start]
                start+=1
            end+=1
            if end-start==k and sum/k>=threshold:
                res+=1
            
        return res