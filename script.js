// ================= ALGORITHM INFORMATION ================
const algorithmInfo = {
    bfs: {
        name: "🔵 BFS (Breadth-First Search)",
        description: "Explores graph level by level, visiting all neighbors before moving deeper. Perfect for finding shortest paths in unweighted graphs!",
        graphType: "Unweighted or Weighted",
        graphTypeWhy: "BFS explores nodes layer by layer. In unweighted graphs, it guarantees shortest path. In weighted graphs, use Dijkstra instead for correct results.",
        why: "BFS is ideal for: Finding shortest path in unweighted graphs, exploring social networks level by level, web crawling, solving puzzles",
        complexity: "Time: O(V + E) | Space: O(V)",
        formula: `
QUEUE Q = empty
BFS(start):
  Mark start as visited
  Enqueue(start to Q)
  
  While Q is not empty:
    node = Dequeue(Q)
    For each neighbor of node:
      If neighbor not visited:
        Mark neighbor as visited
        Enqueue(neighbor to Q)
        
Explanation:
- We explore nodes in order they were discovered
- First neighbor added = First neighbor processed
- This creates level-order exploration
        `,
        rules: [
            "Uses a QUEUE (FIFO - First In First Out)",
            "Explores nodes level-by-level from start",
            "Always finds shortest path in UNWEIGHTED graphs",
            "Marks nodes as visited to avoid cycles",
            "Best for: Navigation, social networks, BFS tree construction"
        ],
        needsGoal: false
    },
    dfs: {
        name: "🔴 DFS (Depth-First Search)",
        description: "Explores deep into the graph before backtracking. Goes as far as possible along each branch first.",
        graphType: "Unweighted or Weighted",
        graphTypeWhy: "DFS explores by going deep first. Weight doesn't matter for DFS - it's about exploring branches completely.",
        why: "DFS is ideal for: Detecting cycles, topological sorting, solving mazes, finding connected components",
        complexity: "Time: O(V + E) | Space: O(V)",
        formula: `
STACK S = empty
DFS(start):
  Mark start as visited
  Push(start to S)
  
  While S is not empty:
    node = Pop(S)
    For each neighbor of node:
      If neighbor not visited:
        Mark neighbor as visited
        Push(neighbor to S)
        
Explanation:
- We explore nodes in reverse order they were discovered
- Last neighbor added = First neighbor processed
- This creates deep-first exploration
        `,
        rules: [
            "Uses a STACK (LIFO - Last In First Out)",
            "Explores as far as possible before backtracking",
            "Goes deep into branches first",
            "Good for detecting cycles and topological sorting",
            "Best for: Maze solving, cycle detection, pathfinding"
        ],
        needsGoal: false
    },
    dijkstra: {
        name: "⚡ Dijkstra's Algorithm",
        description: "Finds shortest path from start to all nodes. Works with weighted graphs (non-negative weights only).",
        graphType: "Weighted (Non-negative weights)",
        graphTypeWhy: "Dijkstra requires NON-NEGATIVE weights. It uses greedy approach - always picks minimum distance. Negative weights break this assumption!",
        why: "Dijkstra is ideal for: GPS navigation, network routing, finding minimum cost paths, game AI pathfinding",
        complexity: "Time: O((V + E) log V) | Space: O(V)",
        formula: `
distance[start] = 0
distance[all others] = ∞
visited = empty set

Dijkstra(start):
  While unvisited nodes exist:
    current = unvisited node with min distance
    Mark current as visited
    
    For each neighbor of current:
      newDist = distance[current] + weight(current→neighbor)
      If newDist < distance[neighbor]:
        distance[neighbor] = newDist
        
Example: If distance[A]=5, weight(A→B)=3
  Then distance[B] = 5 + 3 = 8
        `,
        rules: [
            "For WEIGHTED graphs with NON-NEGATIVE weights only",
            "Greedy: Always selects unvisited node with minimum distance",
            "Updates distances to neighboring nodes based on edge weights",
            "Guaranteed to find optimal solution",
            "Best for: GPS navigation, network routing, distance calculation"
        ],
        needsGoal: false
    },
    astar: {
        name: "🎯 A* Algorithm",
        description: "Finds shortest path from start to goal using heuristic. Much faster than Dijkstra for pathfinding with a goal!",
        graphType: "Weighted (Non-negative weights)",
        graphTypeWhy: "A* needs NON-NEGATIVE weights and a goal node. Uses heuristic to guide search toward goal efficiently.",
        why: "A* is ideal for: Game AI pathfinding, GPS with destination, robotics navigation, puzzle solving",
        complexity: "Time: O((V + E) log V) | Space: O(V)",
        formula: `
f(node) = g(node) + h(node)
  g(node) = distance from START to node (actual cost)
  h(node) = estimated distance from node to GOAL (heuristic)
  f(node) = total estimated cost through node

A*(start, goal):
  openSet = {start}
  g[start] = 0
  f[start] = h(start)
  
  While openSet not empty:
    current = node with lowest f value in openSet
    
    If current == goal:
      Return path found!
    
    Remove current from openSet
    
    For each neighbor of current:
      newG = g[current] + weight(current→neighbor)
      
      If newG < g[neighbor]:
        g[neighbor] = newG
        f[neighbor] = g[neighbor] + h(neighbor)
        Add neighbor to openSet

Heuristic Example (Euclidean):
  h(node) = √[(node.x - goal.x)² + (node.y - goal.y)²]
        `,
        rules: [
            "For WEIGHTED graphs with goal node",
            "Uses heuristic to guide search toward goal",
            "Combines actual cost (g) with estimated cost (h)",
            "Much faster than Dijkstra when goal is known",
            "Heuristic must be admissible (never overestimate)",
            "Best for: Game pathfinding, GPS navigation, robotics"
        ],
        needsGoal: true
    },
    bellmanford: {
        name: "📍 Bellman-Ford Algorithm",
        description: "Can handle negative edge weights and detect negative cycles. Slower than Dijkstra but more flexible!",
        graphType: "Weighted (Can be negative)",
        graphTypeWhy: "Bellman-Ford can handle NEGATIVE weights that Dijkstra cannot. It detects negative cycles - useful in currency exchange problems.",
        why: "Bellman-Ford is ideal for: Currency exchange, arbitrage detection, finance networks, detecting negative cycles",
        complexity: "Time: O(V * E) | Space: O(V)",
        formula: `
distance[start] = 0
distance[all others] = ∞

Bellman-Ford(start):
  Repeat V-1 times:
    For each edge (u→v) with weight w:
      If distance[u] + w < distance[v]:
        distance[v] = distance[u] + w
        
  // Check for negative cycles
  For each edge (u→v) with weight w:
    If distance[u] + w < distance[v]:
      Return "Negative cycle detected"
      
Example with negative weight:
  distance[A] = 0, weight(A→B) = -5
  distance[B] = 0 + (-5) = -5
        `,
        rules: [
            "Works with NEGATIVE edge weights",
            "Can detect negative cycles",
            "Uses relaxation technique (V-1 iterations)",
            "Slower than Dijkstra but handles special cases",
            "Best for: Currency exchange, finance networks"
        ],
        needsGoal: false
    },
    kruskal: {
        name: "🌳 Kruskal's MST (Minimum Spanning Tree)",
        description: "Builds tree by adding edges in order of weight. Uses Union-Find to avoid cycles!",
        graphType: "Weighted (Undirected)",
        graphTypeWhy: "Kruskal works on undirected weighted graphs. MST connects all vertices with minimum total weight, no cycles.",
        why: "Kruskal is ideal for: Network design, infrastructure planning, cable routing, minimum cost spanning tree",
        complexity: "Time: O(E log E) | Space: O(V)",
        formula: `
Sort all edges by weight (ascending)
parent[v] = v for all vertices

Kruskal(edges, vertices):
  mst = empty set
  
  For each edge (u,v) with weight w in sorted order:
    If find(u) != find(v):
      Add edge (u,v) to mst
      Union(u, v)
      
  Return mst

Union-Find functions:
  find(x): Return parent of x (with path compression)
  union(x,y): Join sets of x and y

Example:
  Edge A-B weight 1: find(A)≠find(B) → Add it
  Edge A-C weight 2: find(A)≠find(C) → Add it
  Edge B-C weight 3: find(B)=find(C) → Skip (cycle)
        `,
        rules: [
            "Sorts all edges by weight (ascending)",
            "Uses Union-Find data structure",
            "Adds edge if it doesn't create cycle",
            "Works for undirected weighted graphs",
            "Best for: Network design, infrastructure planning"
        ],
        needsGoal: false
    },
    kahn: {
        name: "📋 Kahn's Algorithm (Topological Sort)",
        description: "Orders vertices so edges always go left to right. Perfect for scheduling and dependency resolution!",
        graphType: "Directed Acyclic Graph (DAG)",
        graphTypeWhy: "Kahn works only on DAGs (no cycles). It produces linear ordering where dependencies come before dependents.",
        why: "Kahn is ideal for: Task scheduling, course prerequisites, build system dependencies, job scheduling",
        complexity: "Time: O(V + E) | Space: O(V)",
        formula: `
Calculate in-degree for each vertex
queue = vertices with in-degree 0
result = empty

Kahn(graph):
  While queue not empty:
    node = dequeue()
    result.add(node)
    
    For each neighbor of node:
      in-degree[neighbor] -= 1
      If in-degree[neighbor] = 0:
        enqueue(neighbor)
        
  If len(result) != total vertices:
    Return "Cycle detected"
    
In-degree: Number of edges pointing TO a vertex
  A → B: in-degree[B] += 1

Example:
  A → B → D
  A → C → D
  
  in-degree: A=0, B=1, C=1, D=2
  Start with A (in-degree 0)
  Remove A: B,C in-degree become 0
  Remove B,C: D in-degree becomes 0
  Result: A, B, C, D
        `,
        rules: [
            "Creates topological ordering of DAG",
            "Uses in-degree of vertices",
            "Processes vertices with in-degree 0",
            "Detects cycles if all vertices not processed",
            "Best for: Task scheduling, dependency resolution"
        ],
        needsGoal: false
    }
};

// ================= DATA STRUCTURE INFORMATION ================
const dsInfo = {
    array: {
        name: "📋 Array",
        description: "Fixed-size collection of elements stored in contiguous memory. Super fast access by index!",
        complexity: "Access: O(1) | Insert: O(n) | Delete: O(n) | Search: O(n)",
        operations: [
            "Access: Get element by index - O(1)",
            "Insert: Add element - O(n)",
            "Delete: Remove element - O(n)",
            "Search: Find element - O(n)",
            "Traverse: Visit all elements - O(n)"
        ]
    },
    linkedlist: {
        name: "🔗 Linked List",
        description: "Dynamic collection of nodes linked together. Great for insertion/deletion without resizing!",
        complexity: "Access: O(n) | Insert: O(1) | Delete: O(1) | Search: O(n)",
        operations: [
            "Insert at head - O(1)",
            "Insert at tail - O(n)",
            "Delete from head - O(1)",
            "Delete from anywhere - O(n)",
            "Traverse - O(n)"
        ]
    },
    stack: {
        name: "📚 Stack (LIFO)",
        description: "Last In First Out! Like a stack of plates - you take from the top. Perfect for backtracking!",
        complexity: "Push: O(1) | Pop: O(1) | Peek: O(1)",
        operations: [
            "Push: Add element to top - O(1)",
            "Pop: Remove top element - O(1)",
            "Peek: View top element - O(1)",
            "isEmpty: Check if empty - O(1)",
            "Size: Get number of elements - O(1)"
        ]
    },
    queue: {
        name: "🚶 Queue (FIFO)",
        description: "First In First Out! Like a line at the store - first person served first. Perfect for BFS!",
        complexity: "Enqueue: O(1) | Dequeue: O(1) | Peek: O(1)",
        operations: [
            "Enqueue: Add to back - O(1)",
            "Dequeue: Remove from front - O(1)",
            "Peek: View front element - O(1)",
            "isEmpty: Check if empty - O(1)",
            "Size: Get number of elements - O(1)"
        ]
    }
};

// ================= GLOBAL STATE ================
let currentAlgorithm = null;
let currentDS = null;
let steps = [];
let currentStep = 0;
let graph = {};
let graphWeights = {};
let goalNode = null;

// ================= SWITCH CATEGORY ================
function switchCategory(category) {
    const algoSection = document.getElementById('algorithmSection');
    const dsSection = document.getElementById('datastructureSection');
    const toggleBtns = document.querySelectorAll('.toggle-btn');

    if (category === 'algorithm') {
        algoSection.style.display = 'block';
        dsSection.style.display = 'none';
        toggleBtns[0].classList.add('active');
        toggleBtns[1].classList.remove('active');
    } else {
        algoSection.style.display = 'none';
        dsSection.style.display = 'block';
        toggleBtns[0].classList.remove('active');
        toggleBtns[1].classList.add('active');
    }
    
    resetVisualization();
}

// ================= UPDATE ALGORITHM INFO ================
function updateAlgoInfo() {
    const selected = document.getElementById('algoSelect').value;
    currentAlgorithm = selected;

    if (!selected || !algorithmInfo[selected]) {
        return;
    }

    const info = algorithmInfo[selected];
    document.getElementById('algoName').textContent = info.name;
    document.getElementById('algoDescription').textContent = info.description;
    document.getElementById('graphTypeText').textContent = info.graphType + ": " + info.graphTypeWhy;
    document.getElementById('whyText').textContent = info.why;
    document.getElementById('algoComplexity').textContent = `⏱️ ${info.complexity}`;
    document.getElementById('formulaText').textContent = info.formula;
    
    const rulesList = document.getElementById('algoRules');
    rulesList.innerHTML = '';
    info.rules.forEach(rule => {
        const li = document.createElement('li');
        li.textContent = rule;
        rulesList.appendChild(li);
    });

    const goalContainer = document.getElementById('goalNodeContainer');
    if (info.needsGoal) {
        goalContainer.style.display = 'block';
        document.getElementById('goalNodeReason').textContent = 
            `This algorithm requires a goal node to find path between start and goal.`;
    } else {
        goalContainer.style.display = 'none';
    }

    updateFormatGuide(selected);
}

// ================= UPDATE FORMAT GUIDE ================
function updateFormatGuide(algo) {
    const guideDiv = document.getElementById('formatGuide');
    let guide = '';
    let example = '';

    if (['bfs', 'dfs', 'kahn'].includes(algo)) {
        guide = `
            <strong>Format:</strong> NodeName: Neighbor1, Neighbor2, ...
        `;
        example = `
            <strong>Unweighted Example:</strong><br>
            A: B, C<br>
            B: D<br>
            C: D<br>
            D: E
        `;
    } else if (['dijkstra', 'astar', 'bellmanford', 'kruskal'].includes(algo)) {
        guide = `
            <strong>Format:</strong> NodeName: Neighbor1-Weight, Neighbor2-Weight, ...
        `;
        example = `
            <strong>Weighted Graph Required:</strong><br>
            A: B-1, C-4<br>
            B: A-1, D-2<br>
            C: A-4, D-1<br>
            D: B-2, C-1
        `;
    }

    guideDiv.innerHTML = `<div>${guide}</div><div style="margin-top:10px; background:white; padding:10px; border-radius:4px; font-size:0.9em;">${example}</div>`;

    if (['dijkstra', 'astar', 'bellmanford', 'kruskal'].includes(algo)) {
        document.getElementById('exampleText').innerHTML = `
            <strong>🔴 Weighted Graph Required!</strong> Include weight after hyphen (e.g., A-5 means edge weight is 5)
        `;
    } else {
        document.getElementById('exampleText').innerHTML = `
            <strong>ℹ️ Tip:</strong> For unweighted graphs, omit the weights.
        `;
    }
}

// ================= UPDATE DATA STRUCTURE INFO ================
function updateDSInfo() {
    const selected = document.getElementById('dsSelect').value;
    currentDS = selected;

    if (!selected || !dsInfo[selected]) {
        return;
    }

    const info = dsInfo[selected];
    document.getElementById('dsName').textContent = info.name;
    document.getElementById('dsDescription').textContent = info.description;
    document.getElementById('dsComplexity').textContent = `⏱️ ${info.complexity}`;
    
    const opsList = document.getElementById('dsOperations');
    opsList.innerHTML = '';
    info.operations.forEach(op => {
        const li = document.createElement('li');
        li.textContent = op;
        opsList.appendChild(li);
    });

    updateOperationButtons(selected);
}

// ================= UPDATE OPERATION BUTTONS ================
function updateOperationButtons(ds) {
    const container = document.getElementById('operationButtons');
    container.innerHTML = '';

    const operations = {
        array: ['Create', 'Insert', 'Delete', 'Search'],
        linkedlist: ['Insert Head', 'Insert Tail', 'Delete', 'Traverse'],
        stack: ['Push', 'Pop', 'Peek'],
        queue: ['Enqueue', 'Dequeue', 'Peek']
    };

    if (operations[ds]) {
        operations[ds].forEach(op => {
            const btn = document.createElement('button');
            btn.className = 'operation-btn';
            btn.textContent = op;
            btn.onclick = () => performDSOperation(ds, op);
            container.appendChild(btn);
        });
    }
}

// ================= PARSE GRAPH ================
function parseGraph(input) {
    const lines = input.trim().split('\n').filter(line => line.trim());
    const g = {};
    const weights = {};

    lines.forEach(line => {
        const [node, neighbors] = line.split(':');
        const nodeKey = node.trim();
        g[nodeKey] = [];

        if (neighbors) {
            neighbors.split(',').forEach(edge => {
                const parts = edge.trim().split('-');
                const neighborKey = parts[0].trim();
                const weight = parts.length > 1 ? parseInt(parts[1]) : 1;
                
                if (!g[nodeKey].includes(neighborKey)) {
                    g[nodeKey].push(neighborKey);
                }
                weights[`${nodeKey}-${neighborKey}`] = weight;
            });
        }
    });

    return { graph: g, weights };
}

// ================= UNION-FIND HELPER ================
class UnionFind {
    constructor(nodes) {
        this.parent = {};
        this.rank = {};
        nodes.forEach(node => {
            this.parent[node] = node;
            this.rank[node] = 0;
        });
    }

    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }

    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX === rootY) return false;

        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
        return true;
    }
}

// ================= BFS IMPLEMENTATION ================
function performBFS(startNode) {
    const visited = new Set();
    const queue = [startNode];
    const stepsList = [];
    const parent = {};
    const visitOrder = [];

    visited.add(startNode);
    parent[startNode] = null;

    stepsList.push({
        description: `🟦 <b>Start BFS</b> from node <b>${startNode}</b>. Add it to the queue.`,
        logic: `queue = [${startNode}]\nvisited = {${startNode}}\nparent[${startNode}] = null`,
        queue: [startNode],
        visited: [],
        active: startNode,
        goal: null
    });

    while (queue.length > 0) {
        const node = queue.shift();
        visitOrder.push(node);

        stepsList.push({
            description: `📍 <b>Dequeue node ${node}</b>. Now explore all its unvisited neighbors.`,
            logic: `current = dequeue() = ${node}\nprocess neighbors of ${node}`,
            queue: [...queue],
            visited: [...visited],
            active: node,
            goal: null
        });

        const neighbors = graph[node] || [];
        for (let neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
                parent[neighbor] = node;

                stepsList.push({
                    description: `➕ Found <b>unvisited neighbor ${neighbor}</b> of ${node}. Mark as visited and add to queue.`,
                    logic: `if ${neighbor} not in visited:\n  visited.add(${neighbor})\n  queue.push(${neighbor})\n  parent[${neighbor}] = ${node}`,
                    queue: [...queue],
                    visited: [...visited],
                    active: neighbor,
                    goal: null
                });
            }
        }
    }

    stepsList.push({
        description: `✅ <b>BFS Complete!</b> All reachable nodes have been visited in level order.`,
        logic: `queue is empty\nBFS finished`,
        queue: [],
        visited: [...visited],
        active: null,
        goal: null,
        result: `<b>Traversal Order:</b> ${visitOrder.join(' → ')}<br><b>Total Nodes Visited:</b> ${visited.size}/${Object.keys(graph).length}`
    });

    return stepsList;
}

// ================= DFS IMPLEMENTATION ================
function performDFS(startNode) {
    const visited = new Set();
    const stack = [startNode];
    const stepsList = [];
    const order = [];

    stepsList.push({
        description: `🔴 <b>Start DFS</b> from node <b>${startNode}</b>. Add it to the stack.`,
        logic: `stack = [${startNode}]\nvisited = {}`,
        stack: [startNode],
        visited: [],
        active: startNode,
        goal: null
    });

    while (stack.length > 0) {
        const node = stack.pop();

        if (!visited.has(node)) {
            visited.add(node);
            order.push(node);

            stepsList.push({
                description: `📍 <b>Visit node ${node}</b> (popped from stack). Mark as visited. Now explore its neighbors.`,
                logic: `current = stack.pop() = ${node}\nvisited.add(${node})`,
                stack: [...stack],
                visited: [...visited],
                active: node,
                goal: null
            });

            const neighbors = graph[node] || [];
            for (let i = neighbors.length - 1; i >= 0; i--) {
                const neighbor = neighbors[i];
                if (!visited.has(neighbor)) {
                    stack.push(neighbor);

                    stepsList.push({
                        description: `⬆️ <b>Push unvisited neighbor ${neighbor}</b> to stack (will process later).`,
                        logic: `if ${neighbor} not in visited:\n  stack.push(${neighbor})`,
                        stack: [...stack],
                        visited: [...visited],
                        active: node,
                        goal: null
                    });
                }
            }
        }
    }

    stepsList.push({
        description: `✅ <b>DFS Complete!</b> All reachable nodes explored by going deep into branches first.`,
        logic: `stack is empty\nDFS finished`,
        stack: [],
        visited: [...visited],
        active: null,
        goal: null,
        result: `<b>Traversal Order:</b> ${order.join(' → ')}<br><b>Total Nodes Visited:</b> ${visited.size}/${Object.keys(graph).length}`
    });

    return stepsList;
}

// ================= DIJKSTRA IMPLEMENTATION ================
function performDijkstra(startNode) {
    const distances = {};
    const visited = new Set();
    const stepsList = [];
    const nodes = Object.keys(graph);

    nodes.forEach(n => {
        distances[n] = n === startNode ? 0 : Infinity;
    });

    stepsList.push({
        description: `⚡ <b>Initialize Dijkstra</b> from <b>${startNode}</b>. Set distance to start as 0, all others as ∞.`,
        logic: `distance[${startNode}] = 0\nfor all other nodes: distance = ∞\nunvisited = all nodes`,
        distances: { ...distances },
        visited: [],
        active: startNode,
        goal: null
    });

    while (visited.size < nodes.length) {
        let minNode = null;
        let minDist = Infinity;

        for (let node of nodes) {
            if (!visited.has(node) && distances[node] < minDist) {
                minNode = node;
                minDist = distances[node];
            }
        }

        if (minNode === null || minDist === Infinity) break;

        visited.add(minNode);

        stepsList.push({
            description: `📍 <b>Select unvisited node ${minNode}</b> with smallest distance = <b>${minDist}</b>. Mark as visited.`,
            logic: `Find min distance node among unvisited\ncurrent = ${minNode}, distance = ${minDist}\nvisited.add(${minNode})`,
            distances: { ...distances },
            visited: [...visited],
            active: minNode,
            goal: null
        });

        const neighbors = graph[minNode] || [];
        for (let neighbor of neighbors) {
            const weight = graphWeights[`${minNode}-${neighbor}`] || 1;
            const newDist = distances[minNode] + weight;

            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;

                stepsList.push({
                    description: `🔄 <b>Relax edge ${minNode}→${neighbor}</b>: Distance = ${distances[minNode]} + ${weight} = <b>${newDist}</b> (improved from ∞)`,
                    logic: `new_dist = distance[${minNode}] + weight(${minNode}→${neighbor})\nnew_dist = ${distances[minNode]} + ${weight} = ${newDist}\ndistance[${neighbor}] = ${newDist}`,
                    distances: { ...distances },
                    visited: [...visited],
                    active: neighbor,
                    goal: null
                });
            }
        }
    }

    let resultText = `<b>Shortest Distances from ${startNode}:</b><br><table style="border-collapse:collapse; margin-top:10px;"><tr style="background:#f0f0f0;"><td style="border:1px solid #ccc;padding:8px; font-weight:bold;">Node</td><td style="border:1px solid #ccc;padding:8px; font-weight:bold;">Distance</td></tr>`;
    nodes.forEach(node => {
        resultText += `<tr><td style="border:1px solid #ccc;padding:8px;">${node}</td><td style="border:1px solid #ccc;padding:8px;">${distances[node] === Infinity ? '∞' : distances[node]}</td></tr>`;
    });
    resultText += `</table>`;

    stepsList.push({
        description: `✅ <b>Dijkstra Complete!</b> Found shortest paths from ${startNode} to all reachable nodes.`,
        logic: `All unvisited nodes are at distance ∞\nAlgorithm terminated`,
        distances: { ...distances },
        visited: [...visited],
        active: null,
        goal: null,
        result: resultText
    });

    return stepsList;
}

// ================= A* IMPLEMENTATION ================
function performAStar(startNode, goalNode) {
    const gScore = {};
    const fScore = {};
    const openSet = new Set([startNode]);
    const closedSet = new Set();
    const stepsList = [];
    const nodes = Object.keys(graph);
    const path = [];

    nodes.forEach(n => {
        gScore[n] = n === startNode ? 0 : Infinity;
        fScore[n] = n === startNode ? calculateHeuristic(n, goalNode) : Infinity;
    });

    stepsList.push({
        description: `🎯 <b>Initialize A*</b> from <b>${startNode}</b> to goal <b>${goalNode}</b>. Using heuristic to guide search!`,
        logic: `openSet = {${startNode}}\nclosedSet = {}\ng[${startNode}] = 0\nf[${startNode}] = h(${startNode}) = ${calculateHeuristic(startNode, goalNode)}\n\nf(node) = g(node) + h(node)\ng = actual cost from start\nh = heuristic estimate to goal`,
        openSet: [startNode],
        closedSet: [],
        active: startNode,
        goal: goalNode,
        distances: { ...fScore }
    });

    let foundPath = false;

    while (openSet.size > 0) {
        let current = null;
        let minF = Infinity;

        for (let node of openSet) {
            if (fScore[node] < minF) {
                minF = fScore[node];
                current = node;
            }
        }

        stepsList.push({
            description: `🔍 <b>Select node ${current}</b> from openSet with lowest f-score = <b>${fScore[current].toFixed(2)}</b>`,
            logic: `Find node in openSet with minimum f value\nf(${current}) = g(${current}) + h(${current}) = ${gScore[current]} + ${calculateHeuristic(current, goalNode).toFixed(2)} = ${fScore[current].toFixed(2)}`,
            openSet: [...openSet],
            closedSet: [...closedSet],
            active: current,
            goal: goalNode,
            distances: { ...fScore }
        });

        if (current === goalNode) {
            foundPath = true;
            path.push(current);

            stepsList.push({
                description: `✅ <b>GOAL FOUND!</b> Reached <b>${goalNode}</b>!`,
                logic: `current == goal\nReconstruct path to start`,
                openSet: [],
                closedSet: [...closedSet],
                active: current,
                goal: goalNode
            });

            break;
        }

        openSet.delete(current);
        closedSet.add(current);

        stepsList.push({
            description: `📍 <b>Process node ${current}</b>. Move from openSet to closedSet. Explore neighbors.`,
            logic: `openSet.remove(${current})\nclosedSet.add(${current})\nFor each neighbor:`,
            openSet: [...openSet],
            closedSet: [...closedSet],
            active: current,
            goal: goalNode
        });

        const neighbors = graph[current] || [];
        for (let neighbor of neighbors) {
            if (closedSet.has(neighbor)) continue;

            const weight = graphWeights[`${current}-${neighbor}`] || 1;
            const tentativeG = gScore[current] + weight;
            const hValue = calculateHeuristic(neighbor, goalNode);
            const tentativeF = tentativeG + hValue;

            if (!openSet.has(neighbor)) {
                openSet.add(neighbor);

                stepsList.push({
                    description: `✨ <b>Discover new node ${neighbor}</b>! Add to openSet.`,
                    logic: `${neighbor} not in openSet\nAdd to openSet\ng(${neighbor}) = ${tentativeG}\nh(${neighbor}) = ${hValue.toFixed(2)}\nf(${neighbor}) = ${tentativeF.toFixed(2)}`,
                    openSet: [...openSet],
                    closedSet: [...closedSet],
                    active: neighbor,
                    goal: goalNode,
                    distances: { ...fScore }
                });
            }

            if (tentativeG < gScore[neighbor]) {
                gScore[neighbor] = tentativeG;
                fScore[neighbor] = tentativeF;

                stepsList.push({
                    description: `🔄 <b>Better path to ${neighbor}</b> via ${current}! Update f-score.`,
                    logic: `newG = g(${current}) + weight(${current}→${neighbor})\nnewG = ${gScore[current]} + ${weight} = ${tentativeG}\nh(${neighbor}) = ${hValue.toFixed(2)}\nnewF = ${tentativeG} + ${hValue.toFixed(2)} = ${tentativeF.toFixed(2)}\nOld f(${neighbor}) = ${fScore[neighbor].toFixed(2)}`,
                    openSet: [...openSet],
                    closedSet: [...closedSet],
                    active: neighbor,
                    goal: goalNode,
                    distances: { ...fScore }
                });
            }
        }
    }

    let resultText = '';
    if (foundPath) {
        resultText = `<b>🎉 Path Found!</b><br><b>Start:</b> ${startNode}<br><b>Goal:</b> ${goalNode}<br><b>Total Distance:</b> ${gScore[goalNode]}<br><b>Notes:</b> A* uses heuristic to find path faster than Dijkstra!`;
    } else {
        resultText = `<b>❌ No Path Found</b> from ${startNode} to ${goalNode}`;
    }

    stepsList.push({
        description: `✅ <b>A* Complete!</b> ${foundPath ? `Found shortest path with heuristic guidance!` : 'No path exists.'}`,
        logic: `OpenSet empty or goal found\nA* finished`,
        openSet: [],
        closedSet: [...closedSet],
        active: null,
        goal: goalNode,
        result: resultText
    });

    return stepsList;
}

// ================= HEURISTIC FUNCTION ================
function calculateHeuristic(currentNode, goalNode) {
    const charDiff = Math.abs(currentNode.charCodeAt(0) - goalNode.charCodeAt(0));
    return charDiff * 0.5;
}

// ================= BELLMAN-FORD IMPLEMENTATION ================
function performBellmanFord(startNode) {
    const distances = {};
    const stepsList = [];
    const nodes = Object.keys(graph);

    nodes.forEach(n => {
        distances[n] = n === startNode ? 0 : Infinity;
    });

    stepsList.push({
        description: `📍 <b>Initialize Bellman-Ford</b> from <b>${startNode}</b>. Distance to start = 0, others = ∞.`,
        logic: `distance[${startNode}] = 0\nfor all other nodes: distance = ∞\nWill relax all edges ${nodes.length - 1} times`,
        distances: { ...distances },
        active: startNode,
        goal: null
    });

    for (let iteration = 0; iteration < nodes.length - 1; iteration++) {
        let updated = false;

        for (let node of nodes) {
            if (distances[node] === Infinity) continue;

            const neighbors = graph[node] || [];
            for (let neighbor of neighbors) {
                const weight = graphWeights[`${node}-${neighbor}`] || 1;
                const newDist = distances[node] + weight;

                if (newDist < distances[neighbor]) {
                    distances[neighbor] = newDist;
                    updated = true;

                    stepsList.push({
                        description: `🔄 <b>Iteration ${iteration + 1}:</b> Relax edge ${node}→${neighbor}. Distance = ${distances[node]} + ${weight} = <b>${newDist}</b>`,
                        logic: `for each edge (${node}→${neighbor}) with weight ${weight}:\n  new_dist = distance[${node}] + ${weight} = ${newDist}\n  if new_dist < distance[${neighbor}]:\n    distance[${neighbor}] = ${newDist}`,
                        distances: { ...distances },
                        active: neighbor,
                        goal: null
                    });
                }
            }
        }

        if (!updated) {
            stepsList.push({
                description: `⏭️ No updates in iteration ${iteration + 1}. All distances are final.`,
                logic: `No edge relaxed in this iteration\nCan terminate early`,
                distances: { ...distances },
                active: null,
                goal: null
            });
            break;
        }
    }

    let hasNegativeCycle = false;
    for (let node of nodes) {
        if (distances[node] === Infinity) continue;

        const neighbors = graph[node] || [];
        for (let neighbor of neighbors) {
            const weight = graphWeights[`${node}-${neighbor}`] || 1;
            if (distances[node] + weight < distances[neighbor]) {
                hasNegativeCycle = true;
                break;
            }
        }
        if (hasNegativeCycle) break;
    }

    let resultText = `<b>Shortest Distances from ${startNode}:</b><br><table style="border-collapse:collapse; margin-top:10px;"><tr style="background:#f0f0f0;"><td style="border:1px solid #ccc;padding:8px; font-weight:bold;">Node</td><td style="border:1px solid #ccc;padding:8px; font-weight:bold;">Distance</td></tr>`;
    nodes.forEach(node => {
        resultText += `<tr><td style="border:1px solid #ccc;padding:8px;">${node}</td><td style="border:1px solid #ccc;padding:8px;">${distances[node] === Infinity ? '∞' : distances[node]}</td></tr>`;
    });
    resultText += `</table>`;

    if (hasNegativeCycle) {
        resultText += `<br><b style="color:red;">⚠️ Warning: Negative cycle detected!</b> Distances may not be reliable.`;
    }

    stepsList.push({
        description: `✅ <b>Bellman-Ford Complete!</b> ${hasNegativeCycle ? 'Negative cycle detected!' : 'No negative cycles.'}`,
        logic: `All ${nodes.length - 1} iterations complete\nCheck for negative cycles`,
        distances: { ...distances },
        active: null,
        goal: null,
        result: resultText
    });

    return stepsList;
}

// ================= KRUSKAL'S MST ================
function performKruskal() {
    const stepsList = [];
    const edges = [];
    const nodes = Object.keys(graph);
    let mstWeight = 0;
    let mstEdges = [];

    const edgeSet = new Set();
    for (let node of nodes) {
        const neighbors = graph[node] || [];
        for (let neighbor of neighbors) {
            const edgeKey = [node, neighbor].sort().join('-');
            if (!edgeSet.has(edgeKey)) {
                edgeSet.add(edgeKey);
                const weight = graphWeights[`${node}-${neighbor}`] || 1;
                edges.push({ from: node, to: neighbor, weight });
            }
        }
    }

    edges.sort((a, b) => a.weight - b.weight);

    stepsList.push({
        description: `🌳 <b>Sort all ${edges.length} edges by weight</b> (ascending).`,
        logic: `edges.sort(by weight)\nEdges: ${edges.slice(0, Math.min(3, edges.length)).map(e => e.from + '-' + e.to + '(' + e.weight + ')').join(', ')}${edges.length > 3 ? '...' : ''}`,
        visited: [],
        active: null,
        goal: null
    });

    const uf = new UnionFind(nodes);

    edges.forEach(edge => {
        if (uf.union(edge.from, edge.to)) {
            mstWeight += edge.weight;
            mstEdges.push(`${edge.from}-${edge.to}`);

            stepsList.push({
                description: `✅ <b>Add edge ${edge.from}-${edge.to}</b> (weight: ${edge.weight}). Connects different components - no cycle!`,
                logic: `if find(${edge.from}) != find(${edge.to}):\n  Add edge to MST\n  union(${edge.from}, ${edge.to})\n  mst_weight += ${edge.weight}`,
                visited: [...mstEdges],
                active: `${edge.from}-${edge.to}`,
                goal: null
            });
        } else {
            stepsList.push({
                description: `❌ <b>Skip edge ${edge.from}-${edge.to}</b> (weight: ${edge.weight}). Both already in same component - would create cycle!`,
                logic: `if find(${edge.from}) == find(${edge.to}):\n  Skip (would create cycle)`,
                visited: [...mstEdges],
                active: null,
                goal: null
            });
        }
    });

    stepsList.push({
        description: `✅ <b>Kruskal's MST Complete!</b> Created tree with ${mstEdges.length} edges and minimum total weight.`,
        logic: `All edges processed\nMST complete with ${mstEdges.length} edges`,
        visited: [...mstEdges],
        active: null,
        goal: null,
        result: `<b>MST Edges:</b> ${mstEdges.join(', ')}<br><b>Total Weight:</b> ${mstWeight}<br><b>Edges in MST:</b> ${mstEdges.length} (need ${nodes.length - 1})`
    });

    return stepsList;
}

// ================= KAHN'S ALGORITHM ================
function performKahn() {
    const stepsList = [];
    const nodes = Object.keys(graph);
    const inDegree = {};
    const queue = [];
    const result = [];

    nodes.forEach(node => {
        inDegree[node] = 0;
    });

    nodes.forEach(node => {
        const neighbors = graph[node] || [];
        neighbors.forEach(neighbor => {
            inDegree[neighbor]++;
        });
    });

    nodes.forEach(node => {
        if (inDegree[node] === 0) {
            queue.push(node);
        }
    });

    stepsList.push({
        description: `📋 <b>Find all nodes with in-degree 0</b> (no incoming edges): [${queue.join(', ')}]`,
        logic: `for each node:\n  inDegree[node] = count of incoming edges\nqueue = nodes with inDegree 0`,
        queue: [...queue],
        visited: [],
        active: null,
        goal: null
    });

    while (queue.length > 0) {
        const node = queue.shift();
        result.push(node);

        stepsList.push({
            description: `📍 <b>Process node ${node}</b> (dequeue). Decrease in-degree of all its neighbors.`,
            logic: `node = queue.shift() = ${node}\nresult.push(${node})\nfor each neighbor of ${node}:\n  inDegree[neighbor] -= 1`,
            queue: [...queue],
            visited: [...result],
            active: node,
            goal: null
        });

        const neighbors = graph[node] || [];
        neighbors.forEach(neighbor => {
            inDegree[neighbor]--;

            stepsList.push({
                description: `📊 <b>Decrease in-degree of ${neighbor}</b>: ${inDegree[neighbor] + 1} → ${inDegree[neighbor]}`,
                logic: `inDegree[${neighbor}] -= 1\nif inDegree[${neighbor}] == 0:\n  queue.push(${neighbor})`,
                queue: [...queue],
                visited: [...result],
                active: neighbor,
                goal: null
            });

            if (inDegree[neighbor] === 0) {
                queue.push(neighbor);

                stepsList.push({
                    description: `✅ <b>In-degree of ${neighbor} is now 0!</b> Add to queue (ready to process).`,
                    logic: `if inDegree[${neighbor}] == 0:\n  queue.push(${neighbor})`,
                    queue: [...queue],
                    visited: [...result],
                    active: neighbor,
                    goal: null
                });
            }
        });
    }

    if (result.length === nodes.length) {
        stepsList.push({
            description: `✅ <b>Kahn's Complete! No cycles detected.</b> All nodes have valid topological order.`,
            logic: `len(result) == total_nodes\nNo cycle exists`,
            queue: [],
            visited: [...result],
            active: null,
            goal: null,
            result: `<b>Topological Order:</b> ${result.join(' → ')}<br><b>✅ No Cycles!</b> This is a valid DAG with ${nodes.length} vertices.`
        });
    } else {
        stepsList.push({
            description: `❌ <b>Cycle Detected!</b> Not all nodes could be processed.`,
            logic: `len(result) < total_nodes\nSome nodes still have in-degree > 0\nThis indicates a cycle`,
            queue: [],
            visited: [...result],
            active: null,
            goal: null,
            result: `<b>❌ Cycle Detected!</b><br>Processed: ${result.length}/${nodes.length} nodes<br>Remaining nodes: ${nodes.filter(n => !result.includes(n)).join(', ')}<br>These nodes are part of a cycle and cannot be ordered.`
        });
    }

    return stepsList;
}

// ================= RUN ALGORITHM ================
function runAlgorithm() {
    const algoSelect = document.getElementById('algoSelect').value;
    const graphInput = document.getElementById('graphInput').value;
    const startNode = document.getElementById('startNode').value.trim();
    const goalNodeInput = document.getElementById('goalNode').value.trim();

    if (!algoSelect) {
        alert('Please select an algorithm');
        return;
    }

    if (!graphInput || !startNode) {
        alert('Please enter graph and start node');
        return;
    }

    const algo = algorithmInfo[algoSelect];
    if (algo.needsGoal && !goalNodeInput) {
        alert(`This algorithm requires a Goal Node! ${algo.name} needs both start and goal.`);
        return;
    }

    const parsed = parseGraph(graphInput);
    graph = parsed.graph;
    graphWeights = parsed.weights;

    if (!graph[startNode]) {
        alert(`Start node "${startNode}" not found in graph`);
        return;
    }

    if (algo.needsGoal && !graph[goalNodeInput]) {
        alert(`Goal node "${goalNodeInput}" not found in graph`);
        return;
    }

    goalNode = goalNodeInput;

    try {
        if (algoSelect === 'bfs') {
            steps = performBFS(startNode);
        } else if (algoSelect === 'dfs') {
            steps = performDFS(startNode);
        } else if (algoSelect === 'dijkstra') {
            steps = performDijkstra(startNode);
        } else if (algoSelect === 'astar') {
            steps = performAStar(startNode, goalNodeInput);
        } else if (algoSelect === 'bellmanford') {
            steps = performBellmanFord(startNode);
        } else if (algoSelect === 'kruskal') {
            steps = performKruskal();
        } else if (algoSelect === 'kahn') {
            steps = performKahn();
        }

        currentStep = 0;
        renderStep();
    } catch (error) {
        alert('Error: ' + error.message);
        console.error(error);
    }
}

// ================= DATA STRUCTURE OPERATIONS ================
function initDataStructure() {
    const dsType = document.getElementById('dsSelect').value;
    const input = document.getElementById('dsInput').value;

    if (!dsType) {
        alert('Select a data structure');
        return;
    }

    if (!input) {
        alert('Enter data (comma-separated numbers)');
        return;
    }

    const data = input.split(',').map(x => x.trim()).filter(x => x);

    if (dsType === 'array') {
        steps = visualizeArray(data);
    } else if (dsType === 'linkedlist') {
        steps = visualizeLinkedList(data);
    } else if (dsType === 'stack') {
        steps = visualizeStack(data);
    } else if (dsType === 'queue') {
        steps = visualizeQueue(data);
    }

    currentStep = 0;
    renderStep();
}

// ================= PERFORM DS OPERATION ================
function performDSOperation(ds, operation) {
    const input = document.getElementById('dsInput').value;
    const data = input.split(',').map(x => x.trim()).filter(x => x);

    steps = [];

    if (ds === 'array') {
        if (operation === 'Create') {
            steps = visualizeArray(data);
        } else if (operation === 'Insert') {
            steps = visualizeInsert(data);
        } else if (operation === 'Delete') {
            steps = visualizeArrayDelete(data);
        } else if (operation === 'Search') {
            steps = visualizeSearch(data);
        }
    } else if (ds === 'linkedlist') {
        if (operation === 'Insert Head') {
            steps = visualizeInsertHead(data);
        } else if (operation === 'Insert Tail') {
            steps = visualizeInsertTail(data);
        } else if (operation === 'Delete') {
            steps = visualizeDelete(data);
        } else if (operation === 'Traverse') {
            steps = visualizeTraverse(data);
        }
    } else if (ds === 'stack') {
        if (operation === 'Push') {
            steps = visualizePush(data);
        } else if (operation === 'Pop') {
            steps = visualizePop(data);
        } else if (operation === 'Peek') {
            steps = visualizePeek(data);
        }
    } else if (ds === 'queue') {
        if (operation === 'Enqueue') {
            steps = visualizeEnqueue(data);
        } else if (operation === 'Dequeue') {
            steps = visualizeDequeue(data);
        } else if (operation === 'Peek') {
            steps = visualizeQueuePeek(data);
        }
    }

    currentStep = 0;
    if (steps.length > 0) {
        renderStep();
    }
}

// ================= LINKED LIST - INSERT HEAD ================
function visualizeInsertHead(data) {
    const stepsList = [];

    stepsList.push({
        description: `🔗 <b>Inserting at HEAD</b> (beginning of linked list). New node becomes head.`,
        logic: `newNode.next = head\nhead = newNode\nO(1) operation`,
        data: [],
        type: 'linkedlist',
        active: -1
    });

    let list = [];
    data.forEach((item, index) => {
        list.unshift(item);

        stepsList.push({
            description: `⬆️ <b>INSERT ${item}</b> at HEAD. New node links to old head.`,
            logic: `newNode = Node(${item})\nif head == NULL:\n  head = newNode\nelse:\n  newNode.next = head\n  head = newNode`,
            data: [...list],
            type: 'linkedlist',
            active: 0
        });
    });

    stepsList.push({
        description: `✅ <b>Insert Head Complete!</b> All elements inserted at head. First inserted element is now deepest.`,
        logic: `All head insertions finished\nLast inserted (${data[data.length - 1]}) is now head`,
        data: [...list],
        type: 'linkedlist',
        active: -1,
        result: `<b>Final Linked List (Head to Tail):</b> ${list.join(' → ')} → NULL<br><b>Head:</b> ${list[0]} (last inserted)<br><b>Time Complexity:</b> O(1) per insertion`
    });

    return stepsList;
}

// ================= LINKED LIST - INSERT TAIL ================
function visualizeInsertTail(data) {
    const stepsList = [];

    stepsList.push({
        description: `🔗 <b>Inserting at TAIL</b> (end of linked list). Append to last node.`,
        logic: `tail.next = newNode\ntail = newNode\nO(n) operation`,
        data: [],
        type: 'linkedlist',
        active: -1
    });

    let list = [];
    data.forEach((item, index) => {
        list.push(item);

        stepsList.push({
            description: `⬇️ <b>INSERT ${item}</b> at TAIL. Old tail links to new node.`,
            logic: `newNode = Node(${item})\nif head == NULL:\n  head = newNode\nelse:\n  tail.next = newNode\n  tail = newNode`,
            data: [...list],
            type: 'linkedlist',
            active: list.length - 1
        });
    });

    stepsList.push({
        description: `✅ <b>Insert Tail Complete!</b> All elements inserted in order. First element is head.`,
        logic: `All tail insertions finished\nList order maintained`,
        data: [...list],
        type: 'linkedlist',
        active: -1,
        result: `<b>Final Linked List (Head to Tail):</b> ${list.join(' → ')} → NULL<br><b>Head:</b> ${list[0]}<br><b>Tail:</b> ${list[list.length - 1]}<br><b>Time Complexity:</b> O(n) per insertion`
    });

    return stepsList;
}

// ================= LINKED LIST - DELETE ================
function visualizeDelete(data) {
    const stepsList = [];
    let list = [...data];

    stepsList.push({
        description: `🔗 <b>Deleting from Linked List</b>. Remove nodes one by one.`,
        logic: `Delete nodes starting from head\nprev.next = current.next\nfree(current)\nO(n) operation per delete`,
        data: [...list],
        type: 'linkedlist',
        active: -1
    });

    if (list.length > 0) {
        const deleted = list.shift();

        stepsList.push({
            description: `❌ <b>DELETE HEAD: ${deleted}</b>. Remove first node, second node becomes new head.`,
            logic: `deleted = head\nhead = head.next\nfree(deleted)\nNode ${deleted} removed`,
            data: [...list],
            type: 'linkedlist',
            active: 0
        });
    }

    if (list.length > 1) {
        const midIndex = Math.floor(list.length / 2);
        const deleted = list[midIndex];
        list.splice(midIndex, 1);

        stepsList.push({
            description: `❌ <b>DELETE MIDDLE: ${deleted}</b>. Find previous node, link it to next node.`,
            logic: `prev = traverse to node before target\ndeleted = prev.next\nprev.next = deleted.next\nfree(deleted)`,
            data: [...list],
            type: 'linkedlist',
            active: midIndex - 1
        });
    }

    stepsList.push({
        description: `✅ <b>Delete Complete!</b> Nodes removed from list.`,
        logic: `All deletions finished`,
        data: [...list],
        type: 'linkedlist',
        active: -1,
        result: `<b>Remaining List:</b> ${list.length > 0 ? list.join(' → ') + ' → NULL' : 'Empty List (NULL)'}<br><b>Nodes Deleted:</b> ${data.length - list.length}<br><b>Time Complexity:</b> O(n) search + O(1) delete`
    });

    return stepsList;
}

// ================= LINKED LIST - TRAVERSE ================
function visualizeTraverse(data) {
    const stepsList = [];

    stepsList.push({
        description: `🔗 <b>Traversing Linked List</b> from head to tail. Visit each node once.`,
        logic: `current = head\nwhile current != NULL:\n  process(current)\n  current = current.next\nO(n) operation`,
        data: [...data],
        type: 'linkedlist',
        active: -1
    });

    let visited = [];
    data.forEach((item, index) => {
        visited.push(item);

        stepsList.push({
            description: `👣 <b>Visit node ${item}</b> at position ${index}. Move to next node via pointer.`,
            logic: `current = current.next\nprocess(${item})\nadd ${item} to traversal order`,
            data: [...data],
            type: 'linkedlist',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Traverse Complete!</b> Visited all nodes from head to tail.`,
        logic: `current.next == NULL\nTraversal finished`,
        data: [...data],
        type: 'linkedlist',
        active: -1,
        result: `<b>Traversal Order (Head to Tail):</b> ${visited.join(' → ')} → NULL<br><b>Total Nodes Visited:</b> ${visited.length}<br><b>Time Complexity:</b> O(n)`
    });

    return stepsList;
}

// ================= ARRAY VISUALIZATION ================
function visualizeArray(data) {
    const stepsList = [];

    stepsList.push({
        description: `📋 <b>Creating Array</b> with ${data.length} elements.`,
        logic: `array = []\narray.size = 0`,
        data: [],
        type: 'array',
        active: -1
    });

    data.forEach((item, index) => {
        stepsList.push({
            description: `➕ <b>Add element ${item}</b> at index <b>[${index}]</b>. Array size increases.`,
            logic: `array[${index}] = ${item}\narray.size = ${index + 1}`,
            data: data.slice(0, index + 1),
            type: 'array',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Array Complete!</b> All ${data.length} elements stored in contiguous memory.`,
        logic: `Array creation finished\nElements: ${data.length}`,
        data: [...data],
        type: 'array',
        active: -1,
        result: `<b>Array:</b> [${data.join(', ')}]<br><b>Size:</b> ${data.length}<br><b>Time Complexity:</b> O(1) access, O(n) insert/delete`
    });

    return stepsList;
}

// ================= ARRAY - INSERT ================
function visualizeInsert(data) {
    const stepsList = [];
    const arr = [...data];

    stepsList.push({
        description: `📋 <b>Inserting into Array</b>. Will insert new element and shift others.`,
        logic: `Insert value at position\nShift elements: O(n)`,
        data: [...arr],
        type: 'array',
        active: -1
    });

    const insertIndex = 1;
    const insertValue = '99';
    arr.splice(insertIndex, 0, insertValue);

    stepsList.push({
        description: `➕ <b>INSERT 99 at index [${insertIndex}]</b>. Shift elements to the right.`,
        logic: `for i from end to ${insertIndex}:\n  array[i+1] = array[i]\narray[${insertIndex}] = 99`,
        data: [...arr],
        type: 'array',
        active: insertIndex,
        result: `<b>Array after insert:</b> [${arr.join(', ')}]<br><b>Inserted Value:</b> 99<br><b>Time Complexity:</b> O(n)`
    });

    return stepsList;
}

// ================= ARRAY - DELETE ================
function visualizeArrayDelete(data) {
    const stepsList = [];
    const arr = [...data];

    stepsList.push({
        description: `📋 <b>Deleting from Array</b>. Will remove element and shift others.`,
        logic: `Delete element at position\nShift elements: O(n)`,
        data: [...arr],
        type: 'array',
        active: -1
    });

    const deleteIndex = Math.floor(arr.length / 2);
    const deleted = arr[deleteIndex];
    arr.splice(deleteIndex, 1);

    stepsList.push({
        description: `❌ <b>DELETE element at index [${deleteIndex}] = ${deleted}</b>. Shift remaining elements left.`,
        logic: `deleted = array[${deleteIndex}]\nfor i from ${deleteIndex} to end:\n  array[i] = array[i+1]`,
        data: [...arr],
        type: 'array',
        active: deleteIndex,
        result: `<b>Array after delete:</b> [${arr.join(', ')}]<br><b>Deleted Value:</b> ${deleted}<br><b>Time Complexity:</b> O(n)`
    });

    return stepsList;
}

// ================= ARRAY - SEARCH ================
function visualizeSearch(data) {
    const stepsList = [];
    const searchValue = data[Math.floor(data.length / 2)];

    stepsList.push({
        description: `📋 <b>Searching Array for ${searchValue}</b>.`,
        logic: `Linear search: O(n)\nCheck each element`,
        data: [...data],
        type: 'array',
        active: -1
    });

    let found = false;
    let foundIndex = -1;

    for (let i = 0; i < data.length; i++) {
        stepsList.push({
            description: `🔍 <b>Checking index [${i}] = ${data[i]}</b>`,
            logic: `if array[${i}] == ${searchValue}:`,
            data: [...data],
            type: 'array',
            active: i
        });

        if (data[i] === searchValue) {
            found = true;
            foundIndex = i;
            break;
        }
    }

    const result = found 
        ? `<b>✅ Found!</b> ${searchValue} at index [${foundIndex}]<br><b>Time Complexity:</b> O(n) worst case`
        : `<b>❌ Not Found!</b> ${searchValue} not in array<br><b>Time Complexity:</b> O(n)`;

    stepsList.push({
        description: `✅ <b>Search Complete!</b>`,
        logic: `Search finished`,
        data: [...data],
        type: 'array',
        active: foundIndex,
        result: result
    });

    return stepsList;
}

// ================= LINKED LIST VISUALIZATION ================
function visualizeLinkedList(data) {
    const stepsList = [];

    stepsList.push({
        description: `🔗 <b>Creating Linked List</b> with ${data.length} nodes.`,
        logic: `head = NULL\nlink nodes together with pointers`,
        data: [],
        type: 'linkedlist',
        active: -1
    });

    data.forEach((item, index) => {
        stepsList.push({
            description: `➕ <b>Create node ${item}</b> and link it to chain.`,
            logic: `newNode = Node(${item})\nif head == NULL:\n  head = newNode\nelse:\n  tail.next = newNode\ntail = newNode`,
            data: data.slice(0, index + 1),
            type: 'linkedlist',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Linked List Complete!</b> All nodes linked, last node points to NULL.`,
        logic: `All nodes linked\ntail.next = NULL`,
        data: [...data],
        type: 'linkedlist',
        active: -1,
        result: `<b>Linked List:</b> ${data.join(' → ')} → NULL<br><b>Length:</b> ${data.length}<br><b>Time Complexity:</b> O(n) access, O(1) insert/delete (if position known)`
    });

    return stepsList;
}

// ================= STACK VISUALIZATION ================
function visualizeStack(data) {
    const stepsList = [];

    stepsList.push({
        description: `📚 <b>Creating Stack</b> (LIFO - Last In First Out).`,
        logic: `stack = []\ntop = -1`,
        data: [],
        type: 'stack',
        active: -1
    });

    data.forEach((item, index) => {
        stepsList.push({
            description: `⬆️ <b>PUSH ${item}</b> onto stack. New element becomes top.`,
            logic: `top += 1\nstack[top] = ${item}`,
            data: data.slice(0, index + 1),
            type: 'stack',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Stack Complete!</b> ${data[data.length - 1]} is at top.`,
        logic: `Stack creation finished\ntop = ${data.length - 1}`,
        data: [...data],
        type: 'stack',
        active: -1,
        result: `<b>Stack (Top to Bottom):</b> ${[...data].reverse().join(' | ')}<br><b>Size:</b> ${data.length}<br><b>Top Element:</b> ${data[data.length - 1]}`
    });

    return stepsList;
}

// ================= STACK PUSH ================
function visualizePush(data) {
    const stepsList = [];

    stepsList.push({
        description: `📚 <b>Pushing elements onto Stack</b> (LIFO).`,
        data: [],
        type: 'stack',
        active: -1
    });

    data.forEach((item, index) => {
        const stack = data.slice(0, index + 1);
        stepsList.push({
            description: `⬆️ <b>PUSH ${item}</b> onto stack (becomes new top).`,
            logic: `top = stack.size\nstack.push(${item})\nstack[top] = ${item}`,
            data: [...stack],
            type: 'stack',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Push Complete!</b> All elements added.`,
        logic: `All pushes finished`,
        data: [...data],
        type: 'stack',
        active: -1,
        result: `<b>Final Stack (Top to Bottom):</b> ${[...data].reverse().join(' | ')}<br><b>Top:</b> ${data[data.length - 1]}`
    });

    return stepsList;
}

// ================= STACK POP ================
function visualizePop(data) {
    const stepsList = [];
    const stack = [...data];

    stepsList.push({
        description: `📚 <b>Popping elements from Stack</b> (LIFO - Last In First Out).`,
        data: [...stack],
        type: 'stack',
        active: -1
    });

    let poppedOrder = [];
    while (stack.length > 0) {
        const item = stack.pop();
        poppedOrder.push(item);

        stepsList.push({
            description: `⬇️ <b>POP ${item}</b> from stack (was at top). Remove from top.`,
            logic: `item = stack[top]\nstack.pop()\ntop -= 1`,
            data: [...stack],
            type: 'stack',
            active: stack.length
        });
    }

    stepsList.push({
        description: `✅ <b>Pop Complete!</b> Stack is empty.`,
        logic: `Stack empty`,
        data: [],
        type: 'stack',
        active: -1,
        result: `<b>Popped Order (LIFO):</b> ${poppedOrder.join(' → ')}<br><b>Notice:</b> Last pushed (${poppedOrder[0]}) was popped first!`
    });

    return stepsList;
}

// ================= STACK PEEK ================
function visualizePeek(data) {
    const stepsList = [];

    stepsList.push({
        description: `📚 <b>Peek at Stack Top</b> (view without removing).`,
        data: [...data],
        type: 'stack',
        active: -1
    });

    stepsList.push({
        description: `👁️ <b>PEEK:</b> Top element is <b>${data[data.length - 1]}</b>. Don't remove it.`,
        logic: `top_element = stack[top]\nreturn top_element\n(stack unchanged)`,
        data: [...data],
        type: 'stack',
        active: data.length - 1,
        result: `<b>Top Element:</b> ${data[data.length - 1]}<br><b>Stack:</b> ${[...data].reverse().join(' | ')}<br><b>Note:</b> Stack unchanged after peek`
    });

    return stepsList;
}

// ================= QUEUE VISUALIZATION ================
function visualizeQueue(data) {
    const stepsList = [];

    stepsList.push({
        description: `🚶 <b>Creating Queue</b> (FIFO - First In First Out).`,
        logic: `queue = []\nfront = 0\nrear = -1`,
        data: [],
        type: 'queue',
        active: -1
    });

    data.forEach((item, index) => {
        stepsList.push({
            description: `➕ <b>Add ${item}</b> at back. Rear pointer moves.`,
            logic: `rear += 1\nqueue[rear] = ${item}`,
            data: data.slice(0, index + 1),
            type: 'queue',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Queue Complete!</b> ${data[0]} is at front, ${data[data.length - 1]} is at back.`,
        logic: `Queue creation finished`,
        data: [...data],
        type: 'queue',
        active: -1,
        result: `<b>Queue (Front to Back):</b> ${data.join(' | ')}<br><b>Front:</b> ${data[0]} | <b>Back:</b> ${data[data.length - 1]}`
    });

    return stepsList;
}

// ================= QUEUE ENQUEUE ================
function visualizeEnqueue(data) {
    const stepsList = [];

    stepsList.push({
        description: `🚶 <b>Enqueueing elements</b> into Queue (FIFO).`,
        data: [],
        type: 'queue',
        active: -1
    });

    data.forEach((item, index) => {
        const queue = data.slice(0, index + 1);
        stepsList.push({
            description: `➕ <b>ENQUEUE ${item}</b> at back. Rear pointer moves forward.`,
            logic: `rear += 1\nqueue[rear] = ${item}`,
            data: [...queue],
            type: 'queue',
            active: index
        });
    });

    stepsList.push({
        description: `✅ <b>Enqueue Complete!</b> All elements added to back.`,
        logic: `All enqueues finished`,
        data: [...data],
        type: 'queue',
        active: -1,
        result: `<b>Final Queue (Front to Back):</b> ${data.join(' | ')}<br><b>Front:</b> ${data[0]} (removed first)<br><b>Back:</b> ${data[data.length - 1]} (removed last)`
    });

    return stepsList;
}

// ================= QUEUE DEQUEUE ================
function visualizeDequeue(data) {
    const stepsList = [];
    const queue = [...data];

    stepsList.push({
        description: `🚶 <b>Dequeueing elements</b> from Queue (FIFO - First In First Out).`,
        data: [...queue],
        type: 'queue',
        active: -1
    });

    let dequeuedOrder = [];
    while (queue.length > 0) {
        const item = queue.shift();
        dequeuedOrder.push(item);

        stepsList.push({
            description: `⬅️ <b>DEQUEUE ${item}</b> from front. Front pointer moves.`,
            logic: `item = queue[front]\nfront += 1\nreturn item`,
            data: [...queue],
            type: 'queue',
            active: 0
        });
    }

    stepsList.push({
        description: `✅ <b>Dequeue Complete!</b> Queue is empty.`,
        logic: `Queue empty`,
        data: [],
        type: 'queue',
        active: -1,
        result: `<b>Dequeued Order (FIFO):</b> ${dequeuedOrder.join(' → ')}<br><b>Notice:</b> First enqueued (${dequeuedOrder[0]}) was dequeued first!`
    });

    return stepsList;
}

// ================= QUEUE PEEK ================
function visualizeQueuePeek(data) {
    const stepsList = [];

    stepsList.push({
        description: `🚶 <b>Peek at Queue Front</b> (view without removing).`,
        data: [...data],
        type: 'queue',
        active: -1
    });

    stepsList.push({
        description: `👁️ <b>PEEK:</b> Front element is <b>${data[0]}</b>. Don't remove it.`,
        logic: `front_element = queue[front]\nreturn front_element\n(queue unchanged)`,
        data: [...data],
        type: 'queue',
        active: 0,
        result: `<b>Front Element:</b> ${data[0]}<br><b>Queue:</b> ${data.join(' | ')}<br><b>Note:</b> Queue unchanged after peek`
    });

    return stepsList;
}

// ================= RENDER STEP ================
function renderStep() {
    if (steps.length === 0) return;

    const step = steps[currentStep];

    document.getElementById('stepCounter').textContent = `Step ${currentStep + 1} / ${steps.length}`;
    document.getElementById('stepDescription').innerHTML = step.description;

    const logicBox = document.getElementById('stepLogicBox');
    if (step.logic) {
        logicBox.style.display = 'block';
        document.getElementById('stepLogicText').textContent = step.logic;
    } else {
        logicBox.style.display = 'none';
    }

    const resultPanel = document.getElementById('resultPanel');
    if (step.result) {
        resultPanel.style.display = 'block';
        document.getElementById('resultContent').innerHTML = step.result;
    } else {
        resultPanel.style.display = 'none';
    }

    const stateDisplay = document.getElementById('stateDisplay');
    let stateHTML = '';

    if (step.queue) {
        stateHTML += `<b>Queue:</b> [${step.queue.join(', ')}]<br>`;
    }
    if (step.stack) {
        stateHTML += `<b>Stack (Top to Bottom):</b><br>`;
        step.stack.forEach((item, idx) => {
            stateHTML += `&nbsp;&nbsp;[${item}]${idx === step.stack.length - 1 ? ' ← Top' : ''}<br>`;
        });
    }
    if (step.distances) {
        stateHTML += `<b>Distances/f-scores:</b><br>`;
        Object.entries(step.distances).forEach(([node, dist]) => {
            if (typeof dist === 'number') {
                stateHTML += `${node}: ${dist === Infinity ? '∞' : dist.toFixed(2)}<br>`;
            }
        });
    }
    if (step.openSet && step.openSet.length > 0) {
        stateHTML += `<b>Open Set:</b> {${step.openSet.join(', ')}}<br>`;
    }
    if (step.closedSet && step.closedSet.length > 0) {
        stateHTML += `<b>Closed Set:</b> {${step.closedSet.join(', ')}}<br>`;
    }
    if (step.visited && step.visited.length > 0) {
        stateHTML += `<b>Visited Nodes:</b> {${step.visited.join(', ')}}<br>`;
    }

    stateDisplay.innerHTML = stateHTML || '<em>No state info</em>';

    if (step.type) {
        drawDataStructure(step);
    } else {
        drawGraph(step);
    }
}

// ================= DRAW DATA STRUCTURE ================
function drawDataStructure(step) {
    const canvas = document.getElementById('visualizationCanvas');
    canvas.innerHTML = '';

    if (step.type === 'array') {
        drawArray(step, canvas);
    } else if (step.type === 'linkedlist') {
        drawLinkedList(step, canvas);
    } else if (step.type === 'stack') {
        drawStack(step, canvas);
    } else if (step.type === 'queue') {
        drawQueue(step, canvas);
    }
}

// ================= DRAW ARRAY ================
function drawArray(step, canvas) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", Math.max(600, step.data.length * 70 + 40));
    svg.setAttribute("height", 150);

    let x = 20;
    step.data.forEach((item, idx) => {
        const rect = document.createElementNS(svg.namespaceURI, "rect");
        rect.setAttribute("x", x);
        rect.setAttribute("y", 50);
        rect.setAttribute("width", 50);
        rect.setAttribute("height", 50);
        rect.setAttribute("fill", idx === step.active ? "#ff9800" : "#4caf50");
        rect.setAttribute("stroke", "#333");
        rect.setAttribute("stroke-width", "2");
        svg.appendChild(rect);

        const text = document.createElementNS(svg.namespaceURI, "text");
        text.setAttribute("x", x + 25);
        text.setAttribute("y", 80);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("font-size", "18");
        text.textContent = item;
        svg.appendChild(text);

        const indexText = document.createElementNS(svg.namespaceURI, "text");
        indexText.setAttribute("x", x + 25);
        indexText.setAttribute("y", 120);
        indexText.setAttribute("text-anchor", "middle");
        indexText.setAttribute("fill", "#333");
        indexText.setAttribute("font-size", "12");
        indexText.textContent = `[${idx}]`;
        svg.appendChild(indexText);

        x += 70;
    });

    canvas.appendChild(svg);
}

// ================= DRAW LINKED LIST ================
function drawLinkedList(step, canvas) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", Math.max(600, step.data.length * 100 + 40));
    svg.setAttribute("height", 150);

    let x = 20;
    step.data.forEach((item, idx) => {
        const rect = document.createElementNS(svg.namespaceURI, "rect");
        rect.setAttribute("x", x);
        rect.setAttribute("y", 50);
        rect.setAttribute("width", 50);
        rect.setAttribute("height", 50);
        rect.setAttribute("fill", idx === step.active ? "#ff9800" : "#2196f3");
        rect.setAttribute("stroke", "#333");
        rect.setAttribute("stroke-width", "2");
        svg.appendChild(rect);

        const text = document.createElementNS(svg.namespaceURI, "text");
        text.setAttribute("x", x + 25);
        text.setAttribute("y", 80);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        text.textContent = item;
        svg.appendChild(text);

        if (idx < step.data.length - 1) {
            const arrow = document.createElementNS(svg.namespaceURI, "line");
            arrow.setAttribute("x1", x + 50);
            arrow.setAttribute("y1", 75);
            arrow.setAttribute("x2", x + 70);
            arrow.setAttribute("y2", 75);
            arrow.setAttribute("stroke", "#333");
            arrow.setAttribute("stroke-width", "2");
            svg.appendChild(arrow);

            const arrowHead = document.createElementNS(svg.namespaceURI, "polygon");
            arrowHead.setAttribute("points", `${x + 70},75 ${x + 75},72 ${x + 75},78`);
            arrowHead.setAttribute("fill", "#333");
            svg.appendChild(arrowHead);
        } else {
            const nullText = document.createElementNS(svg.namespaceURI, "text");
            nullText.setAttribute("x", x + 65);
            nullText.setAttribute("y", 75);
            nullText.setAttribute("fill", "#333");
            nullText.setAttribute("font-size", "14");
            nullText.setAttribute("font-weight", "bold");
            nullText.textContent = "→ NULL";
            svg.appendChild(nullText);
        }

        x += 100;
    });

    canvas.appendChild(svg);
}

// ================= DRAW STACK ================
function drawStack(step, canvas) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", 200);
    svg.setAttribute("height", Math.max(300, step.data.length * 70 + 40));

    let y = 20;
    const boxHeight = 60;
    const boxWidth = 100;

    const title = document.createElementNS(svg.namespaceURI, "text");
    title.setAttribute("x", 100);
    title.setAttribute("y", y);
    title.setAttribute("text-anchor", "middle");
    title.setAttribute("font-weight", "bold");
    title.setAttribute("font-size", "14");
    title.textContent = "Stack (Top ↓)";
    svg.appendChild(title);

    y += 30;

    [...step.data].reverse().forEach((item, idx) => {
        const rect = document.createElementNS(svg.namespaceURI, "rect");
        rect.setAttribute("x", 50);
        rect.setAttribute("y", y);
        rect.setAttribute("width", boxWidth);
        rect.setAttribute("height", boxHeight);
        rect.setAttribute("fill", idx === 0 ? "#ff9800" : "#e91e63");
        rect.setAttribute("stroke", "#333");
        rect.setAttribute("stroke-width", "2");
        svg.appendChild(rect);

        const text = document.createElementNS(svg.namespaceURI, "text");
        text.setAttribute("x", 100);
        text.setAttribute("y", y + boxHeight / 2);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("font-size", "18");
        text.textContent = item;
        svg.appendChild(text);

        y += boxHeight + 10;
    });

    const bottomText = document.createElementNS(svg.namespaceURI, "text");
    bottomText.setAttribute("x", 100);
    bottomText.setAttribute("y", y);
    bottomText.setAttribute("text-anchor", "middle");
    bottomText.setAttribute("font-weight", "bold");
    bottomText.setAttribute("font-size", "12");
    bottomText.textContent = "(↑ Bottom)";
    svg.appendChild(bottomText);

    canvas.appendChild(svg);
}

// ================= DRAW QUEUE ================
function drawQueue(step, canvas) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", Math.max(600, step.data.length * 80 + 100));
    svg.setAttribute("height", 150);

    const title = document.createElementNS(svg.namespaceURI, "text");
    title.setAttribute("x", 50);
    title.setAttribute("y", 20);
    title.setAttribute("font-weight", "bold");
    title.setAttribute("font-size", "14");
    title.textContent = "← Front";
    svg.appendChild(title);

    let x = 20;
    step.data.forEach((item, idx) => {
        const rect = document.createElementNS(svg.namespaceURI, "rect");
        rect.setAttribute("x", x);
        rect.setAttribute("y", 50);
        rect.setAttribute("width", 60);
        rect.setAttribute("height", 60);
        rect.setAttribute("fill", idx === 0 ? "#ff9800" : "#9c27b0");
        rect.setAttribute("stroke", "#333");
        rect.setAttribute("stroke-width", "2");
        svg.appendChild(rect);

        const text = document.createElementNS(svg.namespaceURI, "text");
        text.setAttribute("x", x + 30);
        text.setAttribute("y", 85);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("font-size", "18");
        text.textContent = item;
        svg.appendChild(text);

        if (idx < step.data.length - 1) {
            const arrow = document.createElementNS(svg.namespaceURI, "line");
            arrow.setAttribute("x1", x + 60);
            arrow.setAttribute("y1", 80);
            arrow.setAttribute("x2", x + 75);
            arrow.setAttribute("y2", 80);
            arrow.setAttribute("stroke", "#333");
            arrow.setAttribute("stroke-width", "2");
            svg.appendChild(arrow);

            const arrowHead = document.createElementNS(svg.namespaceURI, "polygon");
            arrowHead.setAttribute("points", `${x + 75},80 ${x + 80},77 ${x + 80},83`);
            arrowHead.setAttribute("fill", "#333");
            svg.appendChild(arrowHead);
        }

        x += 80;
    });

    const backText = document.createElementNS(svg.namespaceURI, "text");
    backText.setAttribute("x", x + 20);
    backText.setAttribute("y", 85);
    backText.setAttribute("font-weight", "bold");
    backText.setAttribute("font-size", "12");
    backText.textContent = "Back →";
    svg.appendChild(backText);

    canvas.appendChild(svg);
}

// ================= DRAW GRAPH ================
function drawGraph(step) {
    const canvas = document.getElementById('visualizationCanvas');
    canvas.innerHTML = '';

    const nodes = Object.keys(graph);
    if (nodes.length === 0) return;

    const radius = 120;
    const cx = 300;
    const cy = 200;
    const pos = {};

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", 600);
    svg.setAttribute("height", 400);

    nodes.forEach((n, i) => {
        const angle = (i / nodes.length) * 2 * Math.PI;
        pos[n] = {
            x: cx + radius * Math.cos(angle),
            y: cy + radius * Math.sin(angle)
        };
    });

    nodes.forEach(n => {
        const neighbors = graph[n] || [];
        neighbors.forEach(m => {
            const line = document.createElementNS(svg.namespaceURI, "line");
            line.setAttribute("x1", pos[n].x);
            line.setAttribute("y1", pos[n].y);
            line.setAttribute("x2", pos[m].x);
            line.setAttribute("y2", pos[m].y);
            line.setAttribute("stroke", "#999");
            line.setAttribute("stroke-width", "2");
            svg.appendChild(line);

            if (graphWeights[`${n}-${m}`]) {
                const midX = (pos[n].x + pos[m].x) / 2;
                const midY = (pos[n].y + pos[m].y) / 2;
                const weight = document.createElementNS(svg.namespaceURI, "text");
                weight.setAttribute("x", midX);
                weight.setAttribute("y", midY - 8);
                weight.setAttribute("text-anchor", "middle");
                weight.setAttribute("font-size", "12");
                weight.setAttribute("fill", "#e74c3c");
                weight.setAttribute("font-weight", "bold");
                weight.textContent = graphWeights[`${n}-${m}`];
                svg.appendChild(weight);
            }
        });
    });

    nodes.forEach(n => {
        const circle = document.createElementNS(svg.namespaceURI, "circle");
        circle.setAttribute("cx", pos[n].x);
        circle.setAttribute("cy", pos[n].y);
        circle.setAttribute("r", 25);
        
        let fillColor = "#2196f3";
        if (step.active === n) {
            fillColor = "#ff9800";
        } else if (step.visited && step.visited.includes(n)) {
            fillColor = "#4caf50";
        } else if (step.goal === n) {
            fillColor = "#f44336";
        }
        
        circle.setAttribute("fill", fillColor);
        circle.setAttribute("stroke", "#333");
        circle.setAttribute("stroke-width", "2");
        svg.appendChild(circle);

        const text = document.createElementNS(svg.namespaceURI, "text");
        text.setAttribute("x", pos[n].x);
        text.setAttribute("y", pos[n].y + 6);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "white");
        text.setAttribute("font-weight", "bold");
        text.setAttribute("font-size", "16");
        text.textContent = n;
        svg.appendChild(text);
    });

    canvas.appendChild(svg);
}

// ================= NAVIGATION ================
function nextStep() {
    if (steps && currentStep < steps.length - 1) {
        currentStep++;
        renderStep();
    }
}

function previousStep() {
    if (steps && currentStep > 0) {
        currentStep--;
        renderStep();
    }
}

function resetVisualization() {
    steps = [];
    currentStep = 0;
    document.getElementById('stepCounter').textContent = 'Step: 0 / 0';
    document.getElementById('stepDescription').textContent = 'Click "Run Algorithm" or operation button to start';
    document.getElementById('visualizationCanvas').innerHTML = '';
    document.getElementById('stateDisplay').innerHTML = '';
    document.getElementById('stepLogicBox').style.display = 'none';
    document.getElementById('resultPanel').style.display = 'none';
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateAlgoInfo();
    updateDSInfo();
});