class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        longest = []

        for i, golden_char in enumerate(strs[0]):
            for j in range (1, len(strs)):
                if i>=len(strs[j]) or golden_char != strs[j][i]:
                    return "".join(longest)
            longest.append(golden_char)
    
        return "".join(longest)
        