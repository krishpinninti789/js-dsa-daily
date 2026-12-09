// class Solution {
//     removeOuterParentheses(s) {
//         // Your code goes here
//         let count = 0
//         let result = ""
//         for (let ch of s) {
//             if (ch === "(") {
//                 count++
//                 if (count > 1) {
//                     result += ch
//                 }
//             }
//             else {
//                 count--
//                 if (count > 0) {
//                     result += ch
//                 }
//             }
//         }
//         return result

//     }
// }

// const sol = new Solution()
// console.log(sol.removeOuterParentheses("()(()())(())"))

class Solution {
    maxDepth(s) {
        // Your code goes here
        let cd = 0
        let md = 0
        for (let ch of s) {
            if (ch === "(") {
                cd++
                if (cd > md) {
                    md = cd
                }
            }
            else if (ch === ")") {
                cd--
            }
        }
        return md
    }
}

const sol = new Solution()
console.log(sol.maxDepth("(1+(2*3)+((8)/4))+1"))