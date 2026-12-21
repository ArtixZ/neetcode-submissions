class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        let indegrees = Array.from({length: numCourses}, () => 0);
        let fromAry = Array.from({length: numCourses}, () => []);
        let stack = [];

        prerequisites.forEach(([to, from]) => {
            fromAry[from].push(to);
            indegrees[to] ++;
        })

        indegrees.forEach((indegree, idx) => {
            if(indegree === 0) {
                stack.push(idx);
            }
        })

        let trace = [];

        while(stack.length > 0) {
            const idx = stack.pop();

            trace.push(idx);
            fromAry[idx].forEach((to) => {
                indegrees[to] --;

                if(indegrees[to] === 0) {
                    stack.push(to);
                }
            })
        }

        if(indegrees.filter(ind => ind !== 0).length) return [];

        return trace;
        // console.log(trace, fromAry, indegrees);
    }
}
