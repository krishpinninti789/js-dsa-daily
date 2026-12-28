// var myPow = function (x, n) {

//     function power(x, nn, ans) {

//         // Base case
//         if (nn === 0) {
//             return ans;
//         }

//         if (nn % 2 === 1) {
//             return power(x, nn - 1, ans * x);
//         }

//         return power(x * x, nn / 2, ans);
//     }

//     let nn = n;

//     if (nn < 0) {
//         nn = -nn;
//         return 1 / power(x, nn, 1);
//     }

//     return power(x, nn, 1);
// };

// console.log(myPow(2, 10))


// class Solution {
//     solve(index, brackets, total, result) {
//         let sum = 0
//         if (index === brackets.length) {
//             if (total === 0) {
//                 result.push(brackets.join(""))
//             }
//             return
//         }
//         if (total > Math.floor(brackets.length / 2)) {
//             return
//         }
//         else if (total < 0) {
//             return
//         }
//         else {
//             brackets[index] = "("
//             sum = total + 1
//             this.solve(index + 1, brackets, sum, result)
//             brackets[index] = ")"
//             sum = total - 1
//             this.solve(index + 1, brackets, sum, result)
//         }
//     }
//     generateParenthesis(n) {
//         //your code goes here
//         let brackets = new Array(n * 2).fill("")
//         let result = []
//         this.solve(0, brackets, 0, result)
//         return result
//     }
// }

// const sol = new Solution()
// console.log(sol.generateParenthesis(3))

// class Solution {
//     rev(stack, i, j) {
//         while (i < j) {
//             [stack[i], stack[j]] = [stack[j], stack[i]]
//             return this.rev(stack, i + 1, j - 1)
//         }
//         return stack
//     }
//     reverseStack(stack) {
//         // Your code goes here
//         let n = stack.length
//         return this.rev(stack, 0, n - 1)
//     }
// }

// const sol = new Solution()
// console.log(sol.reverseStack([2, 3, 5, 6, 7]))



// class Solution {
//     insertAtBottom(stack, element) {
//         if (stack.length === 0) {
//             stack.push(element)
//             return
//         }
//         let top = stack.pop()
//         this.insertAtBottom(stack, element)
//         stack.push(top)

//     }
//     reverseStack(stack) {
//         if (stack.length === 0) {
//             return
//         }
//         let top = stack.pop()
//         this.reverseStack(stack)
//         this.insertAtBottom(stack, top)
//         return stack
//     }
// }

// const sol = new Solution()
// console.log(sol.reverseStack([2, 3, 5, 6, 7]))

/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */

var find = function (result, nums, sum, target, ds, i) {
    if (sum === target) {
        result.push([...ds])
        return
    }
    if (i === nums.length || sum > target) return
    ds.push(nums[i])
    if (sum < target) {
        find(result, nums, sum + nums[i], target, ds, i)
    }
    ds.pop()
    find(result, nums, sum, target, ds, i + 1)

}

var combinationSum = function (candidates, target) {
    let result = []
    let ds = []
    find(result, candidates, 0, target, ds, 0)
    return result
};

console.log(combinationSum([2, 3, 4, 2], 7))


