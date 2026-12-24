class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        '''
        Remove all occurrences of val in-place
        Order of elements may be changed
        Return number of elements in nums which are not equal to val

        Set an end pointer that staerts at len(nums-1)
        Keep a counter that counts occurrences of val
        Iterate from beginning of list looking for val
        When val is found, swap values at curr and end if end != val. If end == val, decrement end_pointer
        '''
        end = len(nums)-1
        indexes = []
        for i, num in enumerate(nums):
            if num == val:
                indexes.append(i)

        if len(nums) == len(indexes):
            return 0

        print(indexes)
        print("end", end)
        for i, index in enumerate(indexes):
            print("Index", index,"nums[index]",  nums[index], "End", end, "Nums[end]", nums[end])
           
            print("END", end )
            while end > index and nums[end] == val :
                end = end -1

            print(end)
            nums[index] = nums[end]
            nums[end] = val
            print("Swapping ", index, end, nums)

        return len(nums)-len(indexes)