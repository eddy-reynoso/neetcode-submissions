class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        if (strs.length == 0) {
            return "";
        }
        let str = "";
        for (let i = 0; i < strs.length; i++) {
            let curr = strs[i];
            let length = curr.length;
            str += `#${length}#${curr}`;
        }

        console.log("encode", { str });
        return str;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if (str.length == 0) {
            return [];
        }

        let decodedArray = [];
        for (let i = 0; i < str.length - 1; i++) {
            for (let j = i + 1; j < str.length; j++) {
                let length = Number.parseInt(str.substring(i + 1, j));
                //console.log("!Number.isNaN(length)", !Number.isNaN(length))
                if (str[i] === "#" && str[j] === "#" && !Number.isNaN(length)) {
                    decodedArray.push(str.substring(j + 1, j + 1 + length));
                    i = j + length;
                    break;
                }
            }
        }

        /*for(let i = 0; i < encodedArray.length-1; i++){
            if(Number.parseInt(encodedArray[i]) && Number.parseInt(encodedArray[i]) == encodedArray[i+1].length){
               strs.push(encodedArray[i+1]) 
            } 
            if(Number.parseInt(encodedArray[i]) === 0){
                strs.push("")
            }
        }*/

        return decodedArray;
    }
}
