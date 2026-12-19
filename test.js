// var extremumRatioSum = function (nums) {
//     let n = nums.length
//     let result = 0
//     for (let i = 0; i < n; i++) {
//         let innerResult = 0
//         let mx = 0
//         let mn = Infinity
//         for (let j = i; j < n; j++) {
//             mx = Math.max(mx, ...nums.slice(i, j + 1))
//             mn = Math.min(mn, ...nums.slice(i, j + 1))
//             innerResult = mx / mn
//             result += innerResult
//         }
//     }
//     return result
// };

// console.log(extremumRatioSum([1, 3, 2]))



var countSubarrays = function (nums) {
    const map = new Map();
    let result = 0;

    for (let num of nums) {
        const count = map.get(num) || 0;

        if (count > 0) {
            result++;
        }

        map.set(num, count + 1);
    }

    return result;
};

console.log(countSubarrays([84, 84])); // 1
