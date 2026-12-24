class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        max_consecutive = 0
        consecutive = 0
        for i in range(len(nums)):
            num = nums[i]
            if num == 1:
                consecutive+=1
            if num == 0:
                max_consecutive = max(max_consecutive, consecutive)
                consecutive = 0
        max_consecutive = max(max_consecutive, consecutive)

        return max_consecutive