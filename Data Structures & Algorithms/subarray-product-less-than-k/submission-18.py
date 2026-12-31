class Solution:
    def numSubarrayProductLessThanK(self, nums: List[int], k: int) -> int:
        if k <= 1:                  # no product of positive numbers is below 1
            return 0


        start = 0
        end = 0
        count = 0
        current_product = 1

        while end < len(nums):
            current_product *= nums[end]
            while current_product >=k:
                current_product //= nums[start]
                start+=1

            count+=end-start+1
            end+=1
        return count

