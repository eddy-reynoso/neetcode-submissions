class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        """
        Do not return anything, modify nums1 in-place instead.
        """
        write = len(nums1) -1
        m -=1
        n-=1
        while write >=0 and m >=0 and n>=0:
            nums1_value = nums1[m]
            nums2_value = nums2[n] 
            if nums1_value > nums2_value:
                nums1[write] = nums1_value
                m-=1
            else:
                nums1[write] = nums2_value
                n-=1
            write-=1
        
        while m>=0:
            nums1[write] = nums1[m]
            write -=1
            m-=1
        while n>=0:
            nums1[write] = nums2[n]
            write -=1
            n-=1
