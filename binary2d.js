// class Solution {
//     lowerBound(nums, x) {
//         return this.recursive(nums, 0, nums.length - 1, x, nums.length)
//     }
//     recursive(nums, low, high, x, ans) {
//         if (low > high) return ans
//         let mid = Math.floor((low + high) / 2)
//         if (nums[mid] >= x) {
//             ans = mid
//             return this.recursive(nums, low, mid - 1, x, ans)
//         }
//         else {
//             return this.recursive(nums, mid + 1, high, x, ans)
//         }
//     }
//     rowWithMax1s(mat) {
//         let max = 0
//         let idx = -1
//         for (let i = 0; i < mat.length; i++) {
//             let m = mat[i].length
//             let cnt = m - this.lowerBound(mat[i], 1)
//             if (cnt > max) {
//                 max = cnt
//                 idx = i
//             }
//         }
//         return idx
//     }
// }

// const sol = new Solution()
// console.log(sol.rowWithMax1s([[1, 1, 1], [1, 1, 1, 0, 0, 1], [0, 0, 0]]))


// class Solution {
//     searchMatrix(mat, target) {
//         let low = 0
//         let n = mat.length
//         let m = mat[0].length
//         let high = (m * n) - 1
//         while (low <= high) {
//             let mid = Math.floor((low + high) / 2)
//             let row = Math.floor(mid / m)
//             let col = mid % m
//             if (mat[row][col] === target) {
//                 return true
//             }
//             else if (mat[row][col] < target) {
//                 low = mid + 1
//             }
//             else {
//                 high = mid - 1
//             }
//         }
//         return false
//     }
// }

// const sol = new Solution()
// console.log(sol.searchMatrix([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]], 8))


// class Solution {
//     searchMatrix(matrix, target) {
//         let row = 0
//         let n = matrix.length
//         let m = matrix[0].length
//         let col = m - 1
//         while (row < n && col >= 0) {
//             if (matrix[row][col] === target) {
//                 return true
//             }
//             else if (matrix[row][col] > target) {
//                 col--
//             }
//             else {
//                 row++
//             }
//         }
//         return false
//     }
// }

// const sol = new Solution()
// console.log(sol.searchMatrix([[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 13))


class Solution {
    maxElement(mat, n, mid) {
        let maxValue = -1
        let idx = -1
        for (let i = 0; i < n; i++) {
            if (mat[i][mid] > maxValue) {
                maxValue = mat[i][mid]
                idx = i
            }
        }
        return idx
    }
    findPeakGrid(mat) {
        let low = 0
        let high = mat[0].length
        let m = mat[0].length
        let n = mat.length
        while (low <= high) {
            let mid = Math.floor((low + high) / 2)
            let row = this.maxElement(mat, n, mid)
            let left = mid - 1 >= 0 ? mat[row][mid - 1] : -1
            let right = mid + 1 < m ? mat[row][mid + 1] : -1
            if (mat[row][mid] > left && mat[row][mid] > right) {
                return [row, mid]
            }
            else if (mat[row][mid] > left) {
                low = mid + 1
            }
            else {
                high = mid - 1
            }
        }
    }
}

const sol = new Solution()
console.log(sol.findPeakGrid([[10, 20, 15], [21, 30, 14], [7, 16, 32]]))