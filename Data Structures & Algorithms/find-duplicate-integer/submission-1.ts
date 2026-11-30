class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums: number[]): number {

        const checkArr: number[] = Array(nums.length).fill(0)

        for (let i: number = 0; i <nums.length; i++) {
            if (checkArr[nums[i]]) return nums[i]
            checkArr[nums[i]]++
        }

    }
}
