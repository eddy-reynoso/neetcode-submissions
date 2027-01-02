class Solution:
    """
    - Total number of subarrays whose sum equals to k
    - Subarray is a contiguous non-empty sequence of elements within an array

    ([1], 1) -> 1
    ([1, 2], 3), -> 1
    [1, 3] 

    ([1, 1, 1, 2], 2) -> 2
    {1: 0, 2: 1, 3: 2, 4: 3}
    [1, 2, 3, 4]
    if k in map or nums[i]-k in map 


    [2, -1, 1, 2]
    {2: 0, -1: 1, 1: 2, 2: 3}

    [2, 1, 2, 4]
    {2: [0, 3], 1: [1], 4: [3]}
    
    [2, -1, 1]

    2-k=0


    [1, 2], k=3
    sum_to_index_map={1: 0, 3: 1}
    sums=[1,3]

    
    """
    def subarraySum(self, nums: List[int], k: int) -> int:
        count = 0
        
        sum_to_index_map = {}
        curr_sum = 0
        sums = []
        for i, num in enumerate(nums):
            curr_sum += num

            # 1. Does the total right here equal k?
            if curr_sum == k:
                count+=1
            # 2. Is curr_sum - k a marker you've already passed? How many times?
            if curr_sum-k in sum_to_index_map:
                count+=len(sum_to_index_map[curr_sum-k])

            if curr_sum not in sum_to_index_map:
                sum_to_index_map[curr_sum] = []
            sum_to_index_map[curr_sum].append(i)

        return count
        