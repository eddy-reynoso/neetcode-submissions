class Solution:
    def validPalindrome(self, s: str) -> bool:
        left = 0
        right = len(s)-1

        character_deleted = False
        while left<=right:
            left_char = s[left]
            right_char = s[right]

            if left_char == right_char:
                left+=1
                right-=1
            else:
                left_slice = s[left:right]
                right_slice = s[left+1: right+1]
                if left_slice != left_slice[::-1] and right_slice != right_slice[::-1]:
                    return False
                else:
                    return True
        return True
                