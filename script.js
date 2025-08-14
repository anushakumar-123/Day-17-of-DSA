// DAY 17 
let nums = [2, 1, 5, 1, 3, 2]
k = 8
function longestSubArray(nums, k) {
    let maxLength = 0;
    for (i = 0; i < nums.length; i++) {
        let sum = 0;
        for (j = i; j < nums.length; j++) {
            sum += nums[j]
            if (sum <= k) {
                maxLength = Math.max(maxLength, j - i + 1)

            } else {
                break
            }
        }
    }
    return maxLength
}
console.log(longestSubArray(nums, k));