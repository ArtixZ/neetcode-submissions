class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack = [];
    let res = Array.from({length: temperatures.length}, () => 0);

    for(let i in temperatures) {
        const temp = temperatures[i];

        if(stack.length === 0) {
            stack.push([temp, i])
        } else {
            while(stack.length > 0 && stack[stack.length - 1][0] < temp) {
                const [_, preI] = stack.pop();
                res[preI] = i - preI;
            }

            stack.push([temp, i]);
        }
    }

    return res;
    }
}
