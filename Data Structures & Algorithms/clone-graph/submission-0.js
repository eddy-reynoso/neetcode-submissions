/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
            if (!node) return null;

        let visited = new Set();
        visited.add(node.val);
        let queue = [node];

        let clonedMap = {};
        let clonedNeighbors = {}

        while (queue.length > 0) {
            let curr = queue.shift();
            clonedMap[curr.val] = new Node(curr.val, []);
            clonedNeighbors[curr.val] = [] 

            for (let neighbor of curr.neighbors) {
                clonedNeighbors[curr.val].push(neighbor.val)
                if (!visited.has(neighbor.val)) {
                    queue.push(neighbor);
                    visited.add(neighbor.val);
                }
            }
        }

        let keys = Object.keys(clonedMap)
        for(let i = 0; i < keys.length; i++){
            let currentVal = keys[i];
            let currentNode = clonedMap[currentVal];

            let neighborVals = clonedNeighbors[currentVal];
            for(let j = 0; j < neighborVals.length; j++){
                let neighborVal = neighborVals[j];

                let neighborNode = clonedMap[neighborVal]
                currentNode.neighbors.push(neighborNode);
            }
        }

        
        console.log({clonedMap, clonedNeighbors})

        return clonedMap[1];
    }
}
