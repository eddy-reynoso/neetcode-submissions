class Solution:
    def moveZeroes(self, nums: List[int]) -> None:
        """
        Do not return anything, modify nums in-place instead.
        """
        read = 0
        write = 0
        n = len(nums)

        while read < n:
            if read == write:
                read+=1
                continue
            read_value = nums[read]
            write_value = nums[write]    

            if read_value == 0 and write_value == 0:
                read+=1
            elif write_value ==0:
                nums[read] = write_value
                nums[write] = read_value
            elif read_value == 0:
                read+=1
                write+=1
            else:
                write +=1
