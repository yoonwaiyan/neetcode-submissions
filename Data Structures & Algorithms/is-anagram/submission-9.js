class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const count = {};

        if(s.length !== t.length) return false;

        for(let i = 0; i < s.length; i++) {
            count[s[i]] = count[s[i]] ? count[s[i]] + 1 : 1;
        }

        for(let i = 0; i < s.length; i++) {
            if(count[t[i]] === undefined || count[t[i]] === 0) return false;
            count[t[i]] = count[t[i]] - 1;
        }

        return true;
    }
}
