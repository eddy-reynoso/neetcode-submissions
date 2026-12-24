class Solution:
    def getConcatenation(self, nums: List[int]) -> List[int]:
        '''
        ans  of length 2n
        ans[i] = nums[i]
        ans[i+n] = nums[i]

        '''

        return [*nums, *nums]