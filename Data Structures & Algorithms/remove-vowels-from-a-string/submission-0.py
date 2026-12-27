class Solution:
    def removeVowels(self, s: str) -> str:
        res_array = []
        for i, ch in enumerate(s):
            if not self.is_vowel(ch):
                res_array.extend(ch)
        return "".join(res_array)
    
    def is_vowel(self, ch):
        if ord(ch) in [97, 101, 105, 111, 117]:
            return True
        return False
