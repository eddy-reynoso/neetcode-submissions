class Solution:

    """
        [1,2,4,6]
        prod[48,24,12,8]
        left[1, 1, 2, 8]
       right[48, 24, 6, 1]
    """
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        prefix = []        
        suffix = []
        
        prefix_curr = 1
        suffix_curr = 1
        for i, n in enumerate(nums):
            prefix.append(prefix_curr)
            prefix_curr *=nums[i]

        for i in range(len(nums)-1, -1, -1):
            suffix.append(suffix_curr)
            suffix_curr*=nums[i]
        suffix.reverse()

        return [prefix[i]*suffix[i] for i in range(len(nums))]

