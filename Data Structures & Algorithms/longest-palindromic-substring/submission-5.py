class Solution:
    def longestPalindrome(self, s: str) -> str:
        n = len(s)
        left = 0
        right = 0

        longest_palindrome = s[0]

        # Odd palindrome
        for start in range(n-2):
            left = start
            right = start+2
            longest_curr = ""
            while left>=0 and right <n:
                left_char = s[left]
                right_char = s[right]
                if left_char == right_char:
                    longest_curr = s[left:right+1]
                    left-=1
                    right+=1
                else: 
                    break
            if len(longest_curr) > len(longest_palindrome):
                longest_palindrome = longest_curr

        # Even palindrome
        for start in range(n-1):
            left = start
            right = start+1
            longest_curr = ""
            while left>=0 and right <n:
                left_char = s[left]
                right_char = s[right]
                if left_char == right_char:
                    longest_curr = s[left:right+1]
                    left-=1
                    right+=1
                else: 
                    break
            if len(longest_curr) > len(longest_palindrome):
                longest_palindrome = longest_curr

        return longest_palindrome