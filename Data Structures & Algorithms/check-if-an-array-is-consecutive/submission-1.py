class Solution:
    def isConsecutive(self, nums: List[int]) -> bool:
        min_value = float("inf")
        max_value = float("-inf")

        num_set = set()
        for i in range(len(nums)):
            min_value = min(min_value, nums[i])
            max_value = max(max_value, nums[i])
            if nums[i] in num_set:
                return False 
            num_set.add(nums[i])

        for i in range(len(nums)):
            value = nums[i]

            if value != min_value and (value-1) not in num_set:
                return False
            if value != max_value and (value+1) not in num_set:
                return False


        return True
        