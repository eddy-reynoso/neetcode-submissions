class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
  
     if (s.length == 0) {
    return 0;
  }
  let longestSubstring = 1;

  let start = 0;
  let end = 0;

  let countMap = {};
  while (end < s.length) {
    let startCharacter = s.charAt(start);

    let currentCharacter = s.charAt(end);
    if (countMap[currentCharacter] == null) {
      countMap[currentCharacter] = 0;
    }
    countMap[currentCharacter]++;

    if (countMap[currentCharacter] > 1) {
      while (countMap[currentCharacter] > 1 && start < end) {
        countMap[s.charAt(start)]--; // was: countMap[startCharacter]--
        start++;
      }
    }
    longestSubstring = Math.max(longestSubstring, end - start + 1);

    end++;
  }

  return longestSubstring;
    }
}
