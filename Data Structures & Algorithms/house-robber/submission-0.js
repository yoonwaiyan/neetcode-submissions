class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        const memo = {};

        const iterate = (i) => {
            if(i in memo) return memo[i];
            if(i >= nums.length) return 0;

            // I would rob the current house
            const take = nums[i] + iterate(i + 2);

            // I would skip this house and go to the next house
            const skip = iterate(i + 1);

            memo[i] = Math.max(take, skip);
            return memo[i];
        }

        return iterate(0);
    }
}
