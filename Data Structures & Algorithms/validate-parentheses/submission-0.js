class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        let stack = []

        for(let i = 0; i< s.length;i++){
            let char = s.charAt(i)
            if(['(', '{', '['].includes(char)){
                stack.push(char)
            }
            if([')', '}', ']'].includes(char)){
                let poppedChar = stack.pop();
                if(char===")"&& poppedChar !== "("){
                    return false;
                } else if(char==="}"&& poppedChar !== "{"){
                     return false;
                } else if(char==="]"&& poppedChar !== "["){
                    return false
                }
            }

        }

        return stack.length===0;
    }
}
