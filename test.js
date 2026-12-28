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



// var countSubarrays = function (nums) {
//     const map = new Map();
//     let result = 0;

//     for (let num of nums) {
//         const count = map.get(num) || 0;

//         if (count > 0) {
//             result++;
//         }

//         map.set(num, count + 1);
//     }

//     return result;
// };

// console.log(countSubarrays([84, 84])); // 1


// var maxLevel = function (x, fastRate, slowRate, t) {
//     while (t > 0) {
//         if (x < 70) {
//             if (t < fastRate) break
//             t -= fastRate
//             x++
//         }
//         else {
//             if (t < slowRate) break
//             t -= slowRate
//             x++
//         }
//     }
//     return x
// };

// console.log(maxLevel(x = 68, fastRate = 2, slowRate = 5, t = 9))
// console.log(maxLevel(x = 1, fastRate = 3, slowRate = 7, t = 1))
// console.log(maxLevel(x =
//     90,
//     fastRate =
//     87,
//     slowRate =
//     88,
//     t = 970))

// var findPermutationDifference = function (s, t) {
//     let ans = 0
//     const map1 = new Map();
//     const map2 = new Map()

//     for (let i = 0; i < s.length; i++) {
//         if (!map1.has(s[i])) {
//             map1.set(s[i], []);
//         }
//         map1.get(s[i]).push(i);
//     }

//     for (let j = 0; j < t.length; j++) {
//         if (!map2.has(t[j])) {
//             map2.set(t[j], []);
//         }
//         map2.get(t[j]).push(j);
//     }

//     for (const [char, indexes1] of map1) {
//         const indexes2 = map2.get(char);

//         if (!indexes2) continue;

//         for (let i = 0; i < indexes1.length; i++) {
//             const diff = Math.abs(indexes1[i] - indexes2[i])

//             ans += diff
//         }
//     }
//     return ans
// }

// console.log(findPermutationDifference("abc", "bac"))

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

function bitwiseAndArray(arr) {
    let result = arr[0];

    for (let i = 1; i < arr.length; i++) {
        result &= arr[i];
    }

    return result;
}

function gcdArray(arr) {
    let result = arr[0];

    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);

        if (result === 1) return 1;
    }

    return Math.abs(result);
}

var countSubarrays = function (nums) {
    let ans = 0
    for (let i = 0; i < nums.length; i++) {
        for (let j = i; j < nums.length; j++) {
            let gcd1 = gcdArray(nums.slice(i, j + 1))
            let b1 = bitwiseAndArray(nums.slice(i, j + 1))
            if (gcd1 === b1) {
                ans++
            }
        }
    }
    return ans
};

console.log(countSubarrays([2, 6, 3]))
console.log(countSubarrays([1, 3, 7]))
