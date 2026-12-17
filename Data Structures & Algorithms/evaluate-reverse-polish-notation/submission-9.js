class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = [];

        let operators = ["+", "-", "*", "/"];

        for (let i = 0; i < tokens.length; i++) {
            let currentCharacter = tokens[i];
            if (operators.includes(currentCharacter)) {
                let second = stack.pop();
                let first = stack.pop();
                let answer = this.performOperation(first, second, currentCharacter);
                stack.push(Number.parseInt(answer));
            } else{
                stack.push(Number.parseInt(currentCharacter))
            }
        }

        return stack.pop()
    }

    performOperation(first, second, operation) {
        if (operation == "+") {
            return Number.parseInt(first) + Number.parseInt(second);
        } else if (operation == "-") {
            return Number.parseInt(first) - Number.parseInt(second);
        } else if (operation == "*") {
            return Number.parseInt(first) * Number.parseInt(second);
        } else {
            return Number.parseInt(first) / Number.parseInt(second);
        }
    }
}
