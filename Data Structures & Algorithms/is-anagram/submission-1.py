class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s)!=len(t):
            return False

        s_map = {}
        for s_char in s:
            if s_char not in s_map:
                s_map[s_char] = 0
            s_map[s_char] +=1

        t_map = {}
        for t_char in t:
            if t_char not in t_map:
                t_map[t_char] = 0
            t_map[t_char] +=1

        for t_char in t:
            if t_char not in s_map or (t_char in s_map and s_map[t_char] != t_map[t_char]):
               return False
        return True
            
