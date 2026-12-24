class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const dict = {}
        for(let i = 0; i < nums.length; i++) {
            dict[nums[i]] = dict[nums[i]] + 1 || 1;
        }

        return Object.values(dict).some(x => x > 1);
    }
}
