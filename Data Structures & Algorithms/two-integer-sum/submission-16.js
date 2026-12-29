class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = {}

        for(let i = 0; i < nums.length; i++) {
            const remaining = target - nums[i];

            if(remaining in seen) {
                return [seen[remaining], i];
            } else {
                seen[nums[i]] = i;
            }
        }

        return [];
    }
}
