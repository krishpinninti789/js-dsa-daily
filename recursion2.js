var myPow = function (x, n) {

    function power(x, nn, ans) {

        // Base case
        if (nn === 0) {
            return ans;
        }

        if (nn % 2 === 1) {
            return power(x, nn - 1, ans * x);
        }

        return power(x * x, nn / 2, ans);
    }

    let nn = n;

    if (nn < 0) {
        nn = -nn;
        return 1 / power(x, nn, 1);
    }

    return power(x, nn, 1);
};

console.log(myPow(2, 10))