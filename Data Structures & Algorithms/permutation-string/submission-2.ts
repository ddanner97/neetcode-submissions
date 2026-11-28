class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {

        if (s1.length > s2.length) return false

        const key: number[] = Array(26).fill(0)

        for (let i: number = 0; i < s1.length; i++) {
            const index: number = s1[i].charCodeAt(0) - 'a'.charCodeAt(0)
            key[index] += 1
        }

        for (let i: number = 0; i <= s2.length - s1.length; i++) {
            if (key[s2[i].charCodeAt(0) - 'a'.charCodeAt(0)] >= 1) {
                const compKey: number[] = Array(26).fill(0)

                for (let j: number = 0; j < s1.length; j++) {
                    const index: number = s2[i + j].charCodeAt(0) - 'a'.charCodeAt(0)
                    compKey[index] += 1 
                }

                if (JSON.stringify(compKey) === JSON.stringify(key)) return true
            }
        }

        return false

    }
}
