class NumArray:

    """
    [-2,0,3,-5,2,-1]
    [0,-2,-2,1,-4,-2]
    """
    def __init__(self, nums: List[int]):
        self.nums=nums
        self.sums = [0]
        for i in range(1, len(nums)):
            self.sums.append(self.sums[i-1]+self.nums[i-1])

    def sumRange(self, left: int, right: int) -> int:
        return self.nums[right]+ self.sums[right]-self.sums[left]
        


# Your NumArray object will be instantiated and called as such:
# obj = NumArray(nums)
# param_1 = obj.sumRange(left,right)