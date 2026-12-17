class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const anagramMap = {}


        for (let i = 0; i < strs.length; i++){
            const currentString = strs[i];
            let sorted = currentString.split("").sort().join()
            if(anagramMap[sorted] == null){
                anagramMap[sorted] = []
            }
            anagramMap[sorted].push(currentString)
        }

        return Object.values(anagramMap)
    }
}
