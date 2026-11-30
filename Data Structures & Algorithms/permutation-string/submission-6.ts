class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {

        if (s1.length > s2.length) return false

        const s1Key: number[] = Array(26).fill(0)
        const s2Key: number[] = Array(26).fill(0)

        for (let i: number = 0; i < s1.length; i++) {
            s1Key[s1[i].charCodeAt(0) - 'a'.charCodeAt(0)] += 1
            s2Key[s2[i].charCodeAt(0) - 'a'.charCodeAt(0)] += 1
        }

        if (JSON.stringify(s1Key) == JSON.stringify(s2Key)) return true

        for (let i: number = s1.length; i < s2.length; i++) {
            s2Key[s2[i - s1.length].charCodeAt(0) - 'a'.charCodeAt(0)] -= 1
            s2Key[s2[i].charCodeAt(0) - 'a'.charCodeAt(0)] += 1

            if (JSON.stringify(s1Key) == JSON.stringify(s2Key)) return true
        }

        return false

    }
}
