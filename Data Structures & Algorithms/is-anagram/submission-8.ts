class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        if (s.length !== t.length) return false

        const totals: number[] = Array(26).fill(0)
        const aCode: number = 'a'.charCodeAt(0)

        for (let i: number = 0; i < s.length; i++) {
            totals[s[i].charCodeAt(0) - aCode] += 1
            totals[t[i].charCodeAt(0) - aCode] -= 1
        }

        for (let i: number = 0; i < totals.length; i++) {
            if (totals[i] !== 0) return false
        }

        return true

    }   
}
