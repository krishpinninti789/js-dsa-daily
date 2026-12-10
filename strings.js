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

// class Solution {
//     maxDepth(s) {
//         // Your code goes here
//         let cd = 0
//         let md = 0
//         for (let ch of s) {
//             if (ch === "(") {
//                 cd++
//                 if (cd > md) {
//                     md = cd
//                 }
//             }
//             else if (ch === ")") {
//                 cd--
//             }
//         }
//         return md
//     }
// }

// const sol = new Solution()
// console.log(sol.maxDepth("(1+(2*3)+((8)/4))+1"))


// class Solution {
//     romanToInt(s) {
//         // Your code goes here
//         const map = new Map(Object.entries({
//             I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000
//         }));
//         let result = 0
//         for (let i = 0; i < s.length; i++) {
//             const value1 = map.get(s[i])
//             const value2 = map.get(s[i + 1])
//             if (value1 < value2) {
//                 result -= value1
//             }
//             else {
//                 result += value1
//             }
//         }

//         return result
//     }
// }

// const sol = new Solution()
// console.log(sol.romanToInt("CCCI"))

class Solution {
    countSubstrings(s) {
        let count = 0
        let strings = []
        let n = s.length
        for (let i = 0; i < n; i++) {
            let freq = new Array(10).fill(0)
            for (let j = i; j < n; j++) {
                let index = s.charCodeAt(j) - 97;
                freq[index]++
                let oddCount = 0
                for (let k = 0; k < 10; k++) {
                    if (freq[k] % 2 !== 0) {
                        oddCount++
                    }
                }
                if (oddCount <= 1) {
                    count++
                }
            }
        }

        return count;
    }
}

const sol = new Solution()
console.log(sol.countSubstrings("aba"))