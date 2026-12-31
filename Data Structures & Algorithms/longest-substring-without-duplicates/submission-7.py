class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        start = 0
        end = 0
        max_length = 0
        char_set = set()

        while end<len(s):
            end_char = s[end]
            while end_char in char_set:
                char_set.remove(s[start])
                start+=1
            char_set.add(end_char)
            max_length = max(max_length, len(char_set))
            end+=1

        return max_length