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

// class Solution {
//     countSubstrings(s) {
//         let count = 0
//         let n = s.length
//         for (let i = 0; i < n; i++) {
//             let oddCount = 0
//             let freq = new Array(10).fill(0)
//             for (let j = i; j < n; j++) {
//                 let index = s.charCodeAt(j) - 97;
//                 if (freq[index] % 2 === 1) {
//                     oddCount--;
//                 } else {
//                     oddCount++;
//                 }
//                 freq[index]++;
//                 if (oddCount <= 1) {
//                     count++
//                 }
//             }
//         }

//         return count;
//     }
// }



// class Solution {
//     countSubstrings(s) {
//         let count = 0;
//         let mask = 0;
//         let map = new Map();

//         // Empty prefix
//         map.set(0, 1);

//         for (let i = 0; i < s.length; i++) {
//             let index = s.charCodeAt(i) - 97;

//             // Toggle the current character's parity
//             mask ^= (1 << index);

//             // Case 1: Zero odd-frequency characters
//             count += map.get(mask) || 0;

//             // Case 2: Exactly one odd-frequency character
//             for (let k = 0; k < 10; k++) {
//                 let target = mask ^ (1 << k);
//                 count += map.get(target) || 0;
//             }

//             // Store current prefix mask
//             map.set(mask, (map.get(mask) || 0) + 1);
//         }

//         return count;
//     }
// }


// const sol = new Solution()
// console.log(sol.countSubstrings("aba"))


// class Solution {
//     expandAroundCenter(s, left, right) {
//         while (
//             left >= 0 &&
//             right < s.length &&
//             s[left] === s[right]
//         ) {
//             left--;
//             right++;
//         }

//         return s.slice(left + 1, right);
//     }
//     longestPalindrome(s) {
//         // Your code goes here
//         let maxLengthString = ""
//         let maxLength = 0
//         for (let i = 0; i < s.length; i++) {
//             const odd = this.expandAroundCenter(s, i, i)
//             const even = this.expandAroundCenter(s, i, i + 1)
//             if (odd.length > maxLength) {
//                 maxLength = odd.length
//                 maxLengthString = odd
//             }
//             if (even.length > maxLength) {
//                 maxLength = even.length;
//                 maxLengthString = even;
//             }
//         }
//         return maxLengthString
//     }
// }

// const sol = new Solution()
// console.log(sol.longestPalindrome("babad"))


// class Solution {
//     getBeauty(s) {
//         const map = new Map()
//         let maxCharFreq = 0
//         let minCharFreq = Infinity
//         for (let char of s) {
//             map.set(char, (map.get(char) || 0) + 1)
//         }
//         for (let freq of map.values()) {
//             maxCharFreq = Math.max(maxCharFreq, freq);
//             minCharFreq = Math.min(minCharFreq, freq);
//         }
//         return maxCharFreq - minCharFreq
//     }
//     beautySum(s) {
//         let n = s.length
//         let beauty = 0
//         // Your code goes here
//         for (let i = 0; i < n; i++) {
//             for (let j = i; j < n; j++) {
//                 beauty += this.getBeauty(s.slice(i, j + 1))
//             }
//         }
//         return beauty
//     }
// }

class Solution {
    beautySum(s) {
        let n = s.length
        let beauty = 0
        // Your code goes here
        for (let i = 0; i < n; i++) {
            let freq = new Array(26).fill(0);
            for (let j = i; j < n; j++) {
                let index = s.charCodeAt(j) - 97
                freq[index]++
                let maxFreq = 0;
                let minFreq = Infinity;

                for (let count of freq) {
                    if (count > 0) {
                        maxFreq = Math.max(maxFreq, count);
                        minFreq = Math.min(minFreq, count);
                    }
                }
                beauty += maxFreq - minFreq
            }
        }
        return beauty
    }
}

const sol = new Solution()
console.log(sol.beautySum("xyx"))