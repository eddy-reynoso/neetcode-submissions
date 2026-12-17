class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let maxToTheLeft = 0;
        let maxToTheRight = 0;
        let leftMax = Array(height.length)
        let rightMax = Array(height.length)

        let trapped = Array(height.length)


        leftMax[0] = height[0]
        for(let i = 1; i < height.length; i++){
            let curr = height[i];
            leftMax[i] = Math.max(curr, leftMax[i-1])
            
        }

            console.log({heightLength:height.length-1})
            rightMax[height.length-1] = height[height.length-1]
         for(let i = height.length-2; i >= 0; i--){
            let curr = height[i];
            rightMax[i] =  Math.max(curr, rightMax[i+1])
        }

        let sum = 0;
        for(let i = 0; i < height.length; i++){
            let curr = height[i];
            let trapped = Math.min(leftMax[i], rightMax[i])-curr
            sum+=trapped
            
        }

        console.log({leftMax, rightMax})

        return sum
    }
}
