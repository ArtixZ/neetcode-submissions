/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {number}
     */
    minMeetingRooms(intervals) {
        let rooms = 0;
        let max = 0;
        let ends = new MinPriorityQueue();

        intervals.sort((a, b) => a.start - b.start);

        for(let interval of intervals) {
            const {start, end} = interval;
            if(ends.size() === 0) {
                ends.enqueue(end);
                rooms ++;

                max = Math.max(max, rooms);
            } else {
                // meeting in progress.
                while(ends.size() > 0 && start >= ends.front()) {
                    ends.dequeue();
                    rooms --;
                }
                rooms ++;
                max = Math.max(max, rooms);

                ends.enqueue(end);
            }
        }

        return max; 

    }
}