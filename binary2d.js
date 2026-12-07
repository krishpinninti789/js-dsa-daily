class Solution {
    lowerBound(nums, x) {
        return this.recursive(nums, 0, nums.length - 1, x, nums.length)
    }
    recursive(nums, low, high, x, ans) {
        if (low > high) return ans
        let mid = Math.floor((low + high) / 2)
        if (nums[mid] >= x) {
            ans = mid
            return this.recursive(nums, low, mid - 1, x, ans)
        }
        else {
            return this.recursive(nums, mid + 1, high, x, ans)
        }
    }
    rowWithMax1s(mat) {
        let max = 0
        let idx = -1
        for (let i = 0; i < mat.length; i++) {
            let m = mat[i].length
            let cnt = m - this.lowerBound(mat[i], 1)
            if (cnt > max) {
                max = cnt
                idx = i
            }
        }
        return idx
    }
}

const sol = new Solution()
console.log(sol.rowWithMax1s([[1, 1, 1], [1, 1, 1, 0, 0, 1], [0, 0, 0]]))