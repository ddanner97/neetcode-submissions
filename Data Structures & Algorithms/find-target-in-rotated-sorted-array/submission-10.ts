class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {

        return findTarget(0, nums.length - 1)

        function findTarget(left: number, right: number): number {

            if (left > right) return -1 

            const mid = Math.floor((right - left) / 2) + left

            if (nums[mid] === target) return mid

            // left side sorted case
            if (nums[left] <= nums[mid]) {

                if (target >= nums[left] && target <= nums[mid]) {
                    return findTarget(left, mid - 1)
                } else {
                    return findTarget(mid + 1, right)
                }

            } else {

                if (target >= nums[mid] && target <= nums[right]) {
                    return findTarget(mid + 1, right)
                } else {
                    return findTarget(left, mid - 1)
                }
            }

        }

    }
}
