class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
       

        let a = s.toLowerCase().split("")
        console.log("A", a)
         let start = 0;
        let end = a.length-1;

        
        while(start<end){
            let startCharacter = a[start].toLowerCase();
            let endCharacter = a[end].toLowerCase();

            let startCharacterIsLeter = isLetter(startCharacter.charCodeAt(0))
            console.log("startCharacterIsLeter", startCharacterIsLeter)
            if(startCharacter === ' ' || !startCharacterIsLeter){
                start++;
                continue
            } 

            let endCharacterIsLeter = isLetter(endCharacter.charCodeAt(0))

            if(endCharacter === ' '|| !endCharacterIsLeter){
                end--;
                continue
            }

            if (startCharacter !== endCharacter){
                return false;
            }
            start++;
            end--;
        }

        return true
    }

    
}

const isLetter = (n )=> (n >= 65 && n < 91) || (n >= 97 && n < 123) || (n > 47 && n< 58) 
