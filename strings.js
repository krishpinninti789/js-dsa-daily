class Solution {
    removeOuterParentheses(s) {
        // Your code goes here
        let count = 0
        let result = ""
        for (let ch of s) {
            if (ch === "(") {
                count++
                if (count > 1) {
                    result += ch
                }
            }
            else {
                count--
                if (count > 0) {
                    result += ch
                }
            }
        }
        return result

    }
}

const sol = new Solution()
console.log(sol.removeOuterParentheses("()(()())(())"))