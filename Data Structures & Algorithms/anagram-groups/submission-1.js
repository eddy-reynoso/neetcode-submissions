class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const hashTable = new Map();


        for (let i = 0; i < strs.length; i++){
            const currentString = strs[i];
            let sorted = currentString.split("").sort().join()
            if(!hashTable.get(sorted)){
                hashTable.set(sorted,  [currentString])
            } else{
            hashTable.set(sorted, [...hashTable.get(sorted), currentString])
            }
        }

        return Array.from(hashTable.values())
    }
}
