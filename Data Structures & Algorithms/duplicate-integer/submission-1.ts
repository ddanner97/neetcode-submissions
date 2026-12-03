class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {

        const map: Map<number, number> = new Map()

        for (let i: number = 0; i < nums.length; i++) {
            const count: number = map.get(nums[i]) || 0
            if (count >= 1) return true
            map.set(nums[i], count + 1)
        }

        return false

    }
}
