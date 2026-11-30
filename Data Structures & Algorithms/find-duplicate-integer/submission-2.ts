class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {

        let a: number = 0
        let b: number = 0

        do {
            a = nums[a]
            b = nums[nums[b]]
        } while (a !== b)

        a = 0

        do {
            a = nums[a]
            b = nums[b]
        } while (a !== b)

        return b

    }
}
