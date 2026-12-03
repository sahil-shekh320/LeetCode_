/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */

var sortItems = function(n, m, group, beforeItems) {

    // Step 1: Assign unique groups to items having group -1
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = m;
            m++;
        }
    }

    // Step 2: Create graphs
    let groupGraph = Array.from({ length: m }, () => []);
    let itemGraph = Array.from({ length: n }, () => []);

    let groupIndegree = Array(m).fill(0);
    let itemIndegree = Array(n).fill(0);

    // Step 3: Build graphs
    for (let i = 0; i < n; i++) {

        for (let prev of beforeItems[i]) {

            itemGraph[prev].push(i);
            itemIndegree[i]++;

            // If two items belong to different groups
            if (group[i] !== group[prev]) {
                groupGraph[group[prev]].push(group[i]);
                groupIndegree[group[i]]++;
            }
        }
    }

    // Step 4: Topological sort function
    function topoSort(graph, indegree) {

        let queue = [];

        for (let i = 0; i < indegree.length; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        let result = [];
        let front = 0;

        while (front < queue.length) {

            let curr = queue[front++];

            result.push(curr);

            for (let next of graph[curr]) {

                indegree[next]--;

                if (indegree[next] === 0) {
                    queue.push(next);
                }
            }
        }

        if (result.length !== graph.length) {
            return [];
        }

        return result;
    }

    // Step 5: Sort groups
    let sortedGroups = topoSort(groupGraph, groupIndegree);

    if (sortedGroups.length === 0) {
        return [];
    }

    // Step 6: Sort items
    let sortedItems = topoSort(itemGraph, itemIndegree);

    if (sortedItems.length === 0) {
        return [];
    }

    // Step 7: Store sorted items group-wise
    let groupItems = Array.from({ length: m }, () => []);

    for (let item of sortedItems) {
        groupItems[group[item]].push(item);
    }

    // Step 8: Combine groups in sorted order
    let answer = [];

    for (let g of sortedGroups) {
        answer.push(...groupItems[g]);
    }

    return answer;
};
