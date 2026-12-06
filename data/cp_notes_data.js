window.CP_DATA = {
  "topics": [
    {
      "folder": "Bit Manipulation",
      "label": "Bit Manipulation",
      "labTitle": "32-Bit Binary & Submask Playground",
      "tagline": "Base-2, two's complement, O(1) bit hacks, submask iteration, and XOR algebra.",
      "applications": [
        "O(1) subset membership, toggling, lowest-set-bit isolation (x & -x), and power-of-2 checks.",
        "Enumerating all submasks of all masks in O(3^N) using s = (s - 1) & mask.",
        "XOR prefix sums and bit-by-bit independence for linear-time sum/XOR optimization."
      ],
      "codeforces": [
        {
          "name": "Raising Bacteria",
          "code": "579A",
          "note": "Minimum additions equals popcount(x).",
          "url": "https://codeforces.com/problemset/problem/579/A"
        },
        {
          "name": "XORwice",
          "code": "1421A",
          "note": "Minimize (a ^ x) + (b ^ x) = a ^ b bit-by-bit.",
          "url": "https://codeforces.com/problemset/problem/1421/A"
        },
        {
          "name": "Rock and Lever",
          "code": "1420B",
          "note": "a & b >= a ^ b iff MSB(a) == MSB(b).",
          "url": "https://codeforces.com/problemset/problem/1420/B"
        },
        {
          "name": "AND 0, Sum Big",
          "code": "1514B",
          "note": "Bitwise independence across k bit columns.",
          "url": "https://codeforces.com/problemset/problem/1514/B"
        },
        {
          "name": "Little Girl and Maximum XOR",
          "code": "276D",
          "note": "Find highest differing bit between L and R.",
          "url": "https://codeforces.com/problemset/problem/276/D"
        }
      ]
    },
    {
      "folder": "Bitmask DP",
      "label": "Bitmask DP",
      "labTitle": "Bitmask Subset & TSP Transition Explorer",
      "tagline": "Subset state compression for N ≤ 20, Hamiltonian paths/cycles, and SOS-style transitions.",
      "applications": [
        "TSP, Hamiltonian paths/cycles (canonical smallest vertex avoids overcounting).",
        "Minimum bucket/elevator packing via pair-state DP (rides, weight).",
        "Prime-factor parity compression (numbers ≤ 70 reduce to 19-bit masks)."
      ],
      "codeforces": [
        {
          "name": "A Simple Task",
          "code": "11D",
          "note": "Count undirected simple cycles via canonical start vertex.",
          "url": "https://codeforces.com/problemset/problem/11/D"
        },
        {
          "name": "Looking for Order",
          "code": "8C",
          "note": "Pick up ≤ 2 items per trip; break symmetry with lowest unset bit.",
          "url": "https://codeforces.com/problemset/problem/8/C"
        },
        {
          "name": "Square Subsets",
          "code": "895C",
          "note": "19 primes ≤ 70 form bitmask parity states.",
          "url": "https://codeforces.com/problemset/problem/895/C"
        },
        {
          "name": "Team Building",
          "code": "1316E",
          "note": "Greedy sort by audience value + bitmask DP over positions.",
          "url": "https://codeforces.com/problemset/problem/1316/E"
        }
      ]
    },
    {
      "folder": "Constructive Algorithms",
      "label": "Constructive Algorithms",
      "labTitle": "Grid Parity & Invariant Constructor",
      "tagline": "Invariants, parity checks, extreme cases, and pattern generation.",
      "applications": [
        "Checking necessary mathematical bounds/parity before constructing a valid configuration.",
        "Splitting odd/even indices or symmetric halves to eliminate forbidden adjacencies.",
        "Using brute-force small-N solvers to discover structural patterns."
      ],
      "codeforces": [
        {
          "name": "Suborrays",
          "code": "1391A",
          "note": "Identity permutation satisfies subarray OR >= length.",
          "url": "https://codeforces.com/problemset/problem/1391/A"
        },
        {
          "name": "Balanced Array",
          "code": "1343B",
          "note": "Parity condition n/2 must be even; adjust last odd element.",
          "url": "https://codeforces.com/problemset/problem/1343/B"
        },
        {
          "name": "Same Parity Summands",
          "code": "1352B",
          "note": "Try all-1s or all-2s construction and check remainder parity.",
          "url": "https://codeforces.com/problemset/problem/1352/B"
        },
        {
          "name": "Phoenix and Beauty",
          "code": "1348B",
          "note": "Repeat a k-length periodic pattern containing all distinct values.",
          "url": "https://codeforces.com/problemset/problem/1348/B"
        },
        {
          "name": "Berland Crossword",
          "code": "1494B",
          "note": "Brute-force the 16 corner-cell bitmasks and validate side bounds.",
          "url": "https://codeforces.com/problemset/problem/1494/B"
        }
      ]
    },
    {
      "folder": "Greedy Algorithms",
      "label": "Greedy Algorithms",
      "labTitle": "Interval Scheduling Counterexample Simulator",
      "tagline": "Exchange arguments, greedy stay-ahead proofs, sorting keys, and counterexamples.",
      "applications": [
        "Interval scheduling by earliest finish time and deadline tasks.",
        "Two-pointer matching after sorting (capacities, skills, weights).",
        "Exchange argument verification before coding to avoid subtle traps."
      ],
      "codeforces": [
        {
          "name": "Dragons",
          "code": "230A",
          "note": "Sort dragons by strength ascending.",
          "url": "https://codeforces.com/problemset/problem/230/A"
        },
        {
          "name": "BerSU Ball",
          "code": "489B",
          "note": "Sort both arrays and match greedily with two pointers.",
          "url": "https://codeforces.com/problemset/problem/489/B"
        },
        {
          "name": "Reading Books (easy)",
          "code": "1374E1",
          "note": "Pair solo books and compare against shared-interest books.",
          "url": "https://codeforces.com/problemset/problem/1374/E1"
        },
        {
          "name": "Phoenix and Towers",
          "code": "1515C",
          "note": "Always place next block on currently shortest tower (min-heap).",
          "url": "https://codeforces.com/problemset/problem/1515/C"
        },
        {
          "name": "Exams",
          "code": "479C",
          "note": "Sort by regular date and pick earliest valid exam date >= prev.",
          "url": "https://codeforces.com/problemset/problem/479/C"
        }
      ]
    },
    {
      "folder": "Digit DP",
      "label": "Digit DP",
      "labTitle": "Tight-Bound Digit DP State Tracer",
      "tagline": "Count or sum integers in [L, R] via solve(R) - solve(L - 1) over decimal digits.",
      "applications": [
        "Range counts/sums with digit constraints up to 10^18.",
        "Tracking tight upper-bound flag, leading-zero flag, and bitmasks of used digits.",
        "Returning {count, sum} pairs from memoized DFS for digit-weighted sums."
      ],
      "codeforces": [
        {
          "name": "Classy Numbers",
          "code": "1036C",
          "note": "Count numbers in [L, R] with ≤ 3 non-zero digits.",
          "url": "https://codeforces.com/problemset/problem/1036/C"
        },
        {
          "name": "Segment Sum",
          "code": "1073E",
          "note": "Sum of numbers with ≤ k distinct digits via {count, sum} DP + 10-bit mask.",
          "url": "https://codeforces.com/problemset/problem/1073/E"
        },
        {
          "name": "Magic Numbers",
          "code": "628D",
          "note": "Positional digit d parity + modulo m state.",
          "url": "https://codeforces.com/problemset/problem/628/D"
        },
        {
          "name": "Salazar Slytherin's Locket",
          "code": "855E",
          "note": "Base-b digit parity bitmask DP across queries.",
          "url": "https://codeforces.com/problemset/problem/855/E"
        },
        {
          "name": "Little Elephant and Interval",
          "code": "204A",
          "note": "First digit equals last digit in [L, R].",
          "url": "https://codeforces.com/problemset/problem/204/A"
        }
      ]
    },
    {
      "folder": "DP on Trees and DAGs",
      "label": "DP on Trees and DAGs",
      "labTitle": "Tree DP (Independent Set, Matching & Subtree) Lab",
      "tagline": "Bottom-up subtree DP, rerooting DP, topological DAG DP, and SCC condensation.",
      "applications": [
        "Independent set, tree matching, diameter, and distance-k pair counting on trees.",
        "Rerooting technique using prefix/suffix child aggregates (handles non-invertible mods).",
        "Condensing cyclic directed graphs via Tarjan/Kosaraju SCC into a DAG before DP."
      ],
      "codeforces": [
        {
          "name": "Anton and Tree",
          "code": "734E",
          "note": "Compress monochrome components into a tree; answer = ceil(diameter / 2).",
          "url": "https://codeforces.com/problemset/problem/734/E"
        },
        {
          "name": "Appleman and Tree",
          "code": "461B",
          "note": "dp[u][0/1] tracks 0 vs 1 black vertex in u's component.",
          "url": "https://codeforces.com/problemset/problem/461/B"
        },
        {
          "name": "Distance in Tree",
          "code": "161D",
          "note": "Count pairs at distance k via subtree depth counts.",
          "url": "https://codeforces.com/problemset/problem/161/D"
        },
        {
          "name": "Parsa's Humongous Tree",
          "code": "1528A",
          "note": "Optimal values always lie at interval endpoints l[u] or r[u].",
          "url": "https://codeforces.com/problemset/problem/1528/A"
        },
        {
          "name": "Ralph and Mushrooms",
          "code": "894E",
          "note": "Condense SCCs, precompute triangular depletion per SCC, run DAG DP.",
          "url": "https://codeforces.com/problemset/problem/894/E"
        }
      ]
    },
    {
      "folder": "Binary Lifting and LCA",
      "label": "Binary Lifting & LCA",
      "labTitle": "Binary Lifting K-th Ancestor & 3-Step LCA Animator",
      "tagline": "O(N log N) jump table up[u][j] for O(log N) ancestor and LCA queries.",
      "applications": [
        "K-th ancestor queries and functional graph jumps in O(log K).",
        "3-step LCA (level depth -> descending safe jumps -> parent) with universal sink 0.",
        "Tree path distances: dist(u, v) = depth[u] + depth[v] - 2 * depth[LCA(u, v)]."
      ],
      "codeforces": [
        {
          "name": "A and B and Lecture Rooms",
          "code": "519E",
          "note": "Equidistant nodes via LCA, binary lifting midpoint, and subtree sizes.",
          "url": "https://codeforces.com/problemset/problem/519/E"
        },
        {
          "name": "Fools and Roads",
          "code": "191C",
          "note": "Path difference array (+1 u, +1 v, -2 LCA) + single DFS.",
          "url": "https://codeforces.com/problemset/problem/191/C"
        },
        {
          "name": "Blood Cousins",
          "code": "208E",
          "note": "Jump to p-th ancestor + count nodes at target depth in subtree.",
          "url": "https://codeforces.com/problemset/problem/208/E"
        },
        {
          "name": "Minimum Spanning Tree for Each Edge",
          "code": "609E",
          "note": "Binary lifting max-edge on MST path.",
          "url": "https://codeforces.com/problemset/problem/609/E"
        },
        {
          "name": "Tree Queries",
          "code": "1328E",
          "note": "Check if all parents lie on root-to-deepest-node path.",
          "url": "https://codeforces.com/problemset/problem/1328/E"
        }
      ]
    },
    {
      "folder": "Euler Tour",
      "label": "Euler Tour",
      "labTitle": "Euler Tour Tree Flattener (Subtree / Path / LCA Walk)",
      "tagline": "Flatten trees into arrays: Size-N subtree tour, Size-2N path tour, and Size-(2N-1) LCA walk.",
      "applications": [
        "Type A (Size N): Convert subtree updates/queries into contiguous array ranges [in[u], out[u]-1].",
        "Type B (Size 2N): Path sum/XOR queries via +W/-W cancellation and Mo's algorithm on trees.",
        "Type C (Size 2N-1): O(1) LCA via Sparse Table RMQ; prerequisite for Virtual Trees."
      ],
      "codeforces": [
        {
          "name": "Tree and Queries",
          "code": "375D",
          "note": "Subtree Euler tour + Mo's or DSU on tree for color frequency >= k.",
          "url": "https://codeforces.com/problemset/problem/375/D"
        },
        {
          "name": "Propagating tree",
          "code": "383C",
          "note": "Subtree tour with parity-split Fenwick trees for alternating signs.",
          "url": "https://codeforces.com/problemset/problem/383/C"
        },
        {
          "name": "New Year Tree",
          "code": "620E",
          "note": "Subtree tour + lazy segment tree holding 60-bit color mask.",
          "url": "https://codeforces.com/problemset/problem/620/E"
        },
        {
          "name": "Water Tree",
          "code": "343D",
          "note": "Subtree fill vs ancestor empty using Euler tour + Segment Tree.",
          "url": "https://codeforces.com/problemset/problem/343/D"
        },
        {
          "name": "Passable Paths (hard)",
          "code": "1702G2",
          "note": "Ancestor check via in/out intervals + LCA depth checks.",
          "url": "https://codeforces.com/problemset/problem/1702/G2"
        }
      ]
    },
    {
      "folder": "Fenwick Tree",
      "label": "Fenwick Tree (BIT)",
      "labTitle": "Fenwick Tree i & -i Jump Visualizer",
      "tagline": "Compact O(log N) prefix sums, difference arrays, and offline coordinate compression.",
      "applications": [
        "Point update / range sum and range update / point query (via difference array).",
        "Dynamic order statistics and frequency counts after coordinate compression.",
        "Inversion counting and 2-BIT inclusion-exclusion over interval endpoints."
      ],
      "codeforces": [
        {
          "name": "Multiset",
          "code": "1354D",
          "note": "Binary lifting directly on a Fenwick Tree for k-th order statistic.",
          "url": "https://codeforces.com/problemset/problem/1354/D"
        },
        {
          "name": "Enemy is weak",
          "code": "61E",
          "note": "Count i < j < k with a[i] > a[j] > a[k] using 2 BITs.",
          "url": "https://codeforces.com/problemset/problem/61/E"
        },
        {
          "name": "Little Girl and Maximum Sum",
          "code": "276C",
          "note": "Frequency difference array + greedy pairing.",
          "url": "https://codeforces.com/problemset/problem/276/C"
        },
        {
          "name": "Maximum Crossings (Hard)",
          "code": "1676H2",
          "note": "Inversion counting with a Fenwick Tree.",
          "url": "https://codeforces.com/problemset/problem/1676/H2"
        },
        {
          "name": "Boring Segments",
          "code": "1555E",
          "note": "Sweep/two-pointer interval coverage.",
          "url": "https://codeforces.com/problemset/problem/1555/E"
        }
      ]
    },
    {
      "folder": "Segment Tree",
      "label": "Segment Tree",
      "labTitle": "Interactive Segment Tree Range Visualizer",
      "tagline": "4N tree array, associative range queries (sum/min/max/gcd) & point/lazy updates in O(log N).",
      "applications": [
        "Range Sum / Min / Max / GCD queries with point or lazy range updates.",
        "Non-commutative merges (bracket matching, max subarray sum) via custom Node structs.",
        "Combined with Euler Tour for arbitrary subtree range updates and queries."
      ],
      "codeforces": [
        {
          "name": "Xenia and Bit Operations",
          "code": "339D",
          "note": "Segment tree alternating OR and XOR by tree height.",
          "url": "https://codeforces.com/problemset/problem/339/D"
        },
        {
          "name": "Sereja and Brackets",
          "code": "380C",
          "note": "Node stores {matched, open, close} for associative bracket merging.",
          "url": "https://codeforces.com/problemset/problem/380/C"
        },
        {
          "name": "Ant colony",
          "code": "474F",
          "note": "Range GCD + range minimum count query.",
          "url": "https://codeforces.com/problemset/problem/474/F"
        },
        {
          "name": "XOR on Segment",
          "code": "242E",
          "note": "Lazy segment tree maintaining 20 bit-counts per node.",
          "url": "https://codeforces.com/problemset/problem/242/E"
        },
        {
          "name": "Circular RMQ",
          "code": "52C",
          "note": "Lazy propagation segment tree with split circular ranges.",
          "url": "https://codeforces.com/problemset/problem/52/C"
        }
      ]
    },
    {
      "folder": "Maths",
      "label": "Maths & Combinatorics",
      "labTitle": "Binary Expo, nCr & Quotient Block Calculator",
      "tagline": "Modular arithmetic, Fermat inverse, nCr, Stars & Bars, Matrix Expo, Harmonic blocks, and Probability.",
      "applications": [
        "Fast modular powers, inverse factorials, and Stars & Bars counting under prime mod.",
        "Matrix exponentiation for linear recurrences and fixed-length walk DP on small graphs.",
        "Quotient grouping in O(sqrt(N)) for sum-of-divisors and harmonic sums."
      ],
      "codeforces": [
        {
          "name": "Array",
          "code": "57C",
          "note": "Stars & Bars + inclusion-exclusion: 2 * C(2n-1, n) - n.",
          "url": "https://codeforces.com/problemset/problem/57/C"
        },
        {
          "name": "Bad Luck Island",
          "code": "540D",
          "note": "3D probability DP over rock-paper-scissors survival counts.",
          "url": "https://codeforces.com/problemset/problem/540/D"
        },
        {
          "name": "Battling with Numbers",
          "code": "1866B",
          "note": "Independent prime exponent bounds from GCD and LCM.",
          "url": "https://codeforces.com/problemset/problem/1866/B"
        },
        {
          "name": "Kyoya and Colored Balls",
          "code": "553A",
          "note": "Incremental combinatorics fixing last occurrence of each color.",
          "url": "https://codeforces.com/problemset/problem/553/A"
        },
        {
          "name": "Wet Shark and Flowers",
          "code": "621C",
          "note": "Linearity of expectation on adjacent pairs around a circle.",
          "url": "https://codeforces.com/problemset/problem/621/C"
        }
      ]
    },
    {
      "folder": "number_theory",
      "label": "Number Theory",
      "labTitle": "Sieve, Extended GCD & Totient Lab",
      "tagline": "Primes, Sieve & SPF, Euclidean & Extended GCD, Euler's Totient, and Chinese Remainder Theorem.",
      "applications": [
        "Fast O(log N) factorization via Sieve Smallest Prime Factor (SPF).",
        "Linear Diophantine equations ax + by = c and general modular inverses via Extended GCD.",
        "Reducing huge exponents mod m via Euler's theorem and merging congruences via CRT."
      ],
      "codeforces": [
        {
          "name": "T-primes",
          "code": "230B",
          "note": "Exactly 3 divisors iff x = p^2 for prime p.",
          "url": "https://codeforces.com/problemset/problem/230/B"
        },
        {
          "name": "Sherlock and his girlfriend",
          "code": "776B",
          "note": "2-color primes vs composites via Sieve.",
          "url": "https://codeforces.com/problemset/problem/776/B"
        },
        {
          "name": "Colliders",
          "code": "154B",
          "note": "SPF factorization to track active prime conflicts.",
          "url": "https://codeforces.com/problemset/problem/154/B"
        },
        {
          "name": "Product 1 Modulo N",
          "code": "1514C",
          "note": "Take all coprime residues; drop product if != 1 mod n.",
          "url": "https://codeforces.com/problemset/problem/1514/C"
        },
        {
          "name": "Two Arithmetic Progressions",
          "code": "710D",
          "note": "General CRT / Extended GCD intersection of two APs.",
          "url": "https://codeforces.com/problemset/problem/710/D"
        }
      ]
    },
    {
      "folder": "cses/graphs",
      "label": "Graphs (CSES + Dinic)",
      "labTitle": "Dijkstra & DSU Interactive Sandbox",
      "tagline": "All 34 graph notes: BFS/DFS, Dijkstra, Bellman-Ford, Floyd-Warshall, SCC, 2-SAT, MST, Eulerian & Dinic Flow.",
      "applications": [
        "Grid BFS & multi-source BFS (Labyrinth, Monsters), topological DAG DP, and cycle detection.",
        "Shortest paths with state splitting (Flight Discount), negative cycles (High Score), and K-shortest routes.",
        "Functional graph binary lifting, Kosaraju SCC, 2-SAT (Giant Pizza), DSU/Kruskal, and Dinic Max Flow / Min Cut."
      ],
      "codeforces": [
        {
          "name": "Dijkstra?",
          "code": "20C",
          "note": "Weighted shortest path with parent array reconstruction.",
          "url": "https://codeforces.com/problemset/problem/20/C"
        },
        {
          "name": "Checkposts",
          "code": "427C",
          "note": "Kosaraju/Tarjan SCC minimum cost & product of ties.",
          "url": "https://codeforces.com/problemset/problem/427/C"
        },
        {
          "name": "The Door Problem",
          "code": "776D",
          "note": "2-SAT or 2-coloring bipartite implication graph.",
          "url": "https://codeforces.com/problemset/problem/776/D"
        },
        {
          "name": "Fox And Names",
          "code": "510C",
          "note": "Lexicographical constraint DAG + topological sort.",
          "url": "https://codeforces.com/problemset/problem/510/C"
        },
        {
          "name": "Soldier and Traveling",
          "code": "546E",
          "note": "Dinic Max Flow with vertex splitting & flow recovery.",
          "url": "https://codeforces.com/problemset/problem/546/E"
        }
      ]
    }
  ],
  "notes": [
    {
      "id": "binary-basics-twos-complement-operators",
      "folder": "Bit Manipulation",
      "title": "Binary Fundamentals, Two's Complement & Bitwise Operators",
      "sourceFile": "Bit Manipulation/Bit Manipulation 001.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "binary",
        "powers-of-2",
        "twos-complement",
        "sign-bit",
        "bitwise-and",
        "bitwise-or",
        "bitwise-xor",
        "bitwise-not",
        "bit-shift",
        "undefined-behavior"
      ],
      "summary": "Core foundations of base-2 representation, two's complement signed integers, bitwise operators (&, |, ^, ~), and bit shifting including 64-bit shift safety.",
      "sections": [
        {
          "heading": "How Computers See Numbers (Base 2)",
          "bullets": [
            "Decimal (base 10) weights positions by powers of 10; binary (base 2) weights positions by powers of 2 from right to left starting at 2^0 (1 = ON, 0 = OFF).",
            "Each bit indicates whether that power of 2 is included in the sum: 13 = 8 + 4 + 0 + 1 = (1*2^3) + (1*2^2) + (0*2^1) + (1*2^0) = 1101.",
            "In standard CP environments, a 32-bit int stores leading zeros explicitly: 13 is 00000000000000000000000000001101 (28 zeros followed by 1101)."
          ],
          "formula": "number = sum(bit_i * 2^i)",
          "table": {
            "headers": [
              "Power",
              "Value"
            ],
            "rows": [
              [
                "2^0",
                "1"
              ],
              [
                "2^1",
                "2"
              ],
              [
                "2^2",
                "4"
              ],
              [
                "2^3",
                "8"
              ],
              [
                "2^4",
                "16"
              ],
              [
                "2^5",
                "32"
              ],
              [
                "2^6",
                "64"
              ],
              [
                "2^7",
                "128"
              ],
              [
                "2^8",
                "256"
              ],
              [
                "2^9",
                "512"
              ],
              [
                "2^10",
                "1024"
              ]
            ]
          }
        },
        {
          "heading": "Numbers Between Powers Are Just Additions",
          "bullets": [
            "Decompose any integer as power_of_two + remainder using memorized powers of 2.",
            "Example 19: nearest power 16 (10000) + remainder 3 (00011) -> 10011.",
            "Example 45: 32 + 8 + 4 + 1 -> set bits at 32 (1.....), 8 (..1...), 4 (...1..), 1 (.....1) -> 101101.",
            "Numbers after a power of 2 follow a repeating suffix pattern (e.g., 8 = 1000 through 15 = 1111), so memorizing 1..15 gives instant binary conversion."
          ],
          "formula": "n = power_of_two + remainder",
          "table": {
            "headers": [
              "Decimal",
              "Binary",
              "Decimal",
              "Binary"
            ],
            "rows": [
              [
                "1",
                "1",
                "9",
                "1001"
              ],
              [
                "2",
                "10",
                "10",
                "1010"
              ],
              [
                "3",
                "11",
                "11",
                "1011"
              ],
              [
                "4",
                "100",
                "12",
                "1100"
              ],
              [
                "5",
                "101",
                "13",
                "1101"
              ],
              [
                "6",
                "110",
                "14",
                "1110"
              ],
              [
                "7",
                "111",
                "15",
                "1111"
              ],
              [
                "8",
                "1000",
                "-",
                "-"
              ]
            ]
          }
        },
        {
          "heading": "The Sign Bit & Two's Complement",
          "bullets": [
            "In a 32-bit signed int, the leftmost bit (31st bit, 0-indexed) is the sign bit: 0 = positive/zero, 1 = negative.",
            "Two's Complement negation: (1) flip all bits (0s -> 1s, 1s -> 0s), then (2) add 1.",
            "Because 1 bit is reserved for sign, max positive 32-bit int is 2^31 - 1 = 2147483647; adding 1 overflows into the sign bit, wrapping to -2147483648."
          ],
          "formula": "-x = ~x + 1; INT_MAX = 2^31 - 1 = 2147483647"
        },
        {
          "heading": "The Big Three Operators: AND (&), OR (|), XOR (^)",
          "bullets": [
            "AND (&): returns 1 only if both bits are 1 (intersection / filter). Example: 13 & 6 -> 1101 & 0110 = 0100 (4).",
            "OR (|): returns 1 if at least one bit is 1 (union / accumulator preserving every 1). Example: 13 | 6 -> 1101 | 0110 = 1111 (15).",
            "XOR (^): returns 1 if bits differ, 0 if identical. Two mental models: (1) Difference Detector (flags bit disagreements), (2) Addition Without Carry (1 + 1 = 10, discard carry -> 1 ^ 1 = 0). Example: 13 ^ 6 -> 1101 ^ 0110 = 1011 (11)."
          ],
          "table": {
            "headers": [
              "Bit A",
              "Bit B",
              "A & B",
              "A | B",
              "A ^ B"
            ],
            "rows": [
              [
                "0",
                "0",
                "0",
                "0",
                "0"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0"
              ]
            ]
          }
        },
        {
          "heading": "The NOT Operator (~)",
          "bullets": [
            "Unary operator that flips every bit (~0 = 1, ~1 = 0).",
            "By Two's Complement (-x = ~x + 1), bitwise NOT satisfies ~x = -x - 1.",
            "In a 32-bit signed int, ~13 flips 1101 and all 28 leading zeros into ones, resulting in -14."
          ],
          "formula": "~x = -x - 1",
          "table": {
            "headers": [
              "Bit A",
              "~A"
            ],
            "rows": [
              [
                "0",
                "1"
              ],
              [
                "1",
                "0"
              ]
            ]
          }
        },
        {
          "heading": "Bit Shifting (<< and >>)",
          "bullets": [
            "Left shift (x << y): shifts bits left by y positions and fills empty right positions with zeros; equivalent to multiplying by 2^y (3 << 2: ...00000011 -> ...00001100 = 12 = 3 * 2^2).",
            "Right shift (x >> y): shifts bits right by y positions and discards bits falling off the right edge; equivalent to integer division by 2^y for non-negative x (13 >> 1: ...00001101 -> ...00000110 = 6 = 13 / 2^1).",
            "To shift 1 into bit position >= 32 (e.g., 40th bit), write 1LL << 40; writing 1 << 40 shifts a 32-bit int by 40, causing Undefined Behavior and Wrong Answer."
          ],
          "formula": "x << y = x * 2^y; x >> y = floor(x / 2^y) (x >= 0); 64-bit mask: 1LL << 40"
        }
      ],
      "pitfalls": [
        "Writing 1 << 40 instead of 1LL << 40 is Undefined Behavior in C++ because literal 1 defaults to a 32-bit int and shifting by >= 32 is illegal.",
        "Adding 1 to 2147483647 (2^31 - 1) overflows into the sign bit and wraps to -2147483648 (signed overflow is UB in C++).",
        "Applying ~x on a signed 32-bit int flips all leading zeros as well, turning positive values negative (e.g., ~13 == -14)."
      ],
      "complexity": {
        "time": "O(1) per CPU bitwise or shift instruction",
        "space": "O(1)"
      },
      "code": null,
      "applications": [
        "Fast power-of-2 multiplication (<<) and integer division (>>)",
        "Constructing 64-bit bitmasks safely via 1LL << k",
        "Reasoning about signed overflow boundaries and two's complement negation"
      ],
      "cfProblems": []
    },
    {
      "id": "o1-bit-hacks-and-queries",
      "folder": "Bit Manipulation",
      "title": "O(1) Bit Hacks, Queries & Brian Kernighan's Algorithm",
      "sourceFile": "Bit Manipulation/Bit Manipulation 002.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "bit-hacks",
        "bitmask",
        "lowest-set-bit",
        "power-of-2",
        "popcount",
        "hamming-weight",
        "brian-kernighan",
        "fenwick-tree"
      ],
      "summary": "Constant-time bit operations for querying, setting, clearing, and toggling individual bits, isolating the lowest set bit, testing powers of 2, and counting set bits.",
      "sections": [
        {
          "heading": "Single-Bit Mask & Query / Update Operations",
          "bullets": [
            "Bits are 0-indexed from right to left (rightmost bit is the 0-th bit); (1 << i) builds a mask with only the i-th bit set (e.g., 1 << 3 = 00001000).",
            "Check i-th bit: (x & (1 << i)) != 0 — AND with mask zeros all other bits, returning 0 if bit i is 0 or 2^i (> 0) if bit i is 1.",
            "Set i-th bit: x = x | (1 << i) — forces bit i to 1 while ORing other bits with 0 preserves them.",
            "Clear i-th bit: x = x & ~(1 << i) — inverted mask (e.g., 11110111) puts 0 at bit i to zero it and 1s elsewhere to pass all other bits through unchanged.",
            "Toggle i-th bit: x = x ^ (1 << i) — XOR with 1 flips bit i (0 <-> 1); XOR with 0 leaves other bits alone."
          ],
          "table": {
            "headers": [
              "Operation",
              "Formula",
              "Effect"
            ],
            "rows": [
              [
                "Build mask",
                "1 << i",
                "Only bit i is 1"
              ],
              [
                "Check bit i",
                "(x & (1 << i)) != 0",
                "Returns 2^i (> 0) if set, else 0"
              ],
              [
                "Set bit i",
                "x = x | (1 << i)",
                "Forces bit i to 1"
              ],
              [
                "Clear bit i",
                "x = x & ~(1 << i)",
                "Forces bit i to 0"
              ],
              [
                "Toggle bit i",
                "x = x ^ (1 << i)",
                "Flips bit i (0 <-> 1)"
              ]
            ]
          }
        },
        {
          "heading": "Isolating the Lowest Set Bit",
          "bullets": [
            "x & -x finds the rightmost 1 bit in x and zeros out all higher bits.",
            "Works via Two's Complement (-x = ~x + 1): for x = 10 (00001010), ~x = 11110101, -x = 11110110, so (00001010) & (11110110) = 00000010 (2, bit 1).",
            "This O(1) identity is the mathematical foundation of the Binary Indexed Tree (Fenwick Tree)."
          ],
          "formula": "x & -x"
        },
        {
          "heading": "Checking if a Number is a Power of 2",
          "bullets": [
            "Positive powers of 2 (1, 2, 4, 8, 16, ...) have exactly one 1 bit in binary.",
            "Subtracting 1 borrows from the lowest set bit, turning that 1 into 0 and all trailing 0s into 1s (e.g., 16 = 10000, 15 = 01111 -> 10000 & 01111 = 00000).",
            "If x is not a power of 2, higher set bits remain intact, yielding a non-zero result; guard x > 0 because 0 also satisfies (0 & -1) == 0."
          ],
          "formula": "x > 0 && (x & (x - 1)) == 0"
        },
        {
          "heading": "Binary +1/-1 Mechanics & Brian Kernighan's Trick",
          "bullets": [
            "Adding 1 flips all trailing 1s to 0s until the first 0, flips that 0 -> 1, and leaves higher bits unchanged.",
            "Subtracting 1 flips the rightmost 1 to 0 and turns all bits to its right into 1s (e.g., n = 101100, n - 1 = 101011).",
            "Repeatedly applying n = n & (n - 1) strips the lowest set bit each iteration, so a while (n > 0) loop runs in exactly popcount(n) iterations."
          ],
          "formula": "n = n & (n - 1)"
        },
        {
          "heading": "Hardware Popcount (Hamming Weight)",
          "bullets": [
            "Modern CPUs provide a dedicated POPCNT hardware instruction to count set bits (Hamming weight) in O(1).",
            "In C++, prefer compiler intrinsics over manual loops: __builtin_popcount(x) for 32-bit ints and __builtin_popcountll(x) for 64-bit long longs."
          ],
          "formula": "__builtin_popcount(x) / __builtin_popcountll(x)"
        }
      ],
      "pitfalls": [
        "Forgetting x > 0 in (x & (x - 1)) == 0 falsely classifies x = 0 as a power of 2.",
        "Writing (x & (1 << i)) == 1 fails for i > 0 because (x & (1 << i)) evaluates to 2^i, not 1; always check != 0 or use (x >> i) & 1.",
        "Calling __builtin_popcount(x) on a 64-bit integer silently drops the upper 32 bits; always use __builtin_popcountll(x) for long long.",
        "C++ operator precedence binds == and != tighter than &, so parentheses around (x & (1 << i)) and (x & (x - 1)) are mandatory.",
        "Use 1LL << i when i >= 31 to avoid signed 32-bit left-shift Undefined Behavior."
      ],
      "complexity": {
        "time": "O(1) for single-bit queries/updates and __builtin_popcount; O(set bits) for Brian Kernighan loop",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "Brian Kernighan Set-Bit Counter & C++ POPCNT Intrinsics",
        "snippet": "int count = 0;\nwhile (n > 0) {\n    n = n & (n - 1);\n    count++;\n}\n\n// Preferred O(1) hardware intrinsics in C++:\n// int ones32 = __builtin_popcount(x);\n// int ones64 = __builtin_popcountll(x);"
      },
      "applications": [
        "Binary Indexed Tree (Fenwick Tree) index jumps via x & -x",
        "Power-of-2 checks and single-bit flag manipulation",
        "Fast Hamming distance / set-bit counting via __builtin_popcount"
      ],
      "cfProblems": [
        {
          "name": "Raising Bacteria",
          "code": "579A",
          "note": "Minimum bacteria added across overnight doublings equals __builtin_popcount(x).",
          "url": "https://codeforces.com/problemset/problem/579/A"
        },
        {
          "name": "Fedor and New Game",
          "code": "467B",
          "note": "Count bit differences between two armies in O(1) via __builtin_popcount(a ^ b) <= k.",
          "url": "https://codeforces.com/problemset/problem/467/B"
        }
      ]
    },
    {
      "id": "bitmasking-and-combinatorics",
      "folder": "Bit Manipulation",
      "title": "Bitmasking, Set Theory Operations & Submask Enumeration",
      "sourceFile": "Bit Manipulation/Bit Manipulation 003.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "bitmask",
        "subsets",
        "combinatorics",
        "set-operations",
        "submask-enumeration",
        "bitmask-dp",
        "sos-dp"
      ],
      "summary": "Representing subsets as integer bitmasks for O(2^N) subset generation, O(1) set-theory operations, and O(3^N) submask enumeration in Bitmask DP and SOS DP.",
      "sections": [
        {
          "heading": "Core Concept: What is a Bitmask?",
          "bullets": [
            "Problem constraint cue: whenever N hovers around 15 to 22 (N <= 20), think Bitmasking.",
            "A bitmask uses an integer's binary bits rather than its decimal value to represent subset membership (1 = in subset, 0 = out).",
            "For ['Apple', 'Banana', 'Cherry'] mapped to bits 0, 1, 2: 000 (0) = [], 101 (5) = ['Apple', 'Cherry'], 111 (7) = ['Apple', 'Banana', 'Cherry']."
          ],
          "table": {
            "headers": [
              "Binary",
              "Decimal",
              "Subset"
            ],
            "rows": [
              [
                "000",
                "0",
                "[]"
              ],
              [
                "101",
                "5",
                "['Apple', 'Cherry']"
              ],
              [
                "111",
                "7",
                "['Apple', 'Banana', 'Cherry']"
              ]
            ]
          }
        },
        {
          "heading": "Generating All Subsets in O(2^N)",
          "bullets": [
            "An N-bit integer encodes all 2^N subsets (0 to 2^N - 1), computed via total_subsets = 1 << n.",
            "Iterating mask from 0 to (1 << n) - 1 and checking (mask & (1 << i)) != 0 for i in [0, n - 1] replaces recursive backtracking.",
            "Total runtime including inner bit decoding is O(N * 2^N)."
          ],
          "formula": "total_subsets = 1 << n"
        },
        {
          "heading": "Set Theory Operations via O(1) Bitwise Logic",
          "bullets": [
            "With subsets encoded as integers A and B, set operations execute in a single CPU instruction."
          ],
          "table": {
            "headers": [
              "Set Operation",
              "Notation",
              "Bitmask Formula",
              "Meaning"
            ],
            "rows": [
              [
                "Intersection",
                "A intersect B",
                "A & B",
                "Items in both A and B"
              ],
              [
                "Union",
                "A union B",
                "A | B",
                "Items in at least one of A or B"
              ],
              [
                "Symmetric Difference",
                "A delta B",
                "A ^ B",
                "Items in exactly one of A or B"
              ],
              [
                "Set Difference",
                "A \\ B",
                "A & ~B",
                "Items in A strictly not in B"
              ],
              [
                "Subset Check",
                "A subseteq B",
                "(A & B) == A or (A | B) == B",
                "Every item in A is also in B"
              ]
            ]
          }
        },
        {
          "heading": "Submask Enumeration in O(3^N)",
          "bullets": [
            "Valid submasks of mask can only turn 1s into 0s, never 0s into 1s.",
            "Naive enumeration (looping 0..mask inside 0..2^N - 1 and checking (submask & mask) == submask) takes O(4^N) and causes TLE.",
            "Optimal descending loop: for (int submask = mask; submask > 0; submask = (submask - 1) & mask).",
            "Why (submask - 1) & mask works: (1) submask - 1 flips the rightmost 1 to 0 and all trailing 0s to 1s; (2) some new 1s may sit where mask had 0s; (3) & mask clears those illegal 1s, dropping directly to the next valid submask.",
            "Across all 2^N masks, total iterations equal sum C(N, k)*2^k = 3^N; process the empty submask 0 outside the loop if needed."
          ],
          "formula": "submask = (submask - 1) & mask"
        }
      ],
      "pitfalls": [
        "The submask loop terminates when submask reaches 0, skipping the empty set; handle submask == 0 outside the loop if needed, and never change submask > 0 to submask >= 0 because (0 - 1) & mask == mask causes an infinite loop.",
        "Checking (submask & mask) == submask over 0..mask inside an outer 2^N loop degrades complexity from O(3^N) to O(4^N) TLE.",
        "Parenthesize (A & B) == A and (A | B) == B because == binds tighter than & and | in C++."
      ],
      "complexity": {
        "time": "O(N * 2^N) to generate and decode all subsets; O(3^N) to enumerate all submasks of all masks",
        "space": "O(1) auxiliary"
      },
      "code": {
        "lang": "cpp",
        "title": "All-Subsets Loop O(2^N) & Submask Enumeration O(3^N)",
        "snippet": "// 1. Generating All Subsets in O(2^N)\nint n = 3;\n// Total subsets = 2^n. We use 1 << n to quickly calculate this.\nint total_subsets = 1 << n;\n\nfor (int mask = 0; mask < total_subsets; mask++) {\n    // We are now looking at one specific subset (represented by 'mask')\n\n    // Let's decode the mask to see which items are in this subset\n    for (int i = 0; i < n; i++) {\n        if ((mask & (1 << i)) != 0) {\n            // The i-th bit is 1, so the i-th item is in this subset!\n            // Process the item here...\n        }\n    }\n}\n\n// 2. Submask Enumeration in O(3^N)\nint mask = 22; // Binary 10110\n\n// We start with the submask equal to the mask itself\nfor (int submask = mask; submask > 0; submask = (submask - 1) & mask) {\n    // Process the valid submask here\n}\n// Note: If you also need to process the empty set (0),\n// you can do it outside the loop, as this loop terminates when submask reaches 0."
      },
      "applications": [
        "Iterative subset enumeration replacing recursive backtracking for N <= 20",
        "Bitmask DP (TSP, matching, subset partitioning)",
        "SOS (Sum Over Subsets) DP and submask-transition DP in O(3^N)"
      ],
      "cfProblems": [
        {
          "name": "Preparing Olympiad",
          "code": "550B",
          "note": "N <= 15 subset enumeration over 2^N bitmasks checking count, sum bounds, and max-min spread.",
          "url": "https://codeforces.com/problemset/problem/550/B"
        },
        {
          "name": "Petr and a Combination Lock",
          "code": "1097B",
          "note": "Enumerate all 2^N sign assignments (+/-) for N <= 15 using a bitmask loop.",
          "url": "https://codeforces.com/problemset/problem/1097/B"
        }
      ]
    },
    {
      "id": "bit-independence-and-xor-algebra",
      "folder": "Bit Manipulation",
      "title": "Mathematical Properties, Bit Independence & XOR Algebra",
      "sourceFile": "Bit Manipulation/Bit Manipulation 004.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "bit-independence",
        "xor-algebra",
        "prefix-xor",
        "msb-greedy",
        "bitwise-addition",
        "range-queries"
      ],
      "summary": "Analytical CP framework for Div 2 B-D problems covering bit-column independence, XOR algebraic identities, addition-bitwise equations, Prefix XOR range queries, and MSB greedy optimality.",
      "sections": [
        {
          "heading": "The Principle of Bit Independence",
          "bullets": [
            "Core paradigm shift for Div 2 B/C/D problems: view arrays as 30 to 60 independent vertical columns of bits rather than whole integers.",
            "Under &, |, and ^, bit position i never interacts with adjacent bits (no carries or borrows across columns).",
            "For tasks like maximizing OR or summing XORs over N = 10^5 elements, solve each bit i independently and combine via sum(bit_i_result * 2^i)."
          ],
          "formula": "answer = sum_i (result_for_bit_i * 2^i)"
        },
        {
          "heading": "XOR Algebra (The Magic Operator)",
          "bullets": [
            "XOR behaves like a symmetrical, self-reversible addition modulo 2, enabling algebraic cancellation and equation rearrangement."
          ],
          "table": {
            "headers": [
              "Property",
              "Identity",
              "Use Case"
            ],
            "rows": [
              [
                "Self-Inverse (Nilpotency)",
                "x ^ x = 0",
                "Find single non-repeating element"
              ],
              [
                "Identity Element",
                "x ^ 0 = x",
                "Neutral value for XOR accumulation"
              ],
              [
                "Commutativity & Associativity",
                "a ^ b = b ^ a; (a ^ b) ^ c = a ^ (b ^ c)",
                "Reorder XOR expressions arbitrarily"
              ],
              [
                "Reversibility Rule",
                "a ^ b = c <=> a ^ c = b and b ^ c = a",
                "Recover missing element / reverse operations"
              ]
            ]
          }
        },
        {
          "heading": "The Fundamental Equation of Bitwise Math",
          "bullets": [
            "Essential identity for problems mixing standard arithmetic (+, -) with bitwise operators.",
            "a ^ b computes bit-by-bit addition without carries; a & b pinpoints every position where both bits are 1 (carries); multiplying by 2 (<< 1) shifts carries one position left.",
            "Corollary using overlapping 1s (a & b) and union of 1s (a | b): a + b = (a & b) + (a | b)."
          ],
          "formula": "a + b = (a ^ b) + 2*(a & b) = (a & b) + (a | b)"
        },
        {
          "heading": "Prefix XOR for Range Queries",
          "bullets": [
            "Analogous to prefix sums Sum(L, R) = P[R] - P[L - 1], without subtraction because XOR is self-inverse (x ^ x = 0).",
            "Build P[i] = P[i - 1] ^ A[i].",
            "Range [L, R] XOR equals P[R] ^ P[L - 1] because elements 0..L - 1 appear in both and cancel completely."
          ],
          "formula": "P[i] = P[i - 1] ^ A[i]; XOR(L, R) = P[R] ^ P[L - 1]"
        },
        {
          "heading": "The MSB (Most Significant Bit) Greedy Property",
          "bullets": [
            "When maximizing a bitwise result (especially XOR or OR), construct the answer greedily from the highest bit (e.g., bit 30) down to bit 0.",
            "Golden Rule: bit i (1000...0 = 2^k) is strictly greater than all lower bits combined (0111...1 = 2^k - 1).",
            "Always secure a 1 in a higher bit whenever possible, even if doing so forces all lower bits (i - 1 down to 0) to 0."
          ],
          "formula": "2^k > 2^k - 1 = sum_{j=0}^{k-1} 2^j"
        }
      ],
      "pitfalls": [
        "Iterating all pairs in O(N^2) instead of splitting into 30-60 independent bit columns causes TLE for N = 10^5.",
        "Guarding L = 0 in Prefix XOR: use 1-indexed P[0] = 0 or handle L == 0 as P[R] to avoid out-of-bounds P[-1].",
        "Use long long when combining per-bit contributions (count_i * (1LL << i)) or applying a + b = (a ^ b) + 2*(a & b) so sums do not overflow 32-bit int.",
        "Never trade a higher set bit for any combination of lower bits when maximizing XOR or OR."
      ],
      "complexity": {
        "time": "O(N * log(maxA)) for bit-column aggregation; O(N) build and O(1) query for Prefix XOR",
        "space": "O(N) for Prefix XOR; O(1) for column scans"
      },
      "code": null,
      "applications": [
        "Pairwise/subarray sum of XORs, ANDs, and ORs in O(N log V)",
        "O(1) static subarray XOR queries",
        "Solving mixed arithmetic + bitwise equations",
        "Greedy MSB construction and Binary Trie max-XOR queries"
      ],
      "cfProblems": [
        {
          "name": "AND 0, Sum Big",
          "code": "1514B",
          "note": "Bit independence: each of the k bit columns independently requires at least one 0 among n elements -> n^k mod (10^9 + 7).",
          "url": "https://codeforces.com/problemset/problem/1514/B"
        },
        {
          "name": "Rock and Lever",
          "code": "1420B",
          "note": "MSB analysis: a_i & a_j >= a_i ^ a_j holds if and only if a_i and a_j share the same highest set bit.",
          "url": "https://codeforces.com/problemset/problem/1420/B"
        }
      ]
    },
    {
      "id": "flipping-bits-and-reverse-bits",
      "folder": "Bit Manipulation",
      "title": "Flipping Bits & Reverse Bits",
      "sourceFile": "Bit Manipulation/Flipping bits, Reverse Bits.pdf",
      "kind": "problem",
      "platform": "HackerRank / LeetCode",
      "problemCode": "flipping-bits / LC 190",
      "rating": null,
      "tags": [
        "bitwise-not",
        "uint32_t",
        "signed-vs-unsigned",
        "reverse-bits",
        "bit-shifting",
        "32-bit"
      ],
      "summary": "Two 32-bit manipulation problems illustrating unsigned ~n / XOR masking for full 32-bit inversion without sign-bit traps, and a fixed 32-iteration shift loop for bit reversal.",
      "sections": [
        {
          "heading": "Flipping Bits (Signed vs. Unsigned Divide)",
          "bullets": [
            "Task: given 32-bit unsigned integers, flip every bit (1 -> 0, 0 -> 1) and return an unsigned 32-bit integer.",
            "In a standard 32-bit signed int (Two's Complement), bit 31 (MSB) is the sign bit (0 = positive, 1 = negative); applying ~1 produces thirty-one 1s followed by 0, which prints as -2.",
            "An unsigned 32-bit integer (uint32_t) uses all 32 bits for magnitude in [0, 2^32 - 1] = [0, 4294967295], interpreting that exact same bit pattern as 4294967294.",
            "Return ~n on uint32_t, or equivalently n ^ 0xFFFFFFFF."
          ],
          "formula": "uint32_t ans = ~n; // or n ^ 0xFFFFFFFF"
        },
        {
          "heading": "Reverse Bits (32-bit Bit-by-Bit Algorithm)",
          "bullets": [
            "Task: reverse all 32 bits of a given 32-bit integer (e.g., 43261596 -> 964176192).",
            "Algorithm: (1) initialize result = 0; (2) loop exactly 32 times to enforce the strict 32-bit boundary.",
            "Per iteration: shift result left by 1 (result <<= 1) to make room, extract rightmost bit (n & 1) and OR into result (result |= (n & 1)), then shift n right by 1 (n >>= 1)."
          ],
          "formula": "result = (result << 1) | (n & 1); n >>= 1; (32 iterations)",
          "table": {
            "headers": [
              "Direction",
              "Integer",
              "32-Bit Binary"
            ],
            "rows": [
              [
                "Input",
                "43261596",
                "00000010100101000001111010011100"
              ],
              [
                "Reversed",
                "964176192",
                "00111001011110000010100101000000"
              ]
            ]
          }
        }
      ],
      "pitfalls": [
        "Using signed int in Flipping Bits causes ~n to turn positive inputs negative (e.g., ~1 == -2 instead of 4294967294); using 64-bit types with ~n flips bits 32..63 unless masked with 0xFFFFFFFF.",
        "Looping while (n > 0) in Reverse Bits instead of exactly 32 iterations drops leading zeros of n (failing to shift reversed bits into upper positions) and skips negative inputs.",
        "In int reverseBits(int n), left-shifting a 1 into the sign bit of signed int result is Undefined Behavior prior to C++20; prefer uint32_t for bit-level shifts."
      ],
      "complexity": {
        "time": "O(1) for Flipping Bits; O(32) = O(1) for Reverse Bits",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "flippingBits & reverseBits in C++",
        "snippet": "// 1. Flipping Bits\n// Using uint32_t guarantees an unsigned 32-bit integer strictly\nuint32_t flippingBits(uint32_t n) {\n    // The ~ operator flips all 32 bits.\n    // Because the return type is uint32_t, it will not be evaluated as a negative number.\n    return ~n;\n\n    // Alternative approach using XOR:\n    // return n ^ 0xFFFFFFFF;\n}\n\n// 2. Reverse Bits\nint reverseBits(int n) {\n    int result = 0;\n\n    for (int i = 0; i < 32; i++) {\n        // Shift result to the left to make room for the new bit\n        result <<= 1;\n\n        // Extract the rightmost bit of n and add it to result\n        result |= (n & 1);\n\n        // Shift n to the right to process the next bit\n        n >>= 1;\n    }\n\n    return result;\n}"
      },
      "applications": [
        "Unsigned integer hygiene for 32-bit bitmask inversions",
        "Fixed-width bit reversal (FFT butterfly index permutation, CRC/protocol bit ordering)"
      ],
      "cfProblems": []
    },
    {
      "id": "maximizing-xor",
      "folder": "Bit Manipulation",
      "title": "Maximizing XOR",
      "sourceFile": "Bit Manipulation/Maximizing XOR.pdf",
      "kind": "problem",
      "platform": "HackerRank",
      "problemCode": "maximizing-xor",
      "rating": null,
      "tags": [
        "xor",
        "msb",
        "builtin-clz",
        "o1-math",
        "greedy"
      ],
      "summary": "Find the maximum of a ^ b over l <= a <= b <= r in O(1) by using l ^ r to pinpoint the highest differing bit and setting every bit from that position down to 0.",
      "sections": [
        {
          "heading": "Problem Statement & Binary Intuition",
          "bullets": [
            "Given l and r, find the maximum value of a ^ b where l <= a <= b <= r.",
            "Example l = 11, r = 12: 11 ^ 11 = 0, 11 ^ 12 = 7, 12 ^ 12 = 0 -> maximum is 7.",
            "Numbers after powers of 2 (e.g., 8 = 1000 through 15 = 1111) share high prefix bits; any shared prefix of l and r is identical across all numbers in [l, r] and must XOR to 0, while all bits at and below the first divergence point can be forced to 1."
          ],
          "table": {
            "headers": [
              "Decimal",
              "Binary"
            ],
            "rows": [
              [
                "8",
                "1000"
              ],
              [
                "9",
                "1001"
              ],
              [
                "10",
                "1010"
              ],
              [
                "11",
                "1011"
              ],
              [
                "12",
                "1100"
              ],
              [
                "13",
                "1101"
              ],
              [
                "14",
                "1110"
              ],
              [
                "15",
                "1111"
              ]
            ]
          }
        },
        {
          "heading": "The O(1) Algorithm",
          "bullets": [
            "Step 1: Compute XOR_result = l ^ r, which cancels the shared prefix and leaves a 1 at the highest divergence bit.",
            "Step 2: If XOR_result == 0 (l == r), return 0 immediately.",
            "Step 3: Compute num_bits = 32 - __builtin_clz(XOR_result) to get the bit width up to the highest differing bit.",
            "Step 4: Return (1 << num_bits) - 1, a solid block of num_bits ones."
          ],
          "formula": "ans = (1 << (32 - __builtin_clz(l ^ r))) - 1  (for l < r)"
        }
      ],
      "pitfalls": [
        "Calling __builtin_clz(0) when l == r is Undefined Behavior in GCC/Clang; always guard with if (XOR_result == 0) return 0; first.",
        "Returning (1 << num_bits) - 1 overflows a signed 32-bit int (Undefined Behavior) if num_bits >= 31; use (1LL << num_bits) - 1 (or uint32_t / __builtin_clzll for 64-bit inputs)."
      ],
      "complexity": {
        "time": "O(1)",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "O(1) Maximizing XOR via __builtin_clz",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint solve(int l, int r) {\n    int XOR_result = l ^ r;\n\n    // If l and r are the same, XOR is 0, and the max is 0.\n    if (XOR_result == 0) return 0;\n\n    // __builtin_clz returns the number of leading zeros in a 32-bit integer.\n    // 32 - __builtin_clz gives us the number of bits required to represent the number.\n    int num_bits = 32 - __builtin_clz(XOR_result);\n\n    // We want a number with 'num_bits' ones.\n    // Shifting 1 left by num_bits gives us a power of 2.\n    // Subtracting 1 gives us a solid block of 1s.\n    return (1 << num_bits) - 1;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int l, r;\n    cin >> l >> r;\n\n    cout << solve(l, r) << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "O(1) maximum pairwise XOR across any contiguous integer interval [l, r]"
      ],
      "cfProblems": [
        {
          "name": "Little Girl and Maximum XOR",
          "code": "276D",
          "note": "64-bit extension (1 <= l <= r <= 10^18); replace __builtin_clz with 64 - __builtin_clzll(l ^ r) and use 1LL << num_bits.",
          "url": "https://codeforces.com/problemset/problem/276/D"
        }
      ]
    },
    {
      "id": "bitmask-dp-101",
      "folder": "Bitmask DP",
      "title": "Bitmask DP 101: Core Patterns & Philosophy",
      "sourceFile": "Bitmask DP/Bitmask DP 101.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "bitmasks",
        "dp",
        "fundamentals",
        "assignment-dp",
        "tsp"
      ],
      "summary": "Introduces bitmask representation of subsets and the two foundational bitmask DP patterns: DP over subsets (assignment style) and DP over subsets plus last element (TSP/path style).",
      "sections": [
        {
          "heading": "Bitmask Representation & Basic C++ Operations",
          "bullets": [
            "A bitmask is an integer whose j-th bit (0/1) encodes membership of element j in a subset of {0..n-1}; e.g. for n = 5, 10110_2 encodes {1, 2, 4}.",
            "Check j-th bit: (mask & (1 << j)) != 0.",
            "Set j-th bit: mask |= (1 << j); unset: mask &= ~(1 << j); toggle: mask ^= (1 << j).",
            "Subset cardinality: __builtin_popcount(mask) for 32-bit int (__builtin_popcountll for 64-bit)."
          ],
          "table": {
            "headers": [
              "Operation",
              "C++ Expression",
              "Effect"
            ],
            "rows": [
              [
                "Test bit j",
                "mask & (1 << j)",
                "Non-zero if j is in set"
              ],
              [
                "Add j",
                "mask |= (1 << j)",
                "Sets bit j to 1"
              ],
              [
                "Remove j",
                "mask &= ~(1 << j)",
                "Clears bit j to 0"
              ],
              [
                "Flip j",
                "mask ^= (1 << j)",
                "Toggles bit j"
              ],
              [
                "Set size",
                "__builtin_popcount(mask)",
                "Counts 1-bits in mask"
              ]
            ]
          }
        },
        {
          "heading": "Pattern A: DP Over Subsets (Assignment Style)",
          "bullets": [
            "Setup: Assign n people (0..n-1) to n jobs 1-to-1 with cost[i][j] minimizing total cost (n <= 20).",
            "Key reduction: Assign people strictly in order i = 0, 1, ..., n-1; mask only tracks assigned jobs, so i = __builtin_popcount(mask) implicitly.",
            "State: dp[mask] = minimum cost to assign jobs in 'mask' to the first popcount(mask) people.",
            "Base case: dp[0] = 0; answer: dp[(1 << n) - 1]."
          ],
          "formula": "dp[mask | (1 << j)] = min(dp[mask | (1 << j)], dp[mask] + cost[popcount(mask)][j])  for j not in mask"
        },
        {
          "heading": "Pattern B: DP Over Subsets + Last Element (TSP Style)",
          "bullets": [
            "Setup: Visit all n cities (0..n-1) starting at city 0, visiting each exactly once, and ending at any city (n <= 20, typically <= 15).",
            "State: dp[mask][last] = min cost to start at 0, visit exactly the cities in 'mask' (0 included), and end at 'last'.",
            "Base case: dp[1 << 0][0] = 0 (all others INF).",
            "Answer: min over all last in 0..n-1 of dp[(1 << n) - 1][last]."
          ],
          "formula": "dp[mask | (1 << next)][next] = min(dp[mask | (1 << next)][next], dp[mask][last] + dist[last][next])"
        },
        {
          "heading": "Why Bitmask DP Works (Subset DAG Philosophy)",
          "bullets": [
            "Just like array DP (i -> i+1), tree DP (child -> parent), or knapsack (weight -> weight + w), bitmask DP builds larger partial problems from smaller ones.",
            "The 2^n subsets form a DAG ordered by size: adding a new element via mask | (1 << x) always produces a strictly larger integer mask.",
            "Iterating mask sequentially from 0 to (1 << n) - 1 guarantees all smaller subproblems are already finalized."
          ],
          "diagramNote": "Subset DAG progression: small subset (mask) --[mask | (1 << x)]--> bigger subset (newMask) --> final goal ((1 << n) - 1)."
        }
      ],
      "pitfalls": [
        "Bitwise operators (&, |, ^) have lower precedence than == and !=; always parenthesize expressions like (mask & (1 << j)) == 0.",
        "Use 1LL << j instead of 1 << j whenever j >= 31 to avoid signed 32-bit shift overflow.",
        "Initialize unreachable DP states to INF and guard transitions with if (dp[mask][last] == INF) continue; before adding edge weights.",
        "In Pattern A, never forget to check i >= n (or mask == (1 << n) - 1) before indexing cost[i][j]."
      ],
      "complexity": {
        "time": "Pattern A: O(n * 2^n); Pattern B (TSP): O(n^2 * 2^n)",
        "space": "Pattern A: O(2^n); Pattern B (TSP): O(n * 2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Bitmask Operations + Pattern A & Pattern B Core Loops",
        "snippet": "// Basic operations\nif (mask & (1 << j)) { /* j is in the set */ }\nmask |= (1 << j);   // set j-th bit\nmask &= ~(1 << j);  // unset j-th bit\nmask ^= (1 << j);   // toggle j-th bit\nint sz = __builtin_popcount(mask);\n\n// Pattern A: Assignment DP (dp[0] = 0, others INF)\nfor (int mask = 0; mask < (1 << n); mask++) {\n    int i = __builtin_popcount(mask); // next person index\n    if (i >= n) continue; // all assigned already\n    for (int j = 0; j < n; j++) {\n        if (!(mask & (1 << j))) {\n            int newMask = mask | (1 << j);\n            dp[newMask] = min(dp[newMask], dp[mask] + cost[i][j]);\n        }\n    }\n}\n\n// Pattern B: TSP-like DP (dp[1 << 0][0] = 0, others INF)\nfor (int mask = 0; mask < (1 << n); mask++) {\n    for (int last = 0; last < n; last++) {\n        if (!(mask & (1 << last))) continue; // last must be in mask\n        if (dp[mask][last] == INF) continue;\n        for (int next = 0; next < n; next++) {\n            if (mask & (1 << next)) continue; // already visited\n            int newMask = mask | (1 << next);\n            dp[newMask][next] = min(\n                dp[newMask][next],\n                dp[mask][last] + dist[last][next]\n            );\n        }\n    }\n}"
      },
      "applications": [
        "1-to-1 matching and cost assignment (Matching, Team Building)",
        "Minimum-cost Hamiltonian paths and cycles (TSP, A Simple Task)",
        "Subset partitioning and grouping (Grouping, Partition to K Equal Sum Subsets, Elevator Rides)",
        "Prime-factor parity and XOR-basis DP (Square Subsets)"
      ],
      "cfProblems": [
        {
          "name": "A Simple Task",
          "code": "11D",
          "note": "Count simple cycles in undirected graph via canonical min-vertex TSP-style DP + divide by 2.",
          "url": "https://codeforces.com/problemset/problem/11/D"
        },
        {
          "name": "Looking for Order",
          "code": "8C",
          "note": "n <= 24 subset DP with symmetry breaking (pick smallest unset bit) and path reconstruction.",
          "url": "https://codeforces.com/problemset/problem/8/C"
        },
        {
          "name": "Square Subsets",
          "code": "895C",
          "note": "19-bit prime-parity XOR mask DP compressed over distinct values 1..70.",
          "url": "https://codeforces.com/problemset/problem/895/C"
        },
        {
          "name": "Team Building",
          "code": "1316E",
          "note": "Sort descending by audience strength to compress audience count out of position-bitmask DP.",
          "url": "https://codeforces.com/problemset/problem/1316/E"
        }
      ]
    },
    {
      "id": "a-simple-task",
      "folder": "Bitmask DP",
      "title": "D. A Simple Task",
      "sourceFile": "Bitmask DP/A Simple Task.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "11D",
      "rating": "*2200",
      "tags": [
        "bitmasks",
        "dp",
        "graphs"
      ],
      "summary": "Count the number of simple cycles of length >= 3 in an undirected simple graph with n <= 19 vertices by anchoring each cycle at its smallest vertex and dividing directed counts by 2.",
      "sections": [
        {
          "heading": "Canonical Cycle Representation",
          "bullets": [
            "Undirected simple graph with 1 <= n <= 19, no self-loops or multi-edges; TL 2s, ML 256MB.",
            "A simple cycle has length >= 3, no repeated vertices, and is counted once regardless of starting node or traversal direction.",
            "To eliminate cyclic rotation duplicates, assign every cycle to its unique subset S and unique canonical starting vertex start = min(S).",
            "Only extend paths to vertices v > start so start remains the smallest node in mask."
          ]
        },
        {
          "heading": "DP State, Transitions & Cycle Closing",
          "bullets": [
            "For fixed start (0..n-1): dp[mask][u] = number of simple paths starting at start, visiting exactly vertices in mask, and ending at u.",
            "Base case: clear dp for each start, then set dp[1 << start][start] = 1.",
            "Extend u -> v: if v > start, v not in mask, and G[u][v] is true, add dp[mask][u] to dp[mask | (1 << v)][v].",
            "Close cycle: if __builtin_popcount(mask) >= 3 and G[u][start] is true, add dp[mask][u] to ans.",
            "Output ans / 2 because every undirected cycle is traversed in both clockwise and counter-clockwise directions."
          ],
          "formula": "dp[mask | (1 << v)][v] += dp[mask][u]  (v > start, v not in mask, G[u][v]);  final = ans / 2"
        }
      ],
      "pitfalls": [
        "Dividing by 2 at the end is mandatory: fixing start = min(S) avoids k-fold rotational overcounting, but each cycle still has 2 orientations (clockwise & counter-clockwise).",
        "Must require __builtin_popcount(mask) >= 3 before closing edge G[u][start]; otherwise every single edge (u, start) would be counted as a length-2 cycle.",
        "Must enforce v > start on transitions so smaller vertices cannot enter mask after start.",
        "Use 64-bit long long for dp and ans since cycle counts in dense graphs up to n = 19 exceed 32-bit int.",
        "Optimization note: clearing dp per start works in practice (pruned by !ways), or a single DP pass using start = __builtin_ctz(mask) avoids clearing n times."
      ],
      "complexity": {
        "time": "O(n^2 * 2^n) effective (O(n^3 * 2^n) outer-loop structure pruned by !ways)",
        "space": "O(n * 2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Canonical-Start Cycle Counting Bitmask DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nlong long dp[1 << 19][19];\nbool G[19][19];\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    for (int i = 0; i < m; i++) {\n        int a, b;\n        cin >> a >> b;\n        --a; --b;\n        G[a][b] = G[b][a] = true;\n    }\n\n    long long ans = 0;\n\n    // Iterate starting points\n    for (int start = 0; start < n; start++) {\n        // Clear dp\n        int LIMIT = 1 << n;\n        for (int mask = 0; mask < LIMIT; mask++)\n            for (int i = 0; i < n; i++)\n                dp[mask][i] = 0;\n\n        dp[1 << start][start] = 1;\n\n        // Iterate all masks that include 'start'\n        for (int mask = 1 << start; mask < LIMIT; mask++) {\n            if (!(mask & (1 << start))) continue;\n\n            for (int u = 0; u < n; u++) {\n                if (!(mask & (1 << u))) continue;     // u must be in mask\n                long long ways = dp[mask][u];\n                if (!ways) continue;\n\n                // Try extending to a new vertex v\n                for (int v = start + 1; v < n; v++) { // ensure v > start\n                    if (mask & (1 << v)) continue;    // already visited\n                    if (!G[u][v]) continue;           // must be adjacent\n\n                    int newMask = mask | (1 << v);\n                    dp[newMask][v] += ways;\n                }\n\n                // Try closing a cycle (only if size >= 3)\n                if (__builtin_popcount(mask) >= 3 && G[u][start]) {\n                    ans += ways;\n                }\n            }\n        }\n    }\n\n    // Each cycle counted twice (once per direction)\n    cout << ans / 2 << \"\\n\";\n}"
      },
      "applications": [
        "Counting simple paths and cycles in small graphs (n <= 20)",
        "Canonical minimum-element symmetry breaking in subset DP"
      ],
      "cfProblems": []
    },
    {
      "id": "elevator-rides",
      "folder": "Bitmask DP",
      "title": "Elevator Rides",
      "sourceFile": "Bitmask DP/Elevator Rides.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1653",
      "rating": null,
      "tags": [
        "bitmasks",
        "dp",
        "bin-packing"
      ],
      "summary": "Find the minimum number of elevator rides (capacity x) to transport n <= 20 people by storing a lexicographic pair {rides, last_weight} for every subset mask.",
      "sections": [
        {
          "heading": "Why Storing a Pair {rides, last_weight} Is Necessary",
          "bullets": [
            "Constraints: 1 <= n <= 20, 1 <= x <= 10^9, 1 <= w_i <= x.",
            "Tracking only the minimum ride count is insufficient: (3 rides, last ride weight 2) strictly beats (3 rides, last ride weight 7) because it leaves more capacity for remaining people.",
            "State: dp[mask] = {rides, last_w}, lexicographically minimized (fewest rides first, then smallest weight in the current/last ride)."
          ]
        },
        {
          "heading": "Base Case & Two-Case Transition",
          "bullets": [
            "Base case: dp[0] = {1, 0} (ready on ride #1 with current weight 0); all other masks initialized to {INF, INF}.",
            "For each person i not in mask (newMask = mask | (1 << i)):",
            "Case 1 (fits in current ride): if last_w + w[i] <= x, candidate = {rides, last_w + w[i]}.",
            "Case 2 (overflows current ride): if last_w + w[i] > x, candidate = {rides + 1, w[i]}.",
            "Update dp[newMask] = min(dp[newMask], candidate); answer is dp[(1 << n) - 1].first."
          ],
          "formula": "candidate = (last_w + w[i] <= x) ? {rides, last_w + w[i]} : {rides + 1, w[i]}"
        }
      ],
      "pitfalls": [
        "Initializing dp[0] = {0, 0} fails unless special-cased for the first person; {1, 0} relies on w[i] <= x so the first person fits on ride 1.",
        "Use long long for x, w[i], and last_w because x <= 10^9 and last_w + w[i] can reach 2 * 10^9.",
        "Greedy bin-packing heuristics (e.g. First-Fit Decreasing) can fail on adversarial weight combinations."
      ],
      "complexity": {
        "time": "O(n * 2^n)",
        "space": "O(2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Elevator Rides Lexicographic Pair Bitmask DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long x;\n    cin >> n >> x;\n\n    vector<long long> w(n);\n    for (int i = 0; i < n; i++) {\n        cin >> w[i];\n    }\n\n    int N = 1 << n; // total number of subsets\n\n    // dp[mask] = {minimum number of rides, weight of last ride}\n    const long long INF = (long long)1e18;\n    vector<pair<long long, long long>> dp(N, {INF, INF});\n\n    // base case: no one taken yet, we are \"on\" the first ride with weight 0\n    dp[0] = {1, 0};\n\n    for (int mask = 0; mask < N; mask++) {\n        auto [rides, last_w] = dp[mask];\n        if (rides == INF) continue; // unreachable state, skip\n\n        // try to add each person i who is not in 'mask'\n        for (int i = 0; i < n; i++) {\n            if (mask & (1 << i)) continue; // person i already included\n\n            int newMask = mask | (1 << i);\n            pair<long long, long long> candidate;\n\n            if (last_w + w[i] <= x) {\n                // put this person in the current (last) ride\n                candidate = {rides, last_w + w[i]};\n            } else {\n                // start a new ride with this person\n                candidate = {rides + 1, w[i]};\n            }\n\n            // keep the better (min) option for dp[newMask]\n            dp[newMask] = min(dp[newMask], candidate);\n        }\n    }\n\n    int fullMask = N - 1;\n    cout << dp[fullMask].first << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "1D bin packing for small item counts (n <= 20)",
        "Lexicographic pair-state DP compressing an extra capacity dimension"
      ],
      "cfProblems": []
    },
    {
      "id": "grouping",
      "folder": "Bitmask DP",
      "title": "Grouping (Subset Partition DP)",
      "sourceFile": "Bitmask DP/Grouping.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_u",
      "rating": null,
      "tags": [
        "bitmasks",
        "dp",
        "subset-partition"
      ],
      "summary": "Partition N <= 16 rabbits into disjoint groups to maximize total pairwise compatibility score using O(N^2 * 2^N) subset score precomputation and O(3^N) submask enumeration.",
      "sections": [
        {
          "heading": "Precomputing Subset Group Scores",
          "bullets": [
            "Constraints: 1 <= N <= 16, |A_{i,j}| <= 10^9, A_{i,i} = 0, A_{i,j} = A_{j,i}; negative scores exist so splitting rabbits can be optimal.",
            "For each subset mask in 0..(1<<N)-1, precompute groupScore[mask] = sum of a[i][j] over all pairs i < j both present in mask.",
            "Precomputation takes O(N^2 * 2^N) (~16^2 * 65536 operations)."
          ],
          "formula": "score(S) = sum_{i < j, i, j in S} a[i][j]"
        },
        {
          "heading": "Subset Partition DP & O(3^N) Submask Enumeration",
          "bullets": [
            "State: dp[mask] = maximum total score achievable by partitioning the rabbits in mask into disjoint groups.",
            "Base case: dp[0] = 0; initialize dp[1..FULL-1] = LLONG_MIN (since scores can be negative).",
            "Transition: pick the last group sub (non-empty submask of mask), leaving remaining rabbits mask ^ sub.",
            "Iterate submasks via for (int sub = mask; sub > 0; sub = (sub - 1) & mask); total iterations over all masks is sum_{mask} 2^{popcount(mask)} = 3^N (~43M for N = 16)."
          ],
          "formula": "dp[mask] = max_{sub subset mask, sub != 0} (dp[mask ^ sub] + groupScore[sub])"
        }
      ],
      "pitfalls": [
        "Do NOT initialize dp[mask] to 0 when negative pair compatibilities exist; use LLONG_MIN (safe since mask ^ sub < mask is always already computed and finite).",
        "Naive nested loop checking (sub & mask) == sub takes O(4^N) (~4.3e9 for N = 16) and TLEs; always use sub = (sub - 1) & mask for O(3^N).",
        "Sum only j > i when building groupScore[mask] so each pair is counted once, and use 64-bit long long."
      ],
      "complexity": {
        "time": "O(N^2 * 2^N + 3^N)",
        "space": "O(2^N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Subset Partition DP with Submask Iteration",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<vector<ll>> a(n, vector<ll>(n));\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < n; ++j) {\n            cin >> a[i][j];\n        }\n    }\n\n    int FULL = 1 << n;\n\n    // Precompute score of each subset\n    vector<ll> groupScore(FULL, 0);\n    for (int mask = 0; mask < FULL; ++mask) {\n        ll sum = 0;\n        for (int i = 0; i < n; ++i) {\n            if (!(mask & (1 << i))) continue;\n            for (int j = i + 1; j < n; ++j) {\n                if (mask & (1 << j)) {\n                    sum += a[i][j];\n                }\n            }\n        }\n        groupScore[mask] = sum;\n    }\n\n    // DP over subsets\n    vector<ll> dp(FULL, LLONG_MIN);\n    dp[0] = 0;\n\n    for (int mask = 1; mask < FULL; ++mask) {\n        for (int sub = mask; sub > 0; sub = (sub - 1) & mask) {\n            dp[mask] = max(dp[mask], dp[mask ^ sub] + groupScore[sub]);\n        }\n    }\n\n    cout << dp[FULL - 1] << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Grouping problems",
        "Set partition",
        "Team forming",
        "Clique partition"
      ],
      "cfProblems": []
    },
    {
      "id": "looking-for-order",
      "folder": "Bitmask DP",
      "title": "C. Looking for Order",
      "sourceFile": "Bitmask DP/Looking for Order.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "8C",
      "rating": "*2000",
      "tags": [
        "bitmasks",
        "dp"
      ],
      "summary": "Collect n <= 24 objects in minimum total squared Euclidean distance using trips of 1 or 2 objects from a fixed handbag, breaking symmetry by always picking the smallest uncollected index first.",
      "sections": [
        {
          "heading": "Trip Structure & Symmetry Breaking (Why n <= 24 Passes)",
          "bullets": [
            "Constraints: 1 <= n <= 24, integer coordinates in [-100, 100], TL 4s, ML 512MB; cost between points is squared Euclidean distance.",
            "Each trip starts and ends at handbag (0): either 0 -> i -> 0 (cost 2 * d0[i]) or 0 -> i -> j -> 0 (cost d0[i] + dist[i][j] + d0[j]).",
            "Because total time is the sum of trip costs, trip order does not affect total cost.",
            "Crucial optimization: from any mask, ALWAYS pick the smallest-index uncollected object i first, reducing transitions per mask from O(n^2) to O(n)."
          ]
        },
        {
          "heading": "DP State & Path Reconstruction",
          "bullets": [
            "State: dp[mask] = minimum time to collect objects in mask and return to the handbag (dp[0] = 0, others INF = 4e18).",
            "Option A (single object i): mask1 = mask | (1 << i), cost1 = dp[mask] + 2 * d0[i].",
            "Option B (pair i and j > i not in mask): mask2 = mask1 | (1 << j), cost2 = dp[mask] + d0[i] + dist[i][j] + d0[j].",
            "Reconstruction arrays: preMask[mask], takeI[mask], takeJ[mask] (short to fit comfortably in 512MB)."
          ],
          "formula": "dp[mask | (1<<i)] = min(..., dp[mask] + 2*d0[i]);  dp[mask | (1<<i) | (1<<j)] = min(..., dp[mask] + d0[i] + dist[i][j] + d0[j])"
        }
      ],
      "pitfalls": [
        "Looping over all pairs (i, j) instead of fixing i as the first unset bit gives O(n^2 * 2^n) (~9.6e9 for n = 24), causing TLE.",
        "For n = 24 (N = 2^24 = 16.7M), store takeI and takeJ as short (not long long) to keep total memory ~256MB inside the 512MB limit.",
        "Path output quirk in the PDF code: pushing 0 at both the start and end of every reconstructed trip vector prints consecutive 0s between trips (e.g. '0 1 2 0 0 3 0'); to print single '0' separators ('0 1 2 0 3 0'), output initial 0 once and only push_back(0) at the end of each trip.",
        "Convert 0-based DP object indices back to 1-based (i + 1, j + 1) when outputting the path."
      ],
      "complexity": {
        "time": "O(n * 2^n)",
        "space": "O(2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Symmetry-Broken Bitmask DP + Path Reconstruction",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nlong long sqr(long long x) { return x * x; }\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long xs, ys;\n    int n;\n    if (!(cin >> xs >> ys)) return 0;\n    cin >> n;\n\n    vector<long long> x(n), y(n);\n    for (int i = 0; i < n; i++) {\n        cin >> x[i] >> y[i];\n    }\n\n    // Precompute distances\n    vector<long long> d0(n);                       // distance^2 from bag (0) to i\n    vector<vector<long long>> dist(n, vector<long long>(n)); // between objects\n\n    for (int i = 0; i < n; i++) {\n        d0[i] = sqr(x[i] - xs) + sqr(y[i] - ys);\n    }\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            long long dx = x[i] - x[j];\n            long long dy = y[i] - y[j];\n            dist[i][j] = dx * dx + dy * dy;\n        }\n    }\n\n    int N = 1 << n;\n    const long long INF = (long long)4e18;\n\n    vector<long long> dp(N, INF);\n    vector<int> preMask(N, -1);\n    vector<short> takeI(N, -1), takeJ(N, -1);\n\n    dp[0] = 0;\n\n    for (int mask = 0; mask < N; mask++) {\n        if (dp[mask] == INF) continue;\n\n        // find first not-taken object\n        int i = -1;\n        for (int t = 0; t < n; t++) {\n            if (!(mask & (1 << t))) {\n                i = t;\n                break;\n            }\n        }\n        if (i == -1) continue; // all taken\n\n        // Option A: take only i\n        int mask1 = mask | (1 << i);\n        long long cost1 = dp[mask] + 2 * d0[i];\n        if (cost1 < dp[mask1]) {\n            dp[mask1] = cost1;\n            preMask[mask1] = mask;\n            takeI[mask1] = i;\n            takeJ[mask1] = -1;\n        }\n\n        // Option B: take i and some j > i\n        for (int j = i + 1; j < n; j++) {\n            if (mask & (1 << j)) continue;\n            int mask2 = mask1 | (1 << j);\n            long long cost2 = dp[mask] + d0[i] + dist[i][j] + d0[j];\n            if (cost2 < dp[mask2]) {\n                dp[mask2] = cost2;\n                preMask[mask2] = mask;\n                takeI[mask2] = i;\n                takeJ[mask2] = j;\n            }\n        }\n    }\n\n    int fullMask = (1 << n) - 1;\n    cout << dp[fullMask] << \"\\n\";\n\n    // Reconstruct path\n    vector<vector<int>> trips;\n    int cur = fullMask;\n    while (cur != 0) {\n        int pm = preMask[cur];\n        int i = takeI[cur];\n        int j = takeJ[cur];\n\n        vector<int> trip;\n        trip.push_back(0);\n        trip.push_back(i + 1); // convert to 1-based for output\n        if (j != -1) trip.push_back(j + 1);\n        trip.push_back(0);\n\n        trips.push_back(trip);\n        cur = pm;\n    }\n\n    reverse(trips.begin(), trips.end());\n\n    for (auto &trip : trips) {\n        for (int v : trip) {\n            cout << v << \" \";\n        }\n    }\n    cout << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Order-invariant pairing / grouping on n up to ~24 using lowest-unset-bit canonicalization",
        "Bitmask DP path reconstruction via parent mask + decision arrays"
      ],
      "cfProblems": []
    },
    {
      "id": "matching",
      "folder": "Bitmask DP",
      "title": "Matching",
      "sourceFile": "Bitmask DP/Matching.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_o",
      "rating": null,
      "tags": [
        "bitmasks",
        "dp",
        "combinatorics",
        "bipartite-matching"
      ],
      "summary": "Count the number of compatible perfect matchings between N <= 21 men and N women modulo 10^9 + 7 using 1D assignment-style bitmask DP.",
      "sections": [
        {
          "heading": "Problem Breakdown & Bitmask Design",
          "bullets": [
            "Constraints: 1 <= N <= 21, compatibility matrix A_{i,j} in {0, 1}, answer modulo 10^9 + 7.",
            "Directly matches Pattern A (Assignment DP), counting ways instead of minimizing cost.",
            "Use 0-based indexing: men 0..N-1 are assigned in fixed order, while mask of N bits tracks which women are already matched."
          ]
        },
        {
          "heading": "DP State & Transitions",
          "bullets": [
            "State: dp[mask] = number of ways to match the first k = __builtin_popcount(mask) men (0..k-1) with exactly the women in mask.",
            "Base case: dp[0] = 1 (one empty matching).",
            "From mask with dp[mask] != 0 and i = __builtin_popcount(mask) < N, iterate women j in 0..N-1:",
            "If !(mask & (1 << j)) and a[i][j] == 1, add dp[mask] to dp[mask | (1 << j)] modulo MOD.",
            "Answer: dp[(1 << N) - 1]."
          ],
          "formula": "dp[mask | (1 << j)] = (dp[mask | (1 << j)] + dp[mask]) mod (10^9 + 7)  where i = popcount(mask), a[i][j] == 1"
        }
      ],
      "pitfalls": [
        "Using a 2D state dp[i][mask] wastes time and memory; i is uniquely determined by __builtin_popcount(mask).",
        "For N = 21 (2^21 = 2,097,152), prune dead states with if (dp[mask] == 0) continue; and use fast addmod (branch subtraction instead of %) to avoid TLE.",
        "Do not forget base case dp[0] = 1 (not 0)."
      ],
      "complexity": {
        "time": "O(N * 2^N)",
        "space": "O(2^N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Bipartite Perfect Matching Count DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MOD = 1e9 + 7;\n\nint addmod(int a, int b) {\n    a += b;\n    if (a >= MOD) a -= MOD;\n    return a;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int N;\n    cin >> N;\n\n    // a[i][j]: compatibility of man i and woman j\n    // using 0-based indexing\n    vector<vector<int>> a(N, vector<int>(N));\n    for (int i = 0; i < N; i++) {\n        for (int j = 0; j < N; j++) {\n            cin >> a[i][j];\n        }\n    }\n\n    int totalMasks = 1 << N;\n    vector<int> dp(totalMasks, 0);\n\n    // Base case: no men matched, no women used\n    dp[0] = 1;\n\n    // Iterate over all masks\n    for (int mask = 0; mask < totalMasks; mask++) {\n        // How many men are already matched?\n        int i = __builtin_popcount(mask);\n\n        // If i == N, we've already matched all men, no need to continue\n        if (i >= N) continue;\n\n        // If there are 0 ways to reach this mask, skip\n        if (dp[mask] == 0) continue;\n\n        // Try to match man i with some compatible woman j\n        for (int j = 0; j < N; j++) {\n            // If woman j is not used yet AND compatible with man i\n            if (!(mask & (1 << j)) && a[i][j] == 1) {\n                int newMask = mask | (1 << j);\n                dp[newMask] = addmod(dp[newMask], dp[mask]);\n            }\n        }\n    }\n\n    // Answer: all N men matched with all N women (all bits set)\n    int fullMask = (1 << N) - 1;\n    cout << dp[fullMask] << '\\n';\n\n    return 0;\n}"
      },
      "applications": [
        "Counting perfect matchings / permanent of a binary matrix for N <= 21",
        "Counting constrained permutations with element-position compatibility"
      ],
      "cfProblems": []
    },
    {
      "id": "partition-to-k-equal-sum-subsets",
      "folder": "Bitmask DP",
      "title": "698. Partition to K Equal Sum Subsets",
      "sourceFile": "Bitmask DP/Partition to K Equal Sum Subsets.pdf",
      "kind": "problem",
      "platform": "LeetCode",
      "problemCode": "698",
      "rating": "Medium",
      "tags": [
        "bitmasks",
        "dp",
        "subset-partition"
      ],
      "summary": "Determine whether an array of n <= 16 positive integers can be partitioned into k equal-sum subsets by tracking the current partial bucket sum modulo target for each bitmask.",
      "sections": [
        {
          "heading": "Mandatory Pre-Checks & Key Insight",
          "bullets": [
            "Constraints: 1 <= k <= nums.length <= 16, 1 <= nums[i] <= 10^4.",
            "Compute total = sum(nums); if total % k != 0, immediately return false.",
            "Each subset must sum to target = total / k; if any element > target (checked via nums[0] > target after descending sort), return false."
          ]
        },
        {
          "heading": "DP State & Modulo-Target Transition",
          "bullets": [
            "State: dp[mask] = current accumulated sum (0 .. target - 1) of the ongoing subset for used elements 'mask' (-1 if unreachable), assuming all prior subsets already summed to exactly target.",
            "dp[mask] == 0 means either we are at the start (dp[0] = 0) or we just finished one subset and are starting the next.",
            "Transition: for unused i with dp[mask] + nums[i] <= target, set dp[mask | (1 << i)] = (dp[mask] + nums[i]) % target.",
            "Answer: dp[(1 << n) - 1] == 0 (all elements used and the k-th subset completed cleanly)."
          ],
          "formula": "dp[mask | (1 << i)] = (dp[mask] + nums[i]) % target  when dp[mask] != -1 and dp[mask] + nums[i] <= target"
        }
      ],
      "pitfalls": [
        "Initialize dp to -1 (unreachable), NOT 0, because 0 indicates a valid completed bucket.",
        "Always check dp[mask] + nums[i] <= target before taking % target; otherwise an element could wrap across two buckets and produce an invalid partition.",
        "Why overwriting dp[newMask] is safe: every valid way to reach newMask has the exact same sum of elements, so its remainder mod target is invariant.",
        "Sorting descending lets nums[0] > target fail fast before allocating 2^n states."
      ],
      "complexity": {
        "time": "O(n * 2^n)",
        "space": "O(2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "LeetCode 698 Bitmask DP Solution",
        "snippet": "class Solution {\npublic:\n    bool canPartitionKSubsets(vector<int>& nums, int k) {\n        int n = nums.size();\n        int total = 0;\n        for (int x : nums) total += x;\n\n        if (total % k != 0) return false;\n        int target = total / k;\n\n        // Optimization: sort descending (prunes faster)\n        sort(nums.rbegin(), nums.rend());\n        if (nums[0] > target) return false;\n\n        int N = 1 << n;\n        vector<int> dp(N, -1);\n        dp[0] = 0;\n\n        for (int mask = 0; mask < N; mask++) {\n            if (dp[mask] == -1) continue;\n\n            for (int i = 0; i < n; i++) {\n                if (mask & (1 << i)) continue;\n\n                if (dp[mask] + nums[i] <= target) {\n                    int newMask = mask | (1 << i);\n                    int newSum = (dp[mask] + nums[i]) % target;\n                    dp[newMask] = newSum;\n                }\n            }\n        }\n\n        return dp[N - 1] == 0;\n    }\n};"
      },
      "applications": [
        "Equal-sum k-partitioning (replaces O(3^n) submask DP with O(n * 2^n) when bucket target is fixed)",
        "Matchsticks to Square (k = 4 special case)"
      ],
      "cfProblems": []
    },
    {
      "id": "square-subsets",
      "folder": "Bitmask DP",
      "title": "C. Square Subsets",
      "sourceFile": "Bitmask DP/Square Subsets.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "895C",
      "rating": "*2000",
      "tags": [
        "bitmasks",
        "combinatorics",
        "dp",
        "math"
      ],
      "summary": "Count non-empty index subsets of n <= 10^5 numbers (1 <= a_i <= 70) whose product is a perfect square by encoding prime-exponent parities into a 19-bit mask and transitioning once per distinct value.",
      "sections": [
        {
          "heading": "Prime-Parity Bitmask & Value Grouping",
          "bullets": [
            "Constraints: 1 <= n <= 10^5, 1 <= a_i <= 70, TL 4s, ML 256MB, answer modulo 10^9 + 7.",
            "A product is a perfect square iff every prime factor has even total exponent (parity = 0 mod 2).",
            "There are only P = 19 primes <= 70: {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67}, giving 2^19 = 524,288 masks.",
            "Each value v in 1..70 gets a parity mask valMask[v]; multiplying elements corresponds to XORing their masks.",
            "Instead of n DP steps, count cnt[v] for each v in 1..70 and transition at most 70 times!"
          ]
        },
        {
          "heading": "Even/Odd Subsets Combinatorics & XOR DP",
          "bullets": [
            "For any value v appearing c = cnt[v] > 0 times: out of 2^c index subsets of those c copies, exactly 2^(c-1) have even size (XOR unchanged) and 2^(c-1) have odd size (XOR flips by mv = valMask[v]).",
            "State: dp[mask] = number of subsets from processed values whose mask XOR equals 'mask'.",
            "Base case: dp[0] = 1 (empty subset), others 0.",
            "Transition per mask with dp[mask] > 0: add dp[mask] * evenWays to next_dp[mask], and dp[mask] * oddWays to next_dp[mask ^ mv].",
            "Final answer: (dp[0] - 1 + MOD) % MOD to exclude the empty subset."
          ],
          "formula": "evenWays = oddWays = 2^(cnt[v] - 1) mod MOD;  next_dp[mask] += dp[mask]*evenWays;  next_dp[mask^mv] += dp[mask]*oddWays"
        }
      ],
      "pitfalls": [
        "Transitioning per array element is O(n * 2^19) (~5e10) and TLEs; you MUST compress by distinct values v in [1..70] (O(70 * 2^19)).",
        "Subtract 1 from dp[0] to exclude the empty subset, and normalize negative values (if dp[0] == 0 mod MOD) with if (ans < 0) ans += MOD;.",
        "Do not forget prime factorization uses parity (exponent mod 2), not divisibility alone (e.g., 4 = 2^2 has mask 0, 12 = 2^2 * 3 has bit for 3 only).",
        "Two subsets with different index sets count as distinct even if their multiset of values is identical."
      ],
      "complexity": {
        "time": "O(n + 70 * 2^19) (~3.7e7 ops)",
        "space": "O(2^19) (~8 MB)"
      },
      "code": {
        "lang": "cpp",
        "title": "19-Prime Parity XOR Bitmask DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst long long MOD = 1000000007LL;\n\nlong long modPow(long long base, long long exp) {\n    long long res = 1;\n    base %= MOD;\n    while (exp > 0) {\n        if (exp & 1) res = (res * base) % MOD;\n        base = (base * base) % MOD;\n        exp >>= 1;\n    }\n    return res;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n    }\n\n    // Step 1: list of primes up to 70\n    vector<int> primes = {\n        2, 3, 5, 7, 11, 13, 17, 19, 23,\n        29, 31, 37, 41, 43, 47, 53, 59, 61, 67\n    };\n    int P = (int)primes.size(); // 19\n    int MAXMASK = 1 << P;\n\n    // Step 2: precompute mask for each v in [1..70]\n    int valMask[71];\n    for (int v = 1; v <= 70; v++) {\n        int x = v;\n        int mask = 0;\n        for (int i = 0; i < P; i++) {\n            int p = primes[i];\n            int cnt = 0;\n            while (x % p == 0) {\n                x /= p;\n                cnt ^= 1; // toggle parity\n            }\n            if (cnt & 1) {\n                mask |= (1 << i);\n            }\n        }\n        valMask[v] = mask;\n    }\n\n    // Step 3: count occurrences of each value\n    int cnt[71] = {0};\n    for (int i = 0; i < n; i++) {\n        cnt[a[i]]++;\n    }\n\n    // Step 4: DP over masks\n    vector<long long> dp(MAXMASK, 0), next_dp(MAXMASK);\n    dp[0] = 1; // empty subset\n\n    // Process each value from 1 to 70\n    for (int v = 1; v <= 70; v++) {\n        int c = cnt[v];\n        if (c == 0) continue;\n\n        long long evenWays = modPow(2, c - 1); // number of even subsets from c\n        long long oddWays  = evenWays;         // same as even\n\n        int mv = valMask[v];\n\n        fill(next_dp.begin(), next_dp.end(), 0);\n\n        for (int mask = 0; mask < MAXMASK; mask++) {\n            if (dp[mask] == 0) continue;\n            long long cur = dp[mask];\n\n            // pick even number of v's: XOR unchanged\n            long long addEven = (cur * evenWays) % MOD;\n            next_dp[mask] = (next_dp[mask] + addEven) % MOD;\n\n            // pick odd number of v's: XOR flips by mv\n            long long addOdd = (cur * oddWays) % MOD;\n            int newMask = mask ^ mv;\n            next_dp[newMask] = (next_dp[newMask] + addOdd) % MOD;\n        }\n\n        dp.swap(next_dp);\n    }\n\n    // dp[0] = number of subsets (including empty) whose product is a perfect square\n    long long ans = dp[0] - 1; // exclude empty subset\n    if (ans < 0) ans += MOD;\n    cout << ans % MOD << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Multiplicative square/k-th power subset counting over small value ranges",
        "Frequency-compressed XOR DP (note: linear-basis rank gives 2^(n - rank) - 1 alternative)"
      ],
      "cfProblems": []
    },
    {
      "id": "team-building",
      "folder": "Bitmask DP",
      "title": "E. Team Building",
      "sourceFile": "Bitmask DP/Team Building.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "1316E",
      "rating": "*2300",
      "tags": [
        "bitmasks",
        "dp",
        "greedy",
        "sortings"
      ],
      "summary": "Select p <= 7 players and k audience members from n <= 10^5 people to maximize total strength by sorting people descending by audience strength a[i] so the audience count is inferred without an extra DP dimension.",
      "sections": [
        {
          "heading": "Position Bitmask + Greedy Sorting Dimension Compression",
          "bullets": [
            "Constraints: 2 <= n <= 10^5, 1 <= p <= 7, 1 <= k, p + k <= n; 1 <= a_i, s_{i,j} <= 10^9; TL 3s, ML 256MB.",
            "n is way too large to bitmask people, so bitmask the p <= 7 positions instead (2^p <= 128 masks).",
            "Greedy observation: for any fixed choice of p players, the optimal k audience members are always the k remaining people with the highest a[i].",
            "Sorting people in descending order of a[i] means the first k non-players encountered in prefix 0..idx-1 automatically form the audience, eliminating any audience-count DP dimension."
          ]
        },
        {
          "heading": "DP State & Rolling Transitions",
          "bullets": [
            "State: dp[mask] = max strength after processing the first idx people (sorted by decreasing a[i]), with filled positions given by mask (dp[0] = 0, others NEG_INF = -(1LL << 60)).",
            "For person i = order[idx], initialize new_dp = dp (option to skip person i).",
            "For each reachable mask: players_used = __builtin_popcount(mask), so audience_used = idx - players_used.",
            "Option 1 (Audience): if audience_used < k, new_dp[mask] = max(new_dp[mask], dp[mask] + a[i]).",
            "Option 2 (Player): for each empty position j (bit j == 0 in mask), new_dp[mask | (1 << j)] = max(..., dp[mask] + s[i][j]).",
            "Final answer: dp[(1 << p) - 1]."
          ],
          "formula": "audience_used = idx - popcount(mask);  if (audience_used < k) take a[i];  else skip or assign position j"
        }
      ],
      "pitfalls": [
        "Without sorting descending by a[i], tracking audience count requires an O(k) dimension (O(n * k * 2^p) -> TLE).",
        "Use a separate new_dp = dp rolling buffer and dp.swap(new_dp) each person; updating dp in-place would allow one person to occupy multiple positions or be both player and audience.",
        "Always check if (dp[mask] == NEG_INF) continue; and use 64-bit long long (total strength up to ~10^14).",
        "Code note from PDF: strip p0_i0_08 omitted the lambda capture '[&]' before (int x, int y); '[&]' is required for the sort comparator to compile."
      ],
      "complexity": {
        "time": "O(n log n + n * p * 2^p)",
        "space": "O(n * p + 2^p)"
      },
      "code": {
        "lang": "cpp",
        "title": "Greedy-Sorted Position Bitmask DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long NEG_INF = -(1LL << 60);\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(NULL);\n\n    int n, p, k;\n    cin >> n >> p >> k;\n\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n\n    vector<vector<long long>> s(n, vector<long long>(p));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < p; j++)\n            cin >> s[i][j];\n\n    // Sort people by decreasing audience strength\n    vector<int> order(n);\n    iota(order.begin(), order.end(), 0);\n    sort(order.begin(), order.end(), [&](int x, int y) {\n        return a[x] > a[y];\n    });\n\n    int MAX_MASK = 1 << p;\n    vector<long long> dp(MAX_MASK, NEG_INF);\n    dp[0] = 0;\n\n    // Process each person\n    for (int idx = 0; idx < n; idx++) {\n        int i = order[idx];\n        vector<long long> new_dp = dp;\n\n        for (int mask = 0; mask < MAX_MASK; mask++) {\n            if (dp[mask] == NEG_INF) continue;\n\n            int players_used = __builtin_popcount(mask);\n            int audience_used = idx - players_used;\n\n            // Option 1: use as audience\n            if (audience_used < k) {\n                new_dp[mask] = max(new_dp[mask], dp[mask] + a[i]);\n            }\n\n            // Option 2: use as player\n            for (int j = 0; j < p; j++) {\n                if (!(mask & (1 << j))) {\n                    int newMask = mask | (1 << j);\n                    new_dp[newMask] = max(\n                        new_dp[newMask],\n                        dp[mask] + s[i][j]\n                    );\n                }\n            }\n        }\n\n        dp.swap(new_dp);\n    }\n\n    int fullMask = (1 << p) - 1;\n    cout << dp[fullMask] << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Hybrid greedy + small-set bitmask DP (large n, tiny role set p)",
        "Prefix-order compression when secondary selection criterion depends only on rank"
      ],
      "cfProblems": []
    },
    {
      "id": "tsp",
      "folder": "Bitmask DP",
      "title": "Travelling Salesman Problem (Bangalore Tour)",
      "sourceFile": "Bitmask DP/TSP.pdf",
      "kind": "problem",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "bitmasks",
        "dp",
        "tsp",
        "hamiltonian-cycle"
      ],
      "summary": "Find the minimum airfare Hamiltonian cycle starting at Bangalore (city 0), visiting n other cities (1..n) once each, and returning to Bangalore.",
      "sections": [
        {
          "heading": "Problem Breakdown & Bitmask Mapping",
          "bullets": [
            "Total cities m = n + 1 (n <= 10, t <= 10 test cases, 0 <= airfare <= 10000); graph is complete directed.",
            "Input provides (n+1)*(n+1) - (n+1) airfares, omitting self-loops cost[i][i].",
            "City 0 (Bangalore) is fixed as start/end and excluded from the bitmask.",
            "Bit k (0..n-1) in mask represents city k + 1 (1..n); FULL = (1 << n) - 1."
          ]
        },
        {
          "heading": "DP State, Base Case & Transitions",
          "bullets": [
            "State: dp[mask][u] = minimum cost to start at 0, visit exactly the cities in mask, and currently end at city u (1 <= u <= n, bit u - 1 set in mask).",
            "Base case: dp[1 << (u - 1)][u] = cost[0][u] for u = 1..n; all other entries initialized to INF = 1e18.",
            "Transition: from reachable (mask, u), try any unvisited v in 1..n (bit v - 1 is 0) and relax dp[mask | (1 << (v - 1))][v].",
            "Final tour cost: close the cycle from each last city u back to 0."
          ],
          "formula": "ans = min_{1 <= u <= n} (dp[(1 << n) - 1][u] + cost[u][0])"
        }
      ],
      "pitfalls": [
        "Do not read diagonal entries cost[i][i] from input; input skips i == j, so explicitly keep cost[i][i] = 0.",
        "Keep city index u (1..n) vs bit index (u - 1) (0..n-1) consistent everywhere.",
        "Do not forget the return leg + cost[u][0] at the end; dp[FULL][u] alone is only a Hamiltonian path.",
        "Directed graph: cost[u][v] may differ from cost[v][u]."
      ],
      "complexity": {
        "time": "O(t * n^2 * 2^n)",
        "space": "O(n * 2^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "TSP Bitmask DP Solution",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n    while (t--) {\n        int n;\n        cin >> n;\n\n        int m = n + 1; // total cities including Bangalore (0..n)\n\n        // Read cost matrix\n        vector<vector<long long>> cost(m, vector<long long>(m, 0));\n        for (int i = 0; i < m; i++) {\n            for (int j = 0; j < m; j++) {\n                if (i == j) {\n                    cost[i][j] = 0; // not given in input\n                } else {\n                    long long x;\n                    cin >> x;\n                    cost[i][j] = x;\n                }\n            }\n        }\n\n        // Bitmask DP over cities 1..n\n        // mask: bits 0..n-1 represent cities 1..n\n        int FULL = (1 << n) - 1;\n\n        const long long INF = (long long)1e18;\n        // dp[mask][u] = min cost to start at 0, visit exactly 'mask', end at city u (1..n)\n        vector<vector<long long>> dp(1 << n, vector<long long>(m, INF));\n\n        // Base cases: directly go from Bangalore (0) to each city u\n        for (int u = 1; u <= n; u++) {\n            int mask = 1 << (u - 1);\n            dp[mask][u] = cost[0][u];\n        }\n\n        // Transitions\n        for (int mask = 0; mask <= FULL; mask++) {\n            for (int u = 1; u <= n; u++) {\n                // u must be included in mask as the last visited city\n                if (!(mask & (1 << (u - 1)))) continue;\n\n                long long cur = dp[mask][u];\n                if (cur == INF) continue; // unreachable state\n\n                // Try to go to a new city v not yet visited\n                for (int v = 1; v <= n; v++) {\n                    if (mask & (1 << (v - 1))) continue; // v is already in mask\n\n                    int newMask = mask | (1 << (v - 1));\n                    long long newCost = cur + cost[u][v];\n                    if (newCost < dp[newMask][v]) {\n                        dp[newMask][v] = newCost;\n                    }\n                }\n            }\n        }\n\n        // Now we have visited all cities 1..n (mask = FULL).\n        // Return from each possible last city u back to Bangalore (0)\n        long long ans = INF;\n        for (int u = 1; u <= n; u++) {\n            long long tourCost = dp[FULL][u] + cost[u][0];\n            if (tourCost < ans) {\n                ans = tourCost;\n            }\n        }\n\n        cout << ans << \"\\n\";\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Fixed-origin routing and vehicle/courier tours",
        "Shortest superstring and permutation-cost minimization"
      ],
      "cfProblems": [
        {
          "name": "A Simple Task",
          "code": "11D",
          "note": "Counts Hamiltonian cycles over every canonical vertex subset instead of minimizing tour cost.",
          "url": "https://codeforces.com/problemset/problem/11/D"
        },
        {
          "name": "Looking for Order",
          "code": "8C",
          "note": "Star-shaped fixed-origin round trips carrying at most 2 objects per trip.",
          "url": "https://codeforces.com/problemset/problem/8/C"
        }
      ]
    },
    {
      "id": "constructive-algorithms-101",
      "folder": "Constructive Algorithms",
      "title": "Constructive Algorithms 101",
      "sourceFile": "Constructive Algorithms/Constructive Algorithms 101.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "constructive-algorithms",
        "ad-hoc",
        "invariants",
        "parity",
        "brute-force-exploration",
        "cses-1070"
      ],
      "summary": "Constructive algorithms build valid structures (arrays, graphs, permutations) via small-case brute-force exploration, invariant/parity analysis, problem recasting, and simple O(n) constructions.",
      "sections": [
        {
          "heading": "Core Characteristics & Foundational Mindset",
          "bullets": [
            "Goal is building an explicit valid structure (often preceded by YES/NO) rather than computing a single numeric answer; solutions hinge on a key structural insight.",
            "Problems vs. Exercises: exercises have known algorithms; problems require open-ended investigation (mathematical + psychological persistence).",
            "Start Small: inspect n = 1, 2, 3, 4 manually or programmatically before tackling n = 1000.",
            "Look for Invariants: identify forced properties of any valid output (total sum, parity, modulo residue).",
            "Consider Extreme Cases: min n, max n, all-equal inputs.",
            "Work Backwards & Try Greedy: trace backward from the goal state, or try placing extremes (e.g., largest elements first)."
          ]
        },
        {
          "heading": "Five Strategies for Constructive Problems",
          "bullets": [
            "1. Systematic Exploration (4-step framework): (a) Solve small cases manually or with a brute-force explorer, (b) Observe patterns (e.g., same-parity grouping), (c) Make reasonable guesses, (d) Rigorously prove/disprove.",
            "2. Algorithmic & Structural Techniques: problem reduction (smaller cases / lower dimensions), Divide & Conquer, Greedy, Binary notations, and Remodeling into a standard problem.",
            "3. Special & Edge Cases: tackle restricted special cases if general exhaustion is hard; handle tiny n carefully and double-check brute-force outputs.",
            "4. Idea Generation & Analysis: brainstorm multiple ideas, evaluate coding cost-effectiveness, dissect why wrong guesses fail, and avoid overthinking.",
            "5. Pictures, Recasting & Point of View: visualize via diagrams/graphs/geometry, shift perspective, or recast across domains (geometry <-> logic, algebra <-> combinatorics)."
          ]
        },
        {
          "heading": "Case Study: CSES 1070 — Permutations",
          "bullets": [
            "Task: construct a 'beautiful' permutation of 1..n where no adjacent elements differ by 1 (|a[i] - a[i-1]| != 1); e.g. n = 5 -> 4 2 5 3 1.",
            "Step 1 (Brute-force explorer): iterate std::next_permutation over iota(1..n) to enumerate valid permutations for n = 1..6.",
            "Step 2 (Pattern observation): valid permutations often group elements of the same parity together so consecutive elements differ by >= 2.",
            "Step 3–4 (Guess & Proof): output [all evens] followed by [all odds] (2, 4, ..., 1, 3, ...). For n >= 4, max_even >= 4 and first_odd == 1, so boundary gap >= 3 != 1."
          ],
          "table": {
            "headers": [
              "n",
              "Valid Permutations Count",
              "Sample Valid Outputs"
            ],
            "rows": [
              [
                "1",
                "1",
                "1"
              ],
              [
                "2",
                "0",
                "NO SOLUTION"
              ],
              [
                "3",
                "0",
                "NO SOLUTION"
              ],
              [
                "4",
                "2",
                "2 4 1 3, 3 1 4 2"
              ],
              [
                "5",
                "14",
                "1 3 5 2 4, ..., 4 2 5 3 1, 5 3 1 4 2"
              ],
              [
                "6",
                "90",
                "1 3 5 2 4 6, ..., 6 4 2 5 3 1"
              ]
            ]
          },
          "diagramNote": "Layout [all evens] [all odds] guarantees internal differences of 2 and boundary difference (largest_even - 1) >= 3 for all n >= 4."
        }
      ],
      "pitfalls": [
        "Putting [all odds] before [all evens] in ascending order fails at n = 4 (1 3 2 4 has |3 - 2| = 1), whereas [all evens] [all odds] (2 4 1 3) works for every n >= 4.",
        "Missing small impossible/trivial edge cases (e.g., n = 1 has solution '1', while n = 2 and n = 3 have NO SOLUTION).",
        "Guessing a construction on n >= 5 without writing a quick brute-force checker on n = 1..7 to catch small counterexamples."
      ],
      "complexity": {
        "time": "O(n) for the final Permutations construction (O(n! * n) for the exploratory brute-force script)",
        "space": "O(1) extra space for the streaming construction (O(n) for brute force)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1070 Permutations — Final O(n) Construction",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    if(n == 1) {\n        cout << \"1\\n\";\n        return 0;\n    }\n\n    if(n == 2 || n == 3) {\n        cout << \"NO SOLUTION\\n\";\n        return 0;\n    }\n\n    for(int i=2; i<=n; i+=2) {\n        cout << i << \" \";\n    }\n\n    for(int i=1; i<=n; i+=2) {\n        cout << i << \" \";\n    }\n\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Step 1 Explorer: Brute-Force Enumeration via next_permutation",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n// Function to check if a permutation is valid (beautiful)\nbool isBeautiful(const vector<int>& a) {\n    for (int i = 1; i < (int)a.size(); i++) {\n        if (abs(a[i] - a[i - 1]) == 1) // adjacent elements differ by 1\n            return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    iota(a.begin(), a.end(), 1); // fill vector with 1, 2, ..., n\n\n    int count = 0; // optional: count how many valid permutations exist\n\n    do {\n        if (isBeautiful(a)) {\n            for (int x : a) cout << x << \" \";\n            cout << \"\\n\";\n            count++;\n        }\n    } while (next_permutation(a.begin(), a.end()));\n\n    cerr << \"Total valid permutations: \" << count << \"\\n\"; // print count to stderr\n\n    return 0;\n}"
        }
      ],
      "applications": [
        "Permutation, array, binary-string, and grid construction problems in Div. 2/3 contests",
        "Using small-N brute force (N <= 8) to discover parity, modular, or block-pattern structures"
      ],
      "cfProblems": [
        {
          "name": "Balanced Array",
          "code": "1343B",
          "note": "Parity split into even first half and odd second half with equal sums; fails when (n / 2) is odd.",
          "url": "https://codeforces.com/problemset/problem/1343/B"
        },
        {
          "name": "Same Parity Summands",
          "code": "1352B",
          "note": "Construct k same-parity positive summands summing to n; classic case analysis on parity and edge bounds.",
          "url": "https://codeforces.com/problemset/problem/1352/B"
        },
        {
          "name": "Phoenix and Beauty",
          "code": "1348B",
          "note": "Period-k repeating block construction after checking distinct count <= k.",
          "url": "https://codeforces.com/problemset/problem/1348/B"
        },
        {
          "name": "Berland Crossword",
          "code": "1494B",
          "note": "Check small corner configurations (2^4) to satisfy four border counts.",
          "url": "https://codeforces.com/problemset/problem/1494/B"
        },
        {
          "name": "Team",
          "code": "401C",
          "note": "Construct binary string without '00' or '111' via greedy slot placement and boundary checks.",
          "url": "https://codeforces.com/problemset/problem/401/C"
        }
      ]
    },
    {
      "id": "greedy-algorithms-101",
      "folder": "Greedy Algorithms",
      "title": "Greedy Algorithms 101",
      "sourceFile": "Greedy Algorithms/Greedy Algorithms 101.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "greedy",
        "invariants",
        "monovariants",
        "interval-scheduling",
        "proof-techniques"
      ],
      "summary": "Greedy algorithms irrevocably commit to locally optimal choices (often via extreme elements, sorting, or heaps) and are proved correct and terminating using invariants and monovariants.",
      "sections": [
        {
          "heading": "Core Idea & Comparison with Backtracking",
          "bullets": [
            "Greedy makes the locally optimal choice at each step, never backtracks/reverts decisions, and directly constructs the final answer.",
            "Central heuristic: focus on extreme elements (biggest, smallest, earliest finish, highest value/weight); greedy is a way of thinking, not a single fixed algorithm.",
            "Contrast: Complete Search/Backtracking tries combinations and undoes choices; Greedy is faster and can substitute heavier DP/search when valid.",
            "Two required conditions: (1) Greedy-choice property (local optimum can extend to a global optimum) and (2) Optimal substructure (global optimum builds on optimal subproblems). If either fails, greedy is NOT guaranteed correct."
          ]
        },
        {
          "heading": "General 4-Step Workflow",
          "bullets": [
            "1. Problem Analysis: identify exact optimization goal (min time, max profit, min items).",
            "2. Brainstorm a Greedy Choice: e.g., Activity Selection -> earliest end time; Huffman Coding -> two smallest-frequency characters; Fractional Knapsack -> highest value per unit weight.",
            "3. Prove It (most critical step): ask 'If I make this choice now, can I still reach an optimal solution?' Often proved by contradiction / exchange argument.",
            "4. Implementation: sort by greedy key and scan linearly, or use a priority queue (heap) to extract the next best element dynamically."
          ]
        },
        {
          "heading": "Invariants & Monovariants (Rigorous Proofs)",
          "bullets": [
            "Invariant: condition true before, during, and after every step (e.g., Tic-Tac-Toe |#X - #O| <= 1).",
            "Invariant proof template: Initialization (trivial empty/base state is good) -> Maintenance (each greedy step preserves goodness) -> Termination (loop exit implies optimal/valid answer).",
            "Monovariant (monotonic invariant): bounded quantity changing strictly in one direction each step (e.g., Bubble Sort inversions strictly decrease -> termination guaranteed).",
            "Monovariant proof template: pick bounded metric (remaining items, remaining capacity, potential function) -> prove strict increase/decrease per step -> boundedness guarantees finite termination."
          ]
        },
        {
          "heading": "Case Study: Activity Selection & Contest Mental Trick",
          "bullets": [
            "Activity Selection (Interval Scheduling): sort intervals by end time; repeatedly pick the earliest-ending activity compatible with the last chosen one.",
            "Invariant: the chosen set is always non-overlapping and optimal for all activities considered so far.",
            "Monovariant: finishing time of the last chosen activity strictly increases each selection, guaranteeing progress and termination.",
            "Contest Mental Check: ask (1) 'What must remain true no matter what?' (invariant) and (2) 'What measure always improves toward the goal?' (monovariant). Answering both strongly validates the greedy strategy."
          ]
        }
      ],
      "pitfalls": [
        "Confusing greedy intuition with proof — e.g., sorting intervals by start time or shortest duration instead of earliest end time fails on simple counterexamples.",
        "Applying greedy when greedy-choice property fails (e.g., 0/1 Knapsack instead of Fractional Knapsack, or arbitrary coin denominations).",
        "Forgetting to check tie-breaking or compatibility inequalities (e.g., strict `<` vs `<=` overlap at interval endpoints)."
      ],
      "complexity": {
        "time": "Typically O(n log n) when sorting by greedy criterion or maintaining a heap; O(n) scan afterward",
        "space": "O(n) for storing/sorting items or heap (O(1) auxiliary beyond input)"
      },
      "code": null,
      "applications": [
        "Interval scheduling, task/deadline scheduling, and resource matching",
        "Huffman coding, fractional knapsack, and heap-driven simulation problems",
        "Proving algorithm correctness and finite termination in contests via invariants & monovariants"
      ],
      "cfProblems": [
        {
          "name": "Dragons",
          "code": "230A",
          "note": "Sort dragons by ascending required strength and take positive bonuses greedily.",
          "url": "https://codeforces.com/problemset/problem/230/A"
        },
        {
          "name": "Exams",
          "code": "479C",
          "note": "Sort by main date and greedily pick the earliest valid date preserving non-decreasing order (invariant).",
          "url": "https://codeforces.com/problemset/problem/479/C"
        },
        {
          "name": "USB vs. PS/2",
          "code": "762B",
          "note": "Sort peripherals by cost; allocate dedicated ports first, then universal ports greedily.",
          "url": "https://codeforces.com/problemset/problem/762/B"
        },
        {
          "name": "Fox and Box Accumulation",
          "code": "388A",
          "note": "Sort box strengths and greedily assign to existing piles or start minimal new piles.",
          "url": "https://codeforces.com/problemset/problem/388/A"
        },
        {
          "name": "Most Socially-Distanced Subsequence",
          "code": "1364B",
          "note": "Keep only endpoints and strict local peaks/valleys; interior monotonic points never improve total distance.",
          "url": "https://codeforces.com/problemset/problem/1364/B"
        }
      ]
    },
    {
      "id": "digit-dp-101",
      "folder": "Digit DP",
      "title": "Digit DP 101",
      "sourceFile": "Digit DP/Digit DP 101.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "digit-dp",
        "dp",
        "memoization",
        "recursion",
        "counting"
      ],
      "summary": "Digit DP counts or aggregates properties over integers <= N by building numbers digit-by-digit (MSB to LSB) while tracking position, upper-bound tightness, leading-zero status, and domain constraints.",
      "sections": [
        {
          "heading": "Core Intuition & Classic State Variables",
          "bullets": [
            "Process decimal digits from left (most significant) to right (least significant) instead of iterating 0..N.",
            "pos: current digit index in 0..len-1.",
            "tight (or isBound): 1 if chosen prefix equals N's prefix (next digit <= digits[pos]); 0 if already strictly smaller (next digit 0..9 freely).",
            "leadingZero (or started): 1 if only leading zeros have been placed so far; prevents leading zeros from affecting digit sums, adjacency checks, or distinct-digit sets.",
            "Extra bounded states as required: sumSoFar, modSoFar, prevDigit, nonZeroCount, usedMask, etc."
          ],
          "formula": "nextTight = tight && (d == limit); nextLeadingZero = leadingZero && (d == 0)"
        },
        {
          "heading": "Memoization Rule & Bound Safety",
          "bullets": [
            "64-bit bounds have len <= 20; if all extra states are small/discrete, memoization avoids exponential recomputation.",
            "Many implementations only memoize when tight == 0 so DP tables can be reused across different N queries (when padded/suffix-aligned).",
            "Including tight in the memo key (dp[pos][tight][...]) is safe whenever the digits array (upper bound N) is unchanged across calls—i.e., clear dp for each solve(N) call."
          ]
        },
        {
          "heading": "Example 1 — Count Numbers in [0, N] Without Digit 4",
          "bullets": [
            "Given non-negative integer N (walkthrough uses N = 57 -> digits = [5, 7], pos=0 is '5' tens, pos=1 is '7' ones), count integers 0 <= x <= N lacking digit '4'.",
            "State: dfs(pos, tight, leadingZero); base case pos == len returns 1 (valid number constructed).",
            "Transition skips d == 4 inside 0..limit and sums completions over allowed digits."
          ],
          "diagramNote": "For N = 57: 0..3, skip 4, 5..9; 10..13, skip 14, 15..19; ...; 50..53, skip 54, 55..57."
        }
      ],
      "pitfalls": [
        "Forgetting to reset the memoization table between solve(R) and solve(L - 1) when tight is included in the DP key.",
        "Applying digit constraints (like zero-exclusion, parity, or adjacency) to leading zeros instead of gating them with leadingZero.",
        "Handling range queries [L, R] via F(R) - F(L - 1) without guarding L = 0 (x < 0 -> return 0) or subtracting 0 if only positive integers [1, N] are asked."
      ],
      "complexity": {
        "time": "O(len * S * 10), i.e., O(number_of_states * transitions_per_state); for 64-bit numbers len <= 20 and typical S ~ 720",
        "space": "O(len * S) for the memoization table"
      },
      "code": {
        "lang": "cpp",
        "title": "Generic Recursive Digit DP Template",
        "snippet": "long long dfs(int pos, int tight, int leadingZero /*, other states */) {\n    if (pos == len) {\n        // base case: evaluate if current number (constructed so far) is valid\n        return /* 1 or 0 or sum value etc. */;\n    }\n    if (memoized) return memo;\n\n    long long ans = 0;\n    int maxDigit = tight ? digits[pos] : 9;\n    for (int d = 0; d <= maxDigit; ++d) {\n        int nextTight = tight && (d == maxDigit);\n        int nextLeadingZero = leadingZero && (d == 0);\n        // compute other next states\n        ans += dfs(pos + 1, nextTight, nextLeadingZero /*, next states */);\n    }\n    // store in memo if safe;\n    return ans;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Example 1: Count Integers in [0, N] Without Digit 4",
          "snippet": "vector<int> digits;\nll dp[20][2][2]; // pos, tight, leadingZero\nint len;\n\nll dfs(int pos, int tight, int leadingZero) {\n    if (pos == len) {\n        // reached end => one valid number constructed\n        return 1;\n    }\n\n    ll &res = dp[pos][tight][leadingZero];\n    if (res != -1) return res;\n    res = 0;\n\n    int limit = tight ? digits[pos] : 9;\n    for (int d = 0; d <= limit; ++d) {\n        if (d == 4) continue; // forbid digit 4\n\n        int nextTight = tight && (d == limit);\n        int nextLeadingZero = leadingZero && (d == 0);\n\n        res += dfs(pos + 1, nextTight, nextLeadingZero);\n    }\n\n    return res;\n}"
        }
      ],
      "applications": [
        "Counting integers in [L, R] with forbidden digits, restricted digit counts, or adjacency rules",
        "Aggregating counts and sums (digit sum or numeric value sum) over ranges up to 10^18 or 10^10000",
        "Divisibility, popcount, or bitmask constraints on decimal/binary representations"
      ],
      "cfProblems": [
        {
          "name": "Little Elephant and Interval",
          "code": "204A",
          "note": "Count integers in [l, r] whose first and last digits are equal; warm-up for tight + leadingZero.",
          "url": "https://codeforces.com/problemset/problem/204/A"
        },
        {
          "name": "Magic Numbers",
          "code": "628D",
          "note": "Count d-magic numbers divisible by m in [a, b] with parity-based digit placement.",
          "url": "https://codeforces.com/problemset/problem/628/D"
        },
        {
          "name": "Classy Numbers",
          "code": "1036C",
          "note": "Count integers in [L, R] with at most 3 non-zero digits.",
          "url": "https://codeforces.com/problemset/problem/1036/C"
        }
      ]
    },
    {
      "id": "digit-dp-classy-numbers",
      "folder": "Digit DP",
      "title": "Classy Numbers",
      "sourceFile": "Digit DP/Classy Numbers.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "1036C",
      "rating": 1900,
      "tags": [
        "digit-dp",
        "combinatorics",
        "dp",
        "*1900"
      ],
      "summary": "Answer up to T = 10^4 range queries [L, R] (<= 10^18) counting 'classy' integers that contain at most 3 non-zero decimal digits via solveUpTo(R) - solveUpTo(L - 1).",
      "sections": [
        {
          "heading": "Problem Definition & Prefix Reduction",
          "bullets": [
            "A positive integer is classy if its decimal representation has <= 3 non-zero digits (0, 1, 2, or 3 allowed).",
            "Examples: 4 (1), 200000 (1), 10203 (3) are classy; 4231 (4), 102306 (4), 7277420000 (6) are not.",
            "With T <= 10^4 queries and 1 <= L_i <= R_i <= 10^18, compute ans = solveUpTo(R) - solveUpTo(L - 1)."
          ],
          "table": {
            "headers": [
              "Sample Input",
              "Sample Output",
              "Why"
            ],
            "rows": [
              [
                "1 1000",
                "1000",
                "All numbers in [1, 1000] have <= 3 non-zero digits"
              ],
              [
                "1024 1024",
                "1",
                "1024 has 3 non-zero digits (1, 2, 4)"
              ],
              [
                "65536 65536",
                "0",
                "65536 has 5 non-zero digits"
              ],
              [
                "999999 1000001",
                "2",
                "1000000 and 1000001 are classy; 999999 has 6 non-zero digits"
              ]
            ]
          }
        },
        {
          "heading": "DP State & Transitions",
          "bullets": [
            "State: dfs(pos, nonZeroCount, tight, leadingZero) memoized in dp[20][4][2][2].",
            "Base case: if pos == len, return (nz <= 3) ? 1 : 0.",
            "Transition tries d in 0..limit, updates nextTight = tight && (d == limit), nextLZ = leadingZero && (d == 0), and increments nz only when d != 0.",
            "Prune early: only recurse when nextNZ <= 3."
          ],
          "formula": "nextNZ = nz + ((leadingZero && d == 0) ? 0 : (d != 0))"
        }
      ],
      "pitfalls": [
        "Forgetting to check nextNZ <= 3 before indexing dp[pos + 1][nextNZ][...], which would cause out-of-bounds access on dp[20][4][2][2].",
        "Forgetting that 0 is counted by solveUpTo(x) (0 non-zero digits <= 3), though it cancels in solveUpTo(R) - solveUpTo(L - 1) since L >= 1.",
        "Forgetting if (x < 0) return 0 in solveUpTo(x), or forgetting memset(dp, -1, sizeof(dp)) between R and L - 1 calls."
      ],
      "complexity": {
        "time": "O(T * len * 4 * 2 * 2 * 10) (~320 states per query, easily passes 3s for T <= 10^4)",
        "space": "O(20 * 4 * 2 * 2) = 320 ll entries (~2.5 KB)"
      },
      "code": {
        "lang": "cpp",
        "title": "Classy Numbers (CF 1036C) — Digit DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\n\nvector<int> digits;\nll dp[20][4][2][2]; // pos, nonZeroCount, tight, leadingZero\nint len;\n\nll dfs(int pos, int nz, int tight, int leadingZero) {\n    if (pos == len) {\n        return (nz <= 3) ? 1 : 0;\n    }\n\n    ll &res = dp[pos][nz][tight][leadingZero];\n    if (res != -1) return res;\n\n    res = 0;\n    int limit = tight ? digits[pos] : 9;\n\n    for (int d = 0; d <= limit; d++) {\n        int nextTight = tight && (d == limit);\n        int nextLZ = leadingZero && (d == 0);\n        int nextNZ = nz + ((d == 0 && nextLZ) ? 0 : (d != 0));\n        // simpler: if (leadingZero && d == 0) --> nextNZ = nz\n        if (leadingZero && d == 0) nextNZ = nz;\n\n        if (nextNZ <= 3) {\n            res += dfs(pos + 1, nextNZ, nextTight, nextLZ);\n        }\n    }\n    return res;\n}\n\nll solveUpTo(ll x) {\n    if (x < 0) return 0;\n    digits.clear();\n\n    if (x == 0) digits.push_back(0);\n    while (x > 0) {\n        digits.push_back(x % 10);\n        x /= 10;\n    }\n    reverse(digits.begin(), digits.end());\n    len = digits.size();\n\n    memset(dp, -1, sizeof(dp));\n    return dfs(0, 0, 1, 1);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int T;\n    cin >> T;\n    while (T--) {\n        ll L, R;\n        cin >> L >> R;\n        cout << solveUpTo(R) - solveUpTo(L - 1) << \"\\n\";\n    }\n}"
      },
      "applications": [
        "Counting numbers with bounded count of non-zero digits or bounded Hamming weight",
        "Handling thousands of range queries [L, R] by keeping DP state space tiny (< 500 states)"
      ],
      "cfProblems": [
        {
          "name": "Classy Numbers",
          "code": "1036C",
          "note": "Exact problem from the note: <= 3 non-zero digits across up to 10^4 segments.",
          "url": "https://codeforces.com/problemset/problem/1036/C"
        },
        {
          "name": "Travelling Salesman and Special Numbers",
          "code": "914C",
          "note": "Digit DP over binary digits tracking set-bit count k <= 1000.",
          "url": "https://codeforces.com/problemset/problem/914/C"
        },
        {
          "name": "Segment Sum",
          "code": "1073E",
          "note": "Generalizes digit counting to sum of numbers with <= k distinct digits using a 10-bit mask.",
          "url": "https://codeforces.com/problemset/problem/1073/E"
        }
      ]
    },
    {
      "id": "digit-dp-counting-numbers",
      "folder": "Digit DP",
      "title": "Counting Numbers",
      "sourceFile": "Digit DP/Counting Numbers.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "2220",
      "rating": null,
      "tags": [
        "digit-dp",
        "dp",
        "cses",
        "adjacency-constraint",
        "leading-zeros"
      ],
      "summary": "Count integers in [a, b] (0 <= a <= b <= 10^18) with no two equal adjacent digits, using a sentinel prevDigit = 10 alongside leadingZero so leading zeros do not trigger adjacency conflicts.",
      "sections": [
        {
          "heading": "Problem Breakdown & Examples",
          "bullets": [
            "Count integers in [a, b] where no two adjacent decimal digits are equal (e.g., 123 and 909 are valid; 112 and 100 are invalid).",
            "Sample: a = 123, b = 321 -> 171.",
            "Prefix reduction: answer = countUpTo(b) - countUpTo(a - 1), where countUpTo(-1) = 0 (critical because a can be 0)."
          ]
        },
        {
          "heading": "State Design & Leading-Zero Sentinel Trick",
          "bullets": [
            "State: dfs(pos, prevDigit, tight, leadingZero) memoized in dp[20][11][2][2].",
            "prevDigit takes 0..9 for placed real digits, plus sentinel 10 meaning 'no previous real digit yet'.",
            "Why leadingZero is mandatory: 00023 must NOT reject adjacent 0s in the leading-zero prefix, while 100 has started at '1' so the second '0' equals prevDigit=0 and IS rejected.",
            "Transition: only enforce if (!leadingZero && d == prevDigit) continue; update nextPrev = nextLeadingZero ? 10 : d."
          ],
          "formula": "nextLeadingZero = leadingZero && (d == 0); nextPrev = nextLeadingZero ? 10 : d"
        }
      ],
      "pitfalls": [
        "Checking d == prevDigit while leadingZero == 1, which wrongly rejects all numbers shorter than digits.size() due to 0 == 0 in leading padding.",
        "Forgetting the a == 0 edge case: countUpTo(a - 1) receives -1 and must immediately return 0 (and countUpTo(0) correctly returns 1).",
        "Allocating dp[20][10][2][2] instead of [11] — sentinel 10 requires size 11 on the prevDigit dimension."
      ],
      "complexity": {
        "time": "O(len * 11 * 2 * 2 * 10) (~8800 ops max for 19-digit numbers)",
        "space": "O(20 * 11 * 2 * 2) = 880 ll entries"
      },
      "code": {
        "lang": "cpp",
        "title": "Counting Numbers (CSES 2220) — Digit DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\n\nvector<int> digits;\nll dp[20][11][2][2];\n// pos (0..18), prev(0..9 and 10=special), tight(0/1), leadingZero(0/1)\n\nll dfs(int pos, int prevDigit, int tight, int leadingZero) {\n    if (pos == (int)digits.size()) {\n        return 1; // One valid number built\n    }\n\n    ll &res = dp[pos][prevDigit][tight][leadingZero];\n    if (res != -1) return res;\n    res = 0;\n\n    int limit = tight ? digits[pos] : 9;\n    for (int d = 0; d <= limit; d++) {\n        // If number has started, apply adjacency rule\n        if (!leadingZero) {\n            if (d == prevDigit) continue; // adjacent equal digits not allowed\n        }\n\n        int nextTight = tight && (d == limit);\n        int nextLeadingZero = (leadingZero && d == 0);\n\n        int nextPrev;\n        if (nextLeadingZero)\n            nextPrev = 10; // still no previous digit\n        else\n            nextPrev = d; // real previous digit\n\n        res += dfs(pos + 1, nextPrev, nextTight, nextLeadingZero);\n    }\n    return res;\n}\n\nll countUpTo(long long x) {\n    if (x < 0) return 0;\n\n    digits.clear();\n    if (x == 0) digits.push_back(0);\n\n    while (x > 0) { digits.push_back(x % 10); x /= 10; }\n    reverse(digits.begin(), digits.end());\n\n    memset(dp, -1, sizeof(dp));\n\n    return dfs(0, 10, 1, 1); // start: no prevDigit (10), tight=1, leadingZero=1\n}\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << countUpTo(b) - countUpTo(a - 1) << \"\\n\";\n}"
      },
      "applications": [
        "Digit DP with local adjacent-digit constraints (no equal neighbors, bounded step |d1 - d2|, monotonic digits)",
        "Canonical example of using sentinel state values (prev = 10) paired with leadingZero"
      ],
      "cfProblems": [
        {
          "name": "Magic Numbers",
          "code": "628D",
          "note": "Position-dependent digit restrictions modulo m.",
          "url": "https://codeforces.com/problemset/problem/628/D"
        },
        {
          "name": "Salazar Slytherin's Locket",
          "code": "855E",
          "note": "Base-b Digit DP where leadingZero prevents parity flips in a digit-frequency bitmask.",
          "url": "https://codeforces.com/problemset/problem/855/E"
        },
        {
          "name": "Nearest Beautiful Number (Hard Version)",
          "code": "1560F2",
          "note": "Constructive / digit-prefix problem with distinct-digit constraints.",
          "url": "https://codeforces.com/problemset/problem/1560/F2"
        }
      ]
    },
    {
      "id": "digit-dp-digit-sum",
      "folder": "Digit DP",
      "title": "Digit Sum",
      "sourceFile": "Digit DP/Digit Sum.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_s",
      "rating": null,
      "tags": [
        "digit-dp",
        "dp",
        "modular-arithmetic",
        "big-integer-string",
        "atcoder"
      ],
      "summary": "Count integers in [1, K] (K < 10^10000 as a string) whose decimal digit sum is divisible by D (<= 100) mod 10^9 + 7 using iterative forward DP and subtracting 1 for the all-zero number.",
      "sections": [
        {
          "heading": "Handling 10,000-Digit Upper Bounds",
          "bullets": [
            "K < 10^10000 cannot fit in any integer type, so read K directly as a string of length n <= 10^4.",
            "Sample: K = \"30\", D = 4 -> 6 (valid integers: 4, 8, 13, 17, 22, 26).",
            "No prevDigit and no leadingZero state needed: leading zeros add 0 to digit sum, leaving sumMod unchanged."
          ]
        },
        {
          "heading": "Iterative Forward DP State & Zero Subtraction",
          "bullets": [
            "dp[pos][tight][sumMod]: number of prefixes of length pos with bound flag tight and digit sum mod D equal to sumMod.",
            "Initialize dp[0][1][0] = 1; push val = dp[pos][tight][sumMod] forward to dp[pos + 1][nextTight][(sumMod + d) % D].",
            "Note on slide prose vs code: the conceptual note mentions dp[0][1][0] - 1 (top-down notation), whereas the iterative forward implementation reads the final total at (dp[n][0][0] + dp[n][1][0]) % MOD.",
            "Subtract 1 (with + MOD before % MOD) because x = 0 (all digits 0) has digit sum 0 % D == 0, but valid range is 1 <= x <= K."
          ],
          "formula": "ans = (dp[n][0][0] + dp[n][1][0] - 1 + MOD) % MOD"
        }
      ],
      "pitfalls": [
        "Forgetting to subtract 1 for the number 0 (since 0 % D == 0 is always counted in [0, K], but range starts at 1).",
        "Taking (ans - 1) % MOD without adding MOD first, producing -1 when ans == 0 (e.g., when exact answer is 10^9 + 7).",
        "Trying to parse K into long long or subtract 1 on a 10,000-digit string unnecessarily (here [1, K] needs no L - 1 subtraction!)."
      ],
      "complexity": {
        "time": "O(|K| * 2 * D * 10) (<= 10^4 * 2 * 100 * 10 = 2 * 10^7 ops)",
        "space": "O(|K| * 2 * D) for static dp[10005][2][105] (~16.8 MB; reducible to O(D) with rolling array)"
      },
      "code": {
        "lang": "cpp",
        "title": "Digit Sum (AtCoder dp_s) — Iterative Digit DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    string K;\n    int D;\n    cin >> K >> D;\n\n    int n = K.size();\n\n    // dp[pos][tight][sumMod]\n    static long long dp[10005][2][105];\n    memset(dp, 0, sizeof(dp));\n\n    dp[0][1][0] = 1;\n\n    for (int pos = 0; pos < n; pos++) {\n        int digitLimit = K[pos] - '0';\n        for (int tight = 0; tight <= 1; tight++) {\n            for (int sumMod = 0; sumMod < D; sumMod++) {\n                long long val = dp[pos][tight][sumMod];\n                if (val == 0) continue;\n\n                int limit = (tight ? digitLimit : 9);\n\n                for (int d = 0; d <= limit; d++) {\n                    int nextTight = (tight && (d == limit));\n                    int nextSum = (sumMod + d) % D;\n\n                    dp[pos + 1][nextTight][nextSum] =\n                        (dp[pos + 1][nextTight][nextSum] + val) % MOD;\n                }\n            }\n        }\n    }\n\n    long long ans = (dp[n][0][0] + dp[n][1][0]) % MOD;\n\n    // subtract the zero number (0..0 all digits)\n    ans = (ans - 1 + MOD) % MOD;\n\n    cout << ans << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "String-based Digit DP when upper bound K exceeds 64-bit integers (up to 10^10000+)",
        "Iterative bottom-up Digit DP avoiding recursion overhead on deep digit lengths"
      ],
      "cfProblems": [
        {
          "name": "Magic Numbers",
          "code": "628D",
          "note": "String-based Digit DP with large bounds (up to 2000 digits) and modular remainder state.",
          "url": "https://codeforces.com/problemset/problem/628/D"
        },
        {
          "name": "Beautiful numbers",
          "code": "55D",
          "note": "Tracks divisibility modulo LCM(1..9) = 2520 alongside used-digits mask.",
          "url": "https://codeforces.com/problemset/problem/55/D"
        },
        {
          "name": "New Year and Original Order",
          "code": "908G",
          "note": "Digit DP over a large string (up to 700 digits) with modular arithmetic.",
          "url": "https://codeforces.com/problemset/problem/908/G"
        }
      ]
    },
    {
      "id": "digit-dp-segment-sum",
      "folder": "Digit DP",
      "title": "Segment Sum",
      "sourceFile": "Digit DP/Segment Sum.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "1073E",
      "rating": 2300,
      "tags": [
        "digit-dp",
        "bitmasks",
        "combinatorics",
        "dp",
        "math",
        "*2300"
      ],
      "summary": "Compute the sum (mod 998244353) of all integers in [l, r] (< 10^18) using at most k distinct digits by pairing (count, sum) in a bitmask Digit DP and gating bit 0 on leadingZero.",
      "sections": [
        {
          "heading": "Problem & Pair-Returning DP State",
          "bullets": [
            "Compute sum of all x in [l, r] (1 <= l <= r < 10^18) with <= k (1 <= k <= 10) distinct decimal digits, mod 998244353.",
            "Examples: (10, 50, 1) -> 11+22+33+44 = 110; (10, 50, 2) -> 1230; (1, 2345, 10) -> 2750685; (101, 154, 2) -> 2189.",
            "State: dp[pos][mask][tight][lz] returns pair(count, sum) for suffixes pos..N-1.",
            "mask uses 10 bits (1 << 10 = 1024) tracking which digits 0..9 have appeared; ~19 * 1024 * 2 * 2 ~= 80k states."
          ]
        },
        {
          "heading": "Leading-Zero Bitmask Logic & Positional Value Contribution",
          "bullets": [
            "If lz == 1 and d == 0: stay nlz = 1 and keep nextMask = mask (do NOT set bit 0, so leading zeros do not count as a distinct digit).",
            "Otherwise: nlz = 0 and nextMask = mask | (1 << d); skip transition if __builtin_popcount(nextMask) > K.",
            "Placing d at pos (with remaining = N - pos - 1 digits to the right) contributes d * 10^remaining to each of child.count valid completions.",
            "Base case pos == N returns {1, 0}; note the all-zero number contributes 0 to sum, so F(r) - F(l - 1) works cleanly even when l = 1."
          ],
          "formula": "res.first += cnt; res.second += child.second + (d * pow10[N - pos - 1] % MOD) * cnt (all mod 998244353)"
        }
      ],
      "pitfalls": [
        "Setting bit (1 << 0) in mask while still in leading zeros (lz == 1 && d == 0), which falsely consumes 1 distinct-digit slot for short numbers.",
        "Adding d * cnt instead of d * pow10[N - pos - 1] * cnt (confusing numeric value sum with digit sum).",
        "Forgetting intermediate % MOD when multiplying d * pow10[remaining] * cnt (pow10[remaining] * cnt can overflow 64-bit if not reduced mod 998244353 first).",
        "Subtracting solveUpTo(l - 1) from solveUpTo(r) without normalizing negative modulo via if (ans < 0) ans += MOD."
      ],
      "complexity": {
        "time": "O(N * 2^10 * 2 * 2 * 10) (~8 * 10^5 transitions per solveUpTo call; well within 1s)",
        "space": "O(20 * 1024 * 2 * 2) pairs + vis array (~1.3 MB)"
      },
      "code": {
        "lang": "cpp",
        "title": "Segment Sum (CF 1073E) — Bitmask + Value-Sum Digit DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 998244353;\n\nvector<int> digits;\nlong long pow10[20];\n\npair<long long, long long> dp[20][1<<10][2][2];\nbool vis[20][1<<10][2][2];\nint K, N;\n\npair<long long, long long> dfs(int pos, int mask, int tight, int lz) {\n    if (pos == N) {\n        return {1, 0};\n    }\n\n    auto &res = dp[pos][mask][tight][lz];\n    if (vis[pos][mask][tight][lz]) return res;\n    vis[pos][mask][tight][lz] = true;\n\n    res = {0, 0};\n\n    int limit = tight ? digits[pos] : 9;\n    int remaining = N - pos - 1;\n\n    for (int d = 0; d <= limit; d++) {\n        int nt = tight && (d == limit);\n\n        int nextMask = mask;\n        int nlz = lz;\n\n        if (lz && d == 0) {\n            // still leading zeros\n            nlz = 1;\n        } else {\n            nlz = 0;\n            nextMask = mask | (1 << d);\n        }\n\n        if (__builtin_popcount(nextMask) > K) continue;\n\n        auto child = dfs(pos + 1, nextMask, nt, nlz);\n\n        long long cnt = child.first;\n        long long sm = child.second;\n\n        long long add = (d * pow10[remaining]) % MOD;\n        add = (add * cnt) % MOD;\n\n        res.first = (res.first + cnt) % MOD;\n        res.second = (res.second + sm + add) % MOD;\n    }\n\n    return res;\n}\n\nlong long solveUpTo(long long x) {\n    if (x < 0) return 0;\n\n    digits.clear();\n    if (x == 0) digits.push_back(0);\n    while (x > 0) {\n        digits.push_back(x % 10);\n        x /= 10;\n    }\n    reverse(digits.begin(), digits.end());\n    N = digits.size();\n\n    memset(vis, 0, sizeof(vis));\n\n    auto ans = dfs(0, 0, 1, 1);\n    return ans.second % MOD;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long l, r;\n    cin >> l >> r >> K;\n\n    pow10[0] = 1;\n    for (int i = 1; i < 20; i++) {\n        pow10[i] = (pow10[i-1] * 10) % MOD;\n    }\n\n    long long ans = (solveUpTo(r) - solveUpTo(l - 1)) % MOD;\n    if (ans < 0) ans += MOD;\n\n    cout << ans << \"\\n\";\n}"
      },
      "applications": [
        "Computing the sum of all valid numbers (not just their count) in Digit DP via (count, sum) pairs",
        "Tracking subsets of used digits via 10-bit bitmasks while excluding leading zeros"
      ],
      "cfProblems": [
        {
          "name": "Segment Sum",
          "code": "1073E",
          "note": "Exact problem from the note: sum of integers with <= k distinct digits.",
          "url": "https://codeforces.com/problemset/problem/1073/E"
        },
        {
          "name": "Salazar Slytherin's Locket",
          "code": "855E",
          "note": "10-bit parity mask Digit DP with leadingZero guarding digit-0 parity.",
          "url": "https://codeforces.com/problemset/problem/855/E"
        },
        {
          "name": "Nearest Beautiful Number (Hard Version)",
          "code": "1560F2",
          "note": "Find smallest integer >= n using at most k distinct digits.",
          "url": "https://codeforces.com/problemset/problem/1560/F2"
        }
      ]
    },
    {
      "id": "digit-dp-sum-of-digits",
      "folder": "Digit DP",
      "title": "Sum of Digits",
      "sourceFile": "Digit DP/Sum of Digits.pdf",
      "kind": "problem",
      "platform": "SPOJ",
      "problemCode": "CPCRC1C",
      "rating": null,
      "tags": [
        "digit-dp",
        "dp",
        "spoj",
        "contribution-technique"
      ],
      "summary": "Compute the total sum of digits of all integers in [a, b] (0 <= a <= b <= 10^9) using a (count, digitSum) pair DP where each placed digit d contributes d * child.count.",
      "sections": [
        {
          "heading": "Problem & Prefix Reduction",
          "bullets": [
            "Input gives pairs a, b (0 <= a <= b <= 10^9) until -1 -1 terminates the stream.",
            "Samples: (1, 10) -> 46; (100, 777) -> 8655.",
            "Compute solve(b) - solve(a - 1), where solve(n) returns the sum of digits of all integers in [0, n] (and solve(-1) = 0)."
          ]
        },
        {
          "heading": "Pair-Returning DP & Contribution Trick",
          "bullets": [
            "State: pair<ll, ll> dfs(pos, tight) memoized in dp[20][2] + vis[20][2]; no leadingZero state needed since leading zeros add 0 to digit sum.",
            "Base case pos == digits.size() returns {1, 0} (1 empty suffix with digit sum 0).",
            "At pos, every number formed by child = dfs(pos + 1, nt) gets digit d prepended, so d contributes d * child.first to the total digit sum.",
            "Accumulate cnt += child.first and sum += child.second + d * child.first."
          ],
          "formula": "cnt += child.count; sum += child.sum + d * child.count"
        }
      ],
      "pitfalls": [
        "Using 32-bit int instead of long long: total digit sum up to 10^9 reaches ~4.5 * 10^10, overflowing int.",
        "Forgetting if (n < 0) return 0 in solve(n) when a == 0 (calling solve(-1)), or forgetting digits.push_back(0) when n == 0.",
        "Using -1 sentinel on a pair<ll, ll> array instead of a separate vis[20][2] boolean array."
      ],
      "complexity": {
        "time": "O(len * 2 * 10) per solve(n) (~200 ops per test case for n <= 10^9)",
        "space": "O(20 * 2) pairs + vis booleans"
      },
      "code": {
        "lang": "cpp",
        "title": "Sum of Digits (SPOJ CPCRC1C) — Pair (count, sum) Digit DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\ntypedef long long ll;\n\nvector<int> digits;\n\n// dp[pos][tight] -> pair(count_of_numbers, sum_of_digits_of_those_numbers)\npair<ll,ll> dp[20][2];\nbool vis[20][2];\n\npair<ll,ll> dfs(int pos, int tight) {\n    if (pos == (int)digits.size()) {\n        return {1, 0}; // 1 number: the empty suffix; sum=0\n    }\n    if (vis[pos][tight]) return dp[pos][tight];\n\n    ll cnt = 0, sum = 0;\n    int limit = tight ? digits[pos] : 9;\n\n    for (int d = 0; d <= limit; d++) {\n        int nt = (tight && d == limit);\n        auto child = dfs(pos + 1, nt);\n\n        cnt += child.first;\n        sum += child.second + d * child.first;\n    }\n\n    vis[pos][tight] = true;\n    return dp[pos][tight] = {cnt, sum};\n}\n\nll solve(ll n) {\n    if (n < 0) return 0;\n\n    digits.clear();\n    if (n == 0) digits.push_back(0);\n    while (n > 0) {\n        digits.push_back(n % 10);\n        n /= 10;\n    }\n    reverse(digits.begin(), digits.end());\n\n    memset(vis, 0, sizeof(vis));\n    return dfs(0, 1).second; // we want the sum part\n}\n\nint main() {\n    while (true) {\n        ll a, b;\n        cin >> a >> b;\n        if (a == -1 && b == -1) return 0;\n\n        cout << solve(b) - solve(a - 1) << \"\\n\";\n    }\n    return 0;\n}"
      },
      "applications": [
        "Foundation for all value/digit-sum aggregation Digit DPs (e.g., Segment Sum, weighted digit sums)",
        "Fast O(log10 n) replacement for looping or inclusion-exclusion digit-by-digit math"
      ],
      "cfProblems": [
        {
          "name": "Segment Sum",
          "code": "1073E",
          "note": "Extends the (count, sum) pair trick from digit sums to numeric values using 10^remaining.",
          "url": "https://codeforces.com/problemset/problem/1073/E"
        },
        {
          "name": "New Year and Original Order",
          "code": "908G",
          "note": "Contribution-per-digit technique inside Digit DP.",
          "url": "https://codeforces.com/problemset/problem/908/G"
        },
        {
          "name": "Little Elephant and Interval",
          "code": "204A",
          "note": "Entry-level Digit DP range query [l, r] via f(r) - f(l - 1).",
          "url": "https://codeforces.com/problemset/problem/204/A"
        }
      ]
    },
    {
      "id": "dp-on-trees-and-dags-introduction",
      "folder": "DP on Trees and DAGs",
      "title": "DP on Trees and DAGs Introduction",
      "sourceFile": "DP on Trees and DAGs/DP on Trees and DAGs Introduction.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "tree-dp",
        "dag-dp",
        "dfs",
        "topological-sort",
        "independent-set",
        "longest-path"
      ],
      "summary": "Core paradigm for Dynamic Programming on Trees (rooting + bottom-up DFS over children) and DAGs (topological ordering over predecessors/edges), illustrated with Maximum Weight Independent Set on a tree and Maximum Value Path on a DAG.",
      "sections": [
        {
          "heading": "Why Trees & DAGs Work for DP",
          "bullets": [
            "Tree: connected acyclic undirected graph; rooting at an arbitrary node (e.g., 1) induces a parent/children hierarchy where each node's result depends strictly on its children's subtrees.",
            "DAG: directed acyclic graph; directed edges contain no cycles, permitting a topological ordering where every edge u -> v places u before v.",
            "Both structures guarantee acyclicity (no cyclic dependencies) and well-defined subproblems: Tree DP waits for children (DFS post-order), while DAG DP waits for predecessors (topological order)."
          ],
          "table": {
            "headers": [
              "Structure",
              "Dependency Flow",
              "Evaluation Order",
              "Branching"
            ],
            "rows": [
              [
                "Rooted Tree",
                "Children -> Parent (subtrees)",
                "Bottom-up DFS post-order",
                "One parent, multiple children"
              ],
              [
                "DAG",
                "Predecessors -> Node along directed edges",
                "Topological order (or memoized DFS)",
                "Multiple parents and multiple children"
              ]
            ]
          }
        },
        {
          "heading": "Tree DP Example: Maximum Weight Independent Set",
          "bullets": [
            "Given an N-node tree where node i has C[i] (weight[v]) coins, select a subset of nodes with no two adjacent nodes chosen to maximize total coins.",
            "Array analogy: extends dp[i] = max(dp[i - 1], dp[i - 2] + A[i]) from linear neighbors to arbitrary child sets per vertex.",
            "States after rooting at node 1: dp_take[v] = max sum in v's subtree taking v; dp_not_take[v] = max sum in v's subtree skipping v.",
            "Taking v forces all children u to use dp_not_take[u]; skipping v lets each child pick max(dp_take[u], dp_not_take[u])."
          ],
          "formula": "dp_take[v] = weight[v] + sum_{u in children(v)} dp_not_take[u]; dp_not_take[v] = sum_{u in children(v)} max(dp_take[u], dp_not_take[u]); ans = max(dp_take[root], dp_not_take[root])",
          "diagramNote": "Shows an 8-node tree rooted at 1 (1->{2,3}, 2->{4}, 3->{5,6,7}, 6->{8}) alongside an array diagram illustrating i depending on i-1 and i-2."
        },
        {
          "heading": "DAG DP Example: Maximum Value Path",
          "bullets": [
            "Given a DAG of N nodes with node values C[i], find the maximum sum of values along any directed path.",
            "State: dp[v] = maximum sum of node values along any directed path ending at node v.",
            "If v has no incoming edges (indegree 0), dp[v] = C[v]; otherwise extend the best predecessor path entering v.",
            "Processing nodes in topological order guarantees all predecessors u of edge u -> v already have finalized dp[u] values."
          ],
          "formula": "dp[v] = C[v] + max_{(u -> v)} dp[u]  (or dp[v] = C[v] if no incoming edges)",
          "diagramNote": "Shows a 5-node DAG with directed edges 1->2, 1->3, 1->4, 2->4, 2->5, 3->4, 3->5, 5->4."
        }
      ],
      "pitfalls": [
        "Forgetting the `if (u == parent) continue;` check in undirected tree adjacency lists causes infinite recursion.",
        "In DAG DP with negative node weights C[i], `dp[v] = C[v] + max(0, max_{(u->v)} dp[u])` is needed if starting a fresh path at v is allowed.",
        "Processing DAG nodes in vertex-ID order instead of topological order reads uncomputed dp[u] values whenever edges go from higher to lower IDs."
      ],
      "complexity": {
        "time": "O(N) for Tree DP; O(N + M) for DAG DP",
        "space": "O(N) for Tree DP; O(N + M) for DAG DP"
      },
      "code": {
        "lang": "cpp",
        "title": "Tree DP DFS (Maximum Weight Independent Set)",
        "snippet": "void dfs(int v, int parent) {\n    dp_take[v] = weight[v];\n    dp_not_take[v] = 0;\n\n    for (int u : adj[v]) { // children of v\n        if (u == parent) continue;\n\n        dfs(u, v);\n\n        dp_take[v] += dp_not_take[u];\n        dp_not_take[v] += max(dp_take[u], dp_not_take[u]);\n    }\n}"
      },
      "applications": [
        "House Robber on Trees / Maximum Weight Independent Set",
        "Longest or maximum-weight path on any DAG",
        "Subtree aggregation and dependency-ordered DAG scheduling"
      ],
      "cfProblems": [
        {
          "name": "Parsa's Humongous Tree",
          "code": "1528A",
          "note": "Two-state Tree DP choosing between interval endpoints l_v and r_v per node.",
          "url": "https://codeforces.com/problemset/problem/1528/A"
        },
        {
          "name": "Appleman and Tree",
          "code": "461B",
          "note": "Two-state Tree DP tracking 0 or 1 black vertex in the residual component.",
          "url": "https://codeforces.com/problemset/problem/461/B"
        },
        {
          "name": "Ralph and Mushrooms",
          "code": "894E",
          "note": "Collapses directed graph into SCCs, then runs maximum-weight path DP on the condensed DAG.",
          "url": "https://codeforces.com/problemset/problem/894/E"
        }
      ]
    },
    {
      "id": "anton-and-tree",
      "folder": "DP on Trees and DAGs",
      "title": "Anton and Tree",
      "sourceFile": "DP on Trees and DAGs/Anton and Tree.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "734E",
      "rating": 2100,
      "tags": [
        "dfs-and-similar",
        "dp",
        "trees",
        "component-compression",
        "tree-diameter"
      ],
      "summary": "Minimize monochromatic component color-flip operations (`paint(v)`) to make an entire black/white tree one color by contracting same-color connected components into a bipartite tree and taking ceil(diameter / 2).",
      "sections": [
        {
          "heading": "Problem & Operation Semantics",
          "bullets": [
            "Given a tree with n <= 200,000 vertices colored white (0) or black (1), `paint(v)` flips all vertices u reachable from v via vertices of the same color.",
            "Equivalently, `paint(v)` flips the entire monochromatic connected component containing v.",
            "Every edge connecting differently colored vertices acts as a color boundary wall that `paint(v)` cannot cross."
          ],
          "diagramNote": "11-node tree illustrating paint(3): flips the white component {1, 2, 3, 8, 9} to black while leaving adjacent black components unchanged and white vertex 6 isolated."
        },
        {
          "heading": "Component-Tree Reduction & Diameter Formula",
          "bullets": [
            "Step 1 (DFS #1): Run `dfsColor` to label every monochromatic connected component (`comp[v]`).",
            "Step 2: Build `compGraph` with nodes = monochromatic components and edges across original color-boundary edges (`comp[v] != comp[u]`).",
            "Because merging connected subtrees of a tree introduces no cycles, `compGraph` is a tree; because edges only join 0-components to 1-components, it is bipartite (colors alternate along every path).",
            "Step 3 (DFS #2): Compute the diameter `answer` (in edges) of `compGraph` via Tree DP (`best1 + best2`); each `paint()` at the center eliminates one layer of alternation from both ends of the longest path."
          ],
          "formula": "min_operations = ceil(diameter / 2) = (answer + 1) / 2"
        }
      ],
      "pitfalls": [
        "Using integer division `answer / 2` instead of `(answer + 1) / 2` undercounts odd diameters (e.g., diameter 3 requires 2 operations, not 1).",
        "Forgetting 0-indexing `--a; --b;` when `compGraph` and `color` are 0-indexed.",
        "Note why `compGraph` needs no deduplication: in an acyclic tree, two distinct connected subtrees can touch across at most one edge."
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Monochromatic Component Compression + Tree Diameter DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint n;\nvector<int> color;\nvector<vector<int>> adj;\nvector<bool> used;\nvector<int> comp;\nvector<vector<int>> compGraph;\nvector<int> dp;\nint compCount = 0;\nint answer = 0;\n\n// DFS #1 - find connected components of same color\nvoid dfsColor(int v, int col, int cmp) {\n    if (used[v] || color[v] != col) return;\n    used[v] = true;\n    comp[v] = cmp;\n\n    for (int u : adj[v]) {\n        dfsColor(u, col, cmp);\n    }\n}\n\n// DFS #2 - compute diameter in component graph\nvoid dfsDiameter(int v, int parent = -1) {\n    int best1 = 0, best2 = 0; // two largest depths among children\n\n    for (int u : compGraph[v]) {\n        if (u == parent) continue;\n        dfsDiameter(u, v);\n        int depth = dp[u] + 1;\n        if (depth > best1) {\n            best2 = best1;\n            best1 = depth;\n        } else if (depth > best2) {\n            best2 = depth;\n        }\n    }\n\n    dp[v] = best1;\n    answer = max(answer, best1 + best2);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n;\n    color.resize(n);\n    adj.assign(n, {});\n    used.assign(n, false);\n    comp.resize(n);\n\n    for (int i = 0; i < n; ++i)\n        cin >> color[i];\n\n    for (int i = 0; i < n - 1; ++i) {\n        int a, b;\n        cin >> a >> b;\n        --a; --b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    // Step 1: group nodes of the same color into components\n    for (int i = 0; i < n; ++i) {\n        if (!used[i]) {\n            dfsColor(i, color[i], compCount++);\n        }\n    }\n\n    // Step 2: build component graph (edges between different colors)\n    compGraph.assign(compCount, {});\n    for (int v = 0; v < n; ++v) {\n        for (int u : adj[v]) {\n            if (comp[v] != comp[u]) {\n                compGraph[comp[v]].push_back(comp[u]);\n            }\n        }\n    }\n\n    // Step 3: find diameter of component graph\n    dp.assign(compCount, 0);\n    dfsDiameter(0);\n\n    cout << (answer + 1) / 2 << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Flood-fill / component contraction on colored trees",
        "Reducing minimum-step tree unification to graph diameter"
      ],
      "cfProblems": [
        {
          "name": "Anton and Tree",
          "code": "734E",
          "note": "Source problem (*2100): contract same-color components and output ceil(diameter / 2).",
          "url": "https://codeforces.com/problemset/problem/734/E"
        }
      ]
    },
    {
      "id": "appleman-and-tree",
      "folder": "DP on Trees and DAGs",
      "title": "Appleman and Tree",
      "sourceFile": "DP on Trees and DAGs/Appleman and Tree.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "461B",
      "rating": 2000,
      "tags": [
        "dfs-and-similar",
        "dp",
        "trees",
        "combinatorics",
        "modulo-arithmetic"
      ],
      "summary": "Count the number of edge-cut subsets splitting a black/white tree (2 <= n <= 10^5) into connected components each containing exactly one black vertex, modulo 10^9 + 7, using a 2-state bottom-up Tree DP.",
      "sections": [
        {
          "heading": "DP State Definition",
          "bullets": [
            "Root the tree at vertex 0. Every detached component strictly inside a subtree must already have exactly 1 black vertex.",
            "dp0[v]: ways to partition subtree v such that the residual component containing v has 0 black vertices.",
            "dp1[v]: ways to partition subtree v such that the residual component containing v has 1 black vertex.",
            "Final answer is dp1[0] % (10^9 + 7), since the entire tree must end with 1 black vertex in the root's component."
          ],
          "formula": "answer = dp1[0] mod (10^9 + 7)"
        },
        {
          "heading": "Incremental Child Merging",
          "bullets": [
            "Maintain running counts cur0 = 1, cur1 = 0 for the number of attached blacks merged into v from processed children so far (before adding v's own color).",
            "For child u, cutting edge (v, u) is ONLY valid when u's residual has 1 black (dp1[u] ways); cutting a 0-black child is forbidden because it creates an all-white component.",
            "Keep u attached with 0 blacks: cur0 * dp0[u] -> new_cur0, and cur1 * dp0[u] -> new_cur1.",
            "Keep u attached with 1 black: cur0 * dp1[u] -> new_cur1 (cur1 * dp1[u] un-cut is forbidden since it creates 2 blacks).",
            "Cut edge (v, u) with u having 1 black: cur0 * dp1[u] -> new_cur0, and cur1 * dp1[u] -> new_cur1."
          ],
          "formula": "new_cur0 = cur0 * (dp0[u] + dp1[u]) mod MOD; new_cur1 = (cur0 * dp1[u] + cur1 * (dp0[u] + dp1[u])) mod MOD"
        },
        {
          "heading": "Applying Node v's Own Color",
          "bullets": [
            "If v is black (color[v] == 1): v already supplies the 1 allowed black vertex, so attached children must contribute 0 blacks -> dp0[v] = 0, dp1[v] = cur0.",
            "If v is white (color[v] == 0): residual black count equals attached black count -> dp0[v] = cur0, dp1[v] = cur1."
          ],
          "formula": "color[v] == 1 => dp0[v] = 0, dp1[v] = cur0; color[v] == 0 => dp0[v] = cur0, dp1[v] = cur1"
        }
      ],
      "pitfalls": [
        "Updating cur0 in-place before computing new_cur1 corrupts the `cur0 * b` term; always compute into temporaries `new_cur0`, `new_cur1` first.",
        "Allowing a cut on `(v, u)` when u's residual has 0 blacks produces an invalid all-white component.",
        "Multiplying 32-bit ints before taking `% MOD` overflows; cast or store `cur0`, `cur1`, `a`, `b`, `sum` as `long long`.",
        "Input provides n - 1 parents p_0..p_{n-2} connecting (i + 1) with p_i (0-indexed); ensure bidirectional edges or proper directed traversal."
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Two-State Tree Partition DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\nconst ll MOD = 1e9 + 7;\n\nint n;\nvector<vector<int>> adj;\nvector<int> color;\nvector<int> dp0, dp1;\n\nvoid dfs(int v, int parent) {\n    ll cur0 = 1, cur1 = 0;\n\n    for (int u : adj[v]) {\n        if (u == parent) continue;\n\n        dfs(u, v);\n\n        ll a = dp0[u];\n        ll b = dp1[u];\n        ll sum = (a + b) % MOD;\n\n        ll new_cur0 = (cur0 * sum) % MOD;\n        ll new_cur1 = ((cur0 * b) % MOD + (cur1 * sum) % MOD) % MOD;\n\n        cur0 = new_cur0;\n        cur1 = new_cur1;\n    }\n\n    if (color[v] == 1) {        // black node\n        dp0[v] = 0;\n        dp1[v] = (int)(cur0 % MOD);\n    } else {                    // white node\n        dp0[v] = (int)(cur0 % MOD);\n        dp1[v] = (int)(cur1 % MOD);\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n;\n    adj.assign(n, {});\n    color.resize(n);\n    dp0.assign(n, 0);\n    dp1.assign(n, 0);\n\n    // Read n-1 edges (parent list)\n    for (int i = 1; i < n; ++i) {\n        int p;\n        cin >> p;\n        adj[p].push_back(i);\n        adj[i].push_back(p); // important!\n    }\n\n    for (int i = 0; i < n; ++i)\n        cin >> color[i];\n\n    dfs(0, -1);\n\n    cout << dp1[0] % MOD << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Counting valid edge-cut tree partitions with component constraints",
        "Knapsack-like 0/1 state convolution on trees"
      ],
      "cfProblems": [
        {
          "name": "Appleman and Tree",
          "code": "461B",
          "note": "Source problem (*2000): count partitions where every resulting component has exactly one black node.",
          "url": "https://codeforces.com/problemset/problem/461/B"
        }
      ]
    },
    {
      "id": "distance-in-tree",
      "folder": "DP on Trees and DAGs",
      "title": "Distance in Tree",
      "sourceFile": "DP on Trees and DAGs/Distance in Tree.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "161D",
      "rating": 1800,
      "tags": [
        "dfs-and-similar",
        "dp",
        "trees",
        "subtree-depth"
      ],
      "summary": "Count distinct unordered pairs of vertices at distance exactly k edges (n <= 50,000, k <= 500) in O(n * k) using a depth-indexed Tree DP merged child by child.",
      "sections": [
        {
          "heading": "DP State & Intuition",
          "bullets": [
            "Root the tree at vertex 1; because paths in a tree are unique, every pair (a, b) has a unique Lowest Common Ancestor v.",
            "dp[v][d] = number of nodes in the subtree of v at distance exactly d edges below v.",
            "Base case: dp[v][0] = 1 (node v itself); dp[v][1] = number of children of v, etc."
          ],
          "formula": "dp[v][0] = 1; dp[v][d] = count of nodes u in subtree(v) with dist(v, u) = d",
          "diagramNote": "Sample 1 tree (1-2, 2-3, 3-4, 2-5) showing the 4 pairs at distance 2: (1,3), (1,5), (3,5), and (2,4)."
        },
        {
          "heading": "Sequential Child Merging (Zero Double-Counting)",
          "bullets": [
            "For each child `to` of v, first recurse `dfs(to, v)`.",
            "Before updating `dp[v]`, count pairs with one node in previously processed subtrees (including v itself at depth 0) and the other node in `to`'s subtree: a node at depth d from `to` is at depth d + 1 from v, so pair it with depth k - d - 1 already in `dp[v]`.",
            "After counting, merge child depths into parent: `dp[v][d + 1] += dp[to][d]` for d in [0, k - 1]."
          ],
          "formula": "ans += sum_{d=0}^{k-1} dp[v][k - d - 1] * dp[to][d];  dp[v][d + 1] += dp[to][d] (0 <= d < k)"
        }
      ],
      "pitfalls": [
        "Using 32-bit `int` for `ans` or for the product `dp[v][k - d - 1] * dp[to][d]` can overflow (max pairs ~ n*(n-1)/2 ~ 1.25e9; intermediate sum products need `long long`).",
        "Merging `dp[to]` into `dp[v]` BEFORE counting pairs double-counts intra-subtree pairs and creates invalid self-pairs.",
        "Looping `d <= k` instead of `d < k` causes out-of-bounds access on `dp[v][k - d - 1]` (index -1) and writes past `dp[v][k]`."
      ],
      "complexity": {
        "time": "O(N * K)",
        "space": "O(N * K)"
      },
      "code": {
        "lang": "cpp",
        "title": "Depth-Indexed Tree DP for Exact Distance-K Pairs",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 50005;\nconst int MAXK = 505;\n\nvector<int> adj[MAXN];\nint n, k;\nlong long ans = 0;\nint dp[MAXN][MAXK];\n\nvoid dfs(int v, int p) {\n    dp[v][0] = 1; // itself\n\n    for (int to : adj[v]) {\n        if (to == p) continue;\n\n        dfs(to, v);\n\n        // count pairs going through v\n        for (int d = 0; d < k; d++) {\n            ans += (long long)dp[v][k - d - 1] * dp[to][d];\n        }\n\n        // merge child's dp into parent dp\n        for (int d = 0; d < k; d++) {\n            dp[v][d + 1] += dp[to][d];\n        }\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> k;\n    for (int i = 0; i < n - 1; i++) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    dfs(1, 0);\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Counting fixed-length paths in trees when K is small (K <= 500); for large K, switch to Centroid Decomposition in O(N log N)"
      ],
      "cfProblems": [
        {
          "name": "Distance in Tree",
          "code": "161D",
          "note": "Source problem (*1800): count pairs of vertices at exact edge distance k.",
          "url": "https://codeforces.com/problemset/problem/161/D"
        }
      ]
    },
    {
      "id": "independent-set",
      "folder": "DP on Trees and DAGs",
      "title": "Independent Set",
      "sourceFile": "DP on Trees and DAGs/Independent Set.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_p",
      "rating": null,
      "tags": [
        "dp",
        "trees",
        "independent-set",
        "modulo-arithmetic"
      ],
      "summary": "Count the number of ways to color an N-node tree white or black so no two adjacent vertices are both black, modulo 10^9 + 7, using a classic 2-state bottom-up Tree DP.",
      "sections": [
        {
          "heading": "Problem Mapping & DP States",
          "bullets": [
            "Black vertices in a valid coloring form an independent set (no two connected by an edge).",
            "Root the tree at vertex 1 and define two states per vertex v:",
            "dp[v][0] = number of valid colorings of subtree rooted at v when v is painted white.",
            "dp[v][1] = number of valid colorings of subtree rooted at v when v is painted black."
          ],
          "diagramNote": "Shows the 5 valid colorings of the 3-node tree (2 rooted with children 3 and 1) for sample N = 3."
        },
        {
          "heading": "Transitions & Base Case",
          "bullets": [
            "Base case (leaf or initial value before child loop): dp[v][0] = dp[v][1] = 1 (a single node can be white or black).",
            "Case 1 (v is white): each child u is unrestricted and can independently be white or black -> multiply (dp[u][0] + dp[u][1]).",
            "Case 2 (v is black): no child u can be black -> multiply dp[u][0].",
            "Final answer: (dp[1][0] + dp[1][1]) % MOD."
          ],
          "formula": "dp[v][0] = prod_{u in children(v)} (dp[u][0] + dp[u][1]) mod (10^9 + 7); dp[v][1] = prod_{u in children(v)} dp[u][0] mod (10^9 + 7)"
        }
      ],
      "pitfalls": [
        "Forgetting `long long` for dp[MAXN][2] overflows 32-bit int during `(dp[v][0] * (dp[u][0] + dp[u][1]))` before `% MOD`.",
        "Using addition instead of multiplication when combining independent child subtrees.",
        "Note: the source PDF's Output line contains a copy-paste typo from Longest Path ('Print the length of the longest directed path in G'), whereas the problem and solution output the coloring count mod 10^9 + 7."
      ],
      "complexity": {
        "time": "O(N)",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Two-State Tree Independent Set Counting DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MOD = 1e9 + 7;\nconst int MAXN = 100005;\n\nvector<int> adj[MAXN];\nlong long dp[MAXN][2]; // dp[v][0] = white, dp[v][1] = black\n\nvoid dfs(int v, int parent) {\n    dp[v][0] = dp[v][1] = 1; // base case\n\n    for(int u : adj[v]) {\n        if(u == parent) continue;\n\n        dfs(u, v);\n\n        // If v is white -> children can be white or black\n        dp[v][0] = (dp[v][0] * (dp[u][0] + dp[u][1]) % MOD) % MOD;\n\n        // If v is black -> children must be white\n        dp[v][1] = (dp[v][1] * dp[u][0]) % MOD;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for(int i = 0; i < n - 1; ++i) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    dfs(1, 0);\n\n    long long ans = (dp[1][0] + dp[1][1]) % MOD;\n\n    cout << ans << \"\\n\";\n}"
      },
      "applications": [
        "Counting valid vertex colorings / independent sets on trees",
        "Template for parent-child compatibility constraints on rooted trees"
      ],
      "cfProblems": []
    },
    {
      "id": "longest-path",
      "folder": "DP on Trees and DAGs",
      "title": "Longest Path",
      "sourceFile": "DP on Trees and DAGs/Longest Path.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_g",
      "rating": null,
      "tags": [
        "dag",
        "dp",
        "topological-sort",
        "kahns-algorithm"
      ],
      "summary": "Find the maximum edge length of a directed path in a DAG with N vertices and M edges in O(N + M) via Kahn's topological sort followed by forward edge relaxation.",
      "sections": [
        {
          "heading": "DP State & Topological Order",
          "bullets": [
            "Since G has no directed cycles, a topological ordering exists where every directed edge u -> v satisfies u appearing before v.",
            "Define dp[v] = length (in edges) of the longest directed path ending at vertex v.",
            "Initialize dp[v] = 0 for all v (every node is a valid length-0 path; indegree-0 nodes have no predecessors).",
            "Relax every edge u -> v while iterating u in topological order; final answer is max(dp[i]) across all nodes."
          ],
          "formula": "dp[v] = max(dp[v], dp[u] + 1) for every edge u -> v; ans = max_{1 <= i <= N} dp[i]",
          "diagramNote": "Two DAG examples: a 4-node DAG (1->2, 1->3, 3->2, 2->4, 3->4, longest path 1->3->2->4 of length 3) and a 5-node DAG."
        },
        {
          "heading": "Algorithm Pipeline (Kahn's + DP)",
          "bullets": [
            "1. Build directed adjacency list `adj[x].push_back(y)` and compute `indeg[y]++`.",
            "2. Push all nodes with `indeg[i] == 0` into queue `q` and pop nodes to construct `topo` while decrementing neighbor in-degrees.",
            "3. Sweep `u` in `topo` and push updates `dp[v] = max(dp[v], dp[u] + 1)` to outgoing neighbors `v`.",
            "4. Output `max_i dp[i]`."
          ]
        }
      ],
      "pitfalls": [
        "Measuring path length in vertices instead of edges (returns answer off by +1).",
        "Seeding Kahn's queue with only vertex 1 instead of all `indeg[i] == 0` vertices misses disconnected or other source components.",
        "Iterating `u = 1..n` instead of `topo` order fails whenever an edge points from a larger index to a smaller index (e.g., `3 -> 2` in Sample 1)."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kahn's Topological Sort + Longest Path DAG DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<int>> adj(n + 1);\n    vector<int> indeg(n + 1, 0);\n    vector<int> dp(n + 1, 0);\n\n    for(int i = 0; i < m; ++i) {\n        int x, y;\n        cin >> x >> y;\n        adj[x].push_back(y);\n        indeg[y]++;\n    }\n\n    //Topological Sort\n    queue<int> q;\n    for(int i = 1; i <= n; ++i) {\n        if(indeg[i] == 0) q.push(i);\n    }\n\n    vector<int> topo;\n    while(!q.empty()) {\n        int u = q.front(); q.pop();\n        topo.push_back(u);\n        for(int v : adj[u]) {\n            indeg[v]--;\n            if(indeg[v] == 0) q.push(v);\n        }\n    }\n\n    // DP in Topological order\n    for(int u : topo) {\n        for(int v : adj[u]) {\n            dp[v] = max(dp[v], dp[u] + 1);\n        }\n    }\n\n    int ans = 0;\n    for(int i = 1; i <= n; ++i) {\n        ans = max(ans, dp[i]);\n    }\n\n    cout << ans << \"\\n\";\n}"
      },
      "applications": [
        "Critical path length / longest dependency chain in DAGs",
        "Post-SCC-condensation path DP in general directed graphs"
      ],
      "cfProblems": []
    },
    {
      "id": "parsas-humongous-tree",
      "folder": "DP on Trees and DAGs",
      "title": "Parsa's Humongous Tree",
      "sourceFile": "DP on Trees and DAGs/Parsa's Humongous Tree.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "1528A",
      "rating": 1600,
      "tags": [
        "dfs-and-similar",
        "divide-and-conquer",
        "dp",
        "greedy",
        "trees"
      ],
      "summary": "Assign values a_v in [l_v, r_v] on an n-node tree to maximize sum |a_u - a_v| over edges; since the piecewise-linear objective attains its maximum at interval endpoints, a 2-state Tree DP over {L[v], R[v]} solves each test case in O(n).",
      "sections": [
        {
          "heading": "Endpoint Observation",
          "bullets": [
            "For every vertex v, choosing a_v in {l_v, r_v} always suffices to achieve the global maximum beauty.",
            "Intuition: holding neighbors fixed, sum |a_u - a_v| is convex / piecewise linear in a_v, so shifting a_v monotonically toward either l_v or r_v never decreases the total objective.",
            "Root the tree arbitrarily at vertex 1 and optimize bottom-up via DFS."
          ],
          "diagramNote": "Shows the 3 sample test trees labeled with (l_v, r_v) intervals at each vertex."
        },
        {
          "heading": "DP States & Transitions",
          "bullets": [
            "dp[v][0] = maximum total beauty inside subtree of v when a_v = L[v].",
            "dp[v][1] = maximum total beauty inside subtree of v when a_v = R[v].",
            "When merging child u into v, pick the optimal endpoint L[u] or R[u] for each choice of v.",
            "Final answer is max(dp[1][0], dp[1][1])."
          ],
          "formula": "dp[v][0] = sum_u max(dp[u][0] + |L[v] - L[u]|, dp[u][1] + |L[v] - R[u]|); dp[v][1] = sum_u max(dp[u][0] + |R[v] - L[u]|, dp[u][1] + |R[v] - R[u]|)"
        }
      ],
      "pitfalls": [
        "Interval bounds reach 10^9 across up to 10^5 edges, so total beauty reaches ~10^14; use `long long` and `llabs` everywhere.",
        "Multi-test problem (t <= 250, sum n <= 2*10^5): reset `adj`, `L`, `R`, and `dp` with `.assign(n + 1, ...)` for every test case instead of clearing fixed `MAXN` arrays.",
        "Attempting to binary-search or ternary-search continuous values misses that discrete endpoints {L[v], R[v]} are globally sufficient."
      ],
      "complexity": {
        "time": "O(n) per test case (O(sum n) total)",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Two-Endpoint Tree DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\n\nconst int MAXN = 200005;\nvector<vector<int>> adj;\nvector<ll> L, R;\nvector<array<ll, 2>> dp;\n\nvoid dfs(int v, int parent) {\n    dp[v][0] = dp[v][1] = 0;\n\n    for (int u : adj[v]) {\n        if (u == parent) continue;\n\n        dfs(u, v);\n\n        ll takeL = max(dp[u][0] + llabs(L[v] - L[u]),\n                       dp[u][1] + llabs(L[v] - R[u]));\n\n        ll takeR = max(dp[u][0] + llabs(R[v] - L[u]),\n                       dp[u][1] + llabs(R[v] - R[u]));\n\n        dp[v][0] += takeL;\n        dp[v][1] += takeR;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n\n    while (t--) {\n        int n;\n        cin >> n;\n\n        adj.assign(n + 1, {});\n        L.assign(n + 1, 0);\n        R.assign(n + 1, 0);\n        dp.assign(n + 1, {0, 0});\n\n        for (int i = 1; i <= n; ++i) {\n            cin >> L[i] >> R[i];\n        }\n\n        for (int i = 0; i < n - 1; ++i) {\n            int u, v;\n            cin >> u >> v;\n            adj[u].push_back(v);\n            adj[v].push_back(u);\n        }\n\n        dfs(1, 0);\n\n        cout << max(dp[1][0], dp[1][1]) << \"\\n\";\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Optimizing convex / piecewise-linear edge objectives on trees by restricting states to interval extrema"
      ],
      "cfProblems": [
        {
          "name": "Parsa's Humongous Tree",
          "code": "1528A",
          "note": "Source problem (*1600): maximize sum |a_u - a_v| over a_v in [l_v, r_v].",
          "url": "https://codeforces.com/problemset/problem/1528/A"
        }
      ]
    },
    {
      "id": "ralph-and-mushrooms",
      "folder": "DP on Trees and DAGs",
      "title": "Ralph and Mushrooms",
      "sourceFile": "DP on Trees and DAGs/Ralph and Mushrooms.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "894E",
      "rating": 2100,
      "tags": [
        "dp",
        "graphs",
        "scc",
        "kosaraju",
        "dag"
      ],
      "summary": "Maximize mushrooms collected from start vertex s in a directed graph with decaying edge regrowth (w, w-1, w-1-2, ...) by condensing SCCs via Kosaraju, exhausting every intra-SCC edge in O(1) math, and running longest-path DP on the SCC DAG.",
      "sections": [
        {
          "heading": "SCC Decomposition + Condensed DAG Structure",
          "bullets": [
            "Inside a Strongly Connected Component (SCC), Ralph can loop freely to collect ALL remaining mushrooms from every intra-SCC edge and still exit via any vertex in that SCC.",
            "Once Ralph crosses an edge to a different SCC, he can never return; hence inter-SCC edges are traversed at most once, yielding only their initial `w` mushrooms.",
            "Pipeline: (1-2) Run Kosaraju's two-pass DFS to find SCCs (`comp[v]`), (3) accumulate `collectMushrooms(w)` into `sccValue[comp[v]]` for all edges with `comp[v] == comp[u]`, (4) build `dag` for `comp[v] != comp[u]`, (5) run memoized DFS `dfsDP(comp[s])`."
          ],
          "formula": "dp[v] = sccValue[v] + max_{(v -> u, w) in dag[v]} (w + dp[u])"
        },
        {
          "heading": "O(1) Edge Exhaustion Formula",
          "bullets": [
            "On pass j (0-indexed: 0, 1, ..., k), mushrooms collected equal `w - j*(j+1)/2`, continuing while `j*(j+1)/2 <= w`.",
            "Solving j(j+1)/2 <= w gives maximum pass index `k = floor(sqrt(2w + 0.25) - 0.5)`.",
            "Summing `sum_{j=0}^{k} (w - j(j+1)/2)` using `sum_{j=0}^{k} j(j+1)/2 = k(k+1)(k+2)/6` yields the O(1) closed form."
          ],
          "formula": "k = floor(sqrtl(2 * w + 0.25) - 0.5); collectMushrooms(w) = (k * (6 * w - (k + 1) * (k + 2))) / 6 + w"
        }
      ],
      "pitfalls": [
        "Use `long long` (`ll`) everywhere: `6 * w` and `k * (...)` reach ~10^13 per edge and path sums across m <= 10^6 edges can reach ~10^17.",
        "Use `sqrtl((long double)...)` instead of 64-bit `sqrt` to avoid floating-point rounding near integer boundaries.",
        "Self-loops (`x == y`) and multi-edges satisfy `comp[v] == comp[u]`, so they must contribute `collectMushrooms(w)` to `sccValue`, never be dropped.",
        "With n, m <= 10^6, building three adjacency lists (`adj`, `rev`, `dag`) and deep recursion is memory- and stack-heavy (feasible within 512 MB, or optimize with CSR/Tarjan + iterative topo DP if tight)."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kosaraju SCC Condensation + Closed-Form Edge Sum + DAG DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\n\nint n, m;\nvector<vector<pair<int, ll>>> adj, rev;\nvector<int> order, comp;\nvector<bool> used;\nvector<ll> sccValue;\nvector<vector<pair<int, ll>>> dag;\nvector<ll> dp;\nint s;\n\n// Function to compute total mushrooms collectible on one edge\nll collectMushrooms(ll w) {\n    ll k = (ll)(sqrtl((long double) w * 2 + 0.25) - 0.5);\n\n    return (k * (6 * w - (k + 1) * (k + 2))) / 6 + w;\n}\n\n// First DFS for Kosaraju (store order)\nvoid dfs1(int v) {\n    used[v] = true;\n    for(auto [u, w] : adj[v]) {\n        if(!used[u]) dfs1(u);\n    }\n    order.push_back(v);\n}\n\n// Second DFS for Kosaraju (assign components)\nvoid dfs2(int v, int c) {\n    comp[v] = c;\n    for(auto [u, w] : rev[v]) {\n        if(comp[u] == -1) {\n            dfs2(u, c);\n        }\n    }\n}\n\n// DFS for DP on DAG\nll dfsDP(int v) {\n    if(dp[v] != -1) return dp[v];\n    ll best = 0;\n    for(auto [u, w] : dag[v]) {\n        best = max(best, w + dfsDP(u));\n    }\n\n    return dp[v] = sccValue[v] + best;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m;\n    adj.assign(n + 1, {});\n    rev.assign(n + 1, {});\n\n    for(int i = 0; i < m; ++i) {\n        int x, y;\n        ll w;\n        cin >> x >> y >> w;\n        adj[x].push_back({y, w});\n        rev[y].push_back({x, w});\n    }\n\n    cin >> s;\n\n    // Kosaraju step 1\n    used.assign(n + 1, false);\n    for(int i = 1; i <= n; ++i) {\n        if(!used[i]) dfs1(i);\n    }\n\n    // Kosaraju step 2\n    comp.assign(n + 1, -1);\n    int sccCount = 0;\n    for(int i = n - 1; i >= 0; --i) {\n        int v = order[i];\n        if(comp[v] == -1) {\n            dfs2(v, sccCount++);\n        }\n    }\n\n    // Step 3: compute mushroom sum for each SCC\n    sccValue.assign(sccCount, 0);\n    for(int v = 1; v <= n; ++v) {\n        for(auto [u, w] : adj[v]) {\n            if(comp[v] == comp[u]) {\n                sccValue[comp[v]] += collectMushrooms(w);\n            }\n        }\n    }\n\n    // Step 4: build DAG between SCCs\n    dag.assign(sccCount, {});\n    for(int v = 1; v <= n; ++v) {\n        for(auto [u, w] : adj[v]) {\n            if(comp[v] != comp[u]) {\n                dag[comp[v]].push_back({comp[u], w});\n            }\n        }\n    }\n\n    // Step 5: DP on dag\n    dp.assign(sccCount, -1);\n    ll result = dfsDP(comp[s]);\n\n    cout << result << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Condensing cyclic directed graphs into SCC DAGs before DP",
        "Closed-form prefix summation of diminishing-return traversals"
      ],
      "cfProblems": [
        {
          "name": "Ralph and Mushrooms",
          "code": "894E",
          "note": "Source problem (*2100): SCC condensation + DAG DP with diminishing mushroom regrowth.",
          "url": "https://codeforces.com/problemset/problem/894/E"
        }
      ]
    },
    {
      "id": "subtree",
      "folder": "DP on Trees and DAGs",
      "title": "Subtree",
      "sourceFile": "DP on Trees and DAGs/Subtree.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "dp_v",
      "rating": null,
      "tags": [
        "dp",
        "trees",
        "rerooting-dp",
        "prefix-suffix-products",
        "modulo-arithmetic"
      ],
      "summary": "For every vertex v (1 <= N <= 10^5), count valid black/white tree colorings where v is black and all black vertices form one connected component, modulo M (arbitrary, not necessarily prime), in O(N) using Rerooting DP with prefix/suffix sibling products.",
      "sections": [
        {
          "heading": "Bottom-Up Subtree DP (dfs1)",
          "bullets": [
            "Any valid coloring corresponds to choosing a single connected subtree to paint black (all other nodes white).",
            "Root at vertex 1 and define dp[v] = number of connected black subtrees inside v's rooted subtree containing v (v is black).",
            "Each child u either connects its black subtree to v (dp[u] ways) or is painted completely white along with its subtree (+1 way)."
          ],
          "formula": "dp[v] = prod_{u in children(v)} (dp[u] + 1) mod M",
          "diagramNote": "Sample 1 (path 1-2-3): depicts all 7 valid connected black subtrees (including all-white; 3 containing 1, 4 containing 2, 3 containing 3)."
        },
        {
          "heading": "Rerooting with Prefix/Suffix Products (dfs2)",
          "bullets": [
            "Define `up[v]` (passed down in `dfs2(v, p, up)`) as the number of valid configurations for the part of the tree outside v's subtree (parent + above), given v is black; root has `up[1] = 1`.",
            "Total ways with v forced black: `ans[v] = (dp[v] * up) % M`.",
            "When stepping from parent v to child u, we need `without_u` = product of `(dp[sibling] + 1)` over all children of v except u.",
            "Because M is arbitrary (not necessarily prime), modular division fails; build prefix (`pref`) and suffix (`suff`) product arrays over `g[v]` (treating parent `p` as neutral `1`) to get `without_u = (left * right) % M` in O(1).",
            "Then `new_up = (up * without_u) % M` (v is black and connected above), and child u receives `(new_up + 1) % M` where `+ 1` represents v and everything outside u being white."
          ],
          "formula": "ans[v] = (dp[v] * up) % M;  without_u = (pref[i-1] * suff[i+1]) % M;  up[u] = (1 + up * without_u) % M",
          "diagramNote": "Shows node v with children c1, u, c3 to illustrate excluding (dp[u] + 1) via sibling prefix/suffix products when rerooting from v to u."
        }
      ],
      "pitfalls": [
        "Modulo M is NOT guaranteed prime (2 <= M <= 10^9), and `(dp[u] + 1)` can be 0 mod M; never divide by `(dp[u] + 1)` using Fermat's Little Theorem — prefix/suffix products are mandatory.",
        "Forgetting the `+ 1` in `dfs2(u, v, (new_up + 1) % m)` omits the valid case where parent v (and everything above u) is painted white.",
        "Remember to neutralize the parent entry `u == p ? 1 : (dp[u] + 1) % m` when constructing `pref` and `suff` directly over adjacency list `g[v]`."
      ],
      "complexity": {
        "time": "O(N)",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Rerooting Tree DP with Prefix/Suffix Products",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\nusing ll = long long;\n\nconst ll INF = (1LL << 62);\n\nint n;\nll m;\nvector<vector<int>> g;\nvector<ll> dp, ans;\n\nvoid dfs1(int v, int p) {\n    dp[v] = 1;\n\n    for(int u : g[v]) {\n        if(u == p) continue;\n\n        dfs1(u, v);\n        dp[v] = (dp[v] * (dp[u] + 1)) % m;\n    }\n}\n\nvoid dfs2(int v, int p, ll up) {\n    // up = number of ways from the parent side, assuming v is black\n    // ans[v] = dp[v] * up (but up already includes parent part)\n    ans[v] = (dp[v] * up) % m;\n\n    int k = g[v].size();\n\n    // prefix and suffix products of (dp[u] + 1)\n    vector<ll> pref(k), suff(k);\n\n    for(int i = 0; i < k; ++i) {\n        int u = g[v][i];\n        ll val = (u == p ? 1 : (dp[u] + 1) % m);\n        pref[i] = val;\n        if(i) pref[i] = (pref[i] * pref[i-1]) % m;\n    }\n\n    for(int i = k - 1; i >= 0; --i) {\n        int u = g[v][i];\n        ll val = (u == p ? 1 : (dp[u] + 1) % m);\n        suff[i] = val;\n        if(i + 1 < k) suff[i] = (suff[i] * suff[i+1]) % m;\n    }\n\n    // Go to each child\n    for(int i = 0; i < k; ++i) {\n        int u = g[v][i];\n        if(u == p) continue;\n\n        ll left = (i == 0 ? 1 : pref[i-1]);\n        ll right = (i + 1 == k ? 1 : suff[i+1]);\n\n        ll without_u = (left * right) % m;\n\n        // new_up = ways coming from parent side + siblings\n        ll new_up = (up * without_u) % m;\n\n        // now u sees parent contributions as (new_up)\n        dfs2(u, v, (new_up + 1) % m);\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m;\n    g.resize(n + 1);\n    dp.resize(n + 1);\n    ans.resize(n + 1);\n\n    for(int i = 0; i < n - 1; ++i) {\n        int x, y;\n        cin >> x >> y;\n        g[x].push_back(y);\n        g[y].push_back(x);\n    }\n\n    // First DFS: compute dp\n    dfs1(1, -1);\n\n    // Second DFS: rerooting (up value for root = 1)\n    dfs2(1, -1, 1);\n\n    for(int i = 1; i <= n; ++i) {\n        cout << ans[i] % m << \"\\n\";\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "All-roots Tree DP (rerooting) under non-invertible monoids or composite moduli",
        "Prefix/suffix exclusion trick for non-invertible child aggregations"
      ],
      "cfProblems": []
    },
    {
      "id": "tree-diameter",
      "folder": "DP on Trees and DAGs",
      "title": "Tree Diameter",
      "sourceFile": "DP on Trees and DAGs/Tree Diameter.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1131",
      "rating": null,
      "tags": [
        "trees",
        "dfs",
        "dp",
        "tree-diameter"
      ],
      "summary": "Find the longest simple path (in edges) between any two nodes in an n-node tree (1 <= n <= 2*10^5) in O(N) using either the Two-DFS farthest-node trick or single-pass subtree-height Tree DP.",
      "sections": [
        {
          "heading": "Approach 1: Two-DFS Trick",
          "bullets": [
            "1. Run DFS from any arbitrary node (e.g., node 1) to find the farthest node A (`far1 = dfs(1, 0, 0)`), which is guaranteed to be an endpoint of some diameter.",
            "2. Run a second DFS from A (`far2 = dfs(far1.second, 0, 0)`) to find the farthest node B from A.",
            "3. Return `far2.first` = distance(A, B) = tree diameter."
          ],
          "formula": "far1 = dfs(1, 0, 0); diameter = dfs(far1.second, 0, 0).first",
          "diagramNote": "5-node sample tree showing three length-3 diameter paths: 2->1->3->4, 2->1->3->5, and 4->3->5."
        },
        {
          "heading": "Approach 2: Single-Pass Tree DP",
          "bullets": [
            "Define `dp[v]` = height (maximum edge distance from v down to any leaf in v's subtree).",
            "At each node v, compute `depth = dp[u] + 1` for every child u and maintain the top two child depths `max1` and `max2`.",
            "Any diameter either stays inside a child subtree (updated during recursion) or turns through v using its two deepest child branches (`max1 + max2`).",
            "Update `diameter = max(diameter, max1 + max2)` and set `dp[v] = max1`."
          ],
          "formula": "dp[v] = max_{u in children(v)} (dp[u] + 1);  diameter = max_v (max1(v) + max2(v))",
          "diagramNote": "Two cases diagram: (1) longest path contained inside a child subtree, (2) longest path passing through v via its two deepest branches."
        }
      ],
      "pitfalls": [
        "In the DP approach, `depth` must be `dp[u] + 1` (accounting for the edge v -> u), and `max1, max2` must start at `0` so single-branch paths up to v (`max1 + 0`) also update `diameter`.",
        "Single-node trees (`n = 1`) must output `0` (both approaches initialize to `0` and handle `n = 1` safely)."
      ],
      "complexity": {
        "time": "O(N)",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Approach 1: Two-DFS Diameter",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 200005;\nvector<int> adj[MAXN];\nint n;\n\npair<int, int> dfs(int node, int parent, int dist) {\n    pair<int, int> res = {dist, node}; // {distance, node}\n\n    for(int nxt : adj[node]) {\n        if(nxt == parent) continue;\n        res = max(res, dfs(nxt, node, dist + 1));\n    }\n\n    return res;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n;\n    for(int i = 0; i < n - 1; ++i) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    // 1st DFS: from any node (say 1)\n    auto far1 = dfs(1, 0, 0);\n\n    // 2nd DFS: from farthest node found\n    auto far2 = dfs(far1.second, 0, 0);\n\n    cout << far2.first << \"\\n\"; // maximum distance = diameter\n\n    return 0;\n}"
      },
      "applications": [
        "Finding tree radius and centers (midpoint(s) of diameter)",
        "Weighted tree diameter (DP approach generalizes directly to non-negative or negative edge weights, whereas Two-DFS requires non-negative weights)"
      ],
      "cfProblems": [
        {
          "name": "Anton and Tree",
          "code": "734E",
          "note": "Reduces minimum color-flip operations to ceil(diameter / 2) of the compressed component tree.",
          "url": "https://codeforces.com/problemset/problem/734/E"
        }
      ],
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Approach 2: Single-Pass Tree DP",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 200005;\nvector<int> adj[MAXN];\nint n;\nint dp[MAXN]; // dp[v] = height of subtree rooted at v\nint diameter = 0;\n\nvoid dfs(int v, int parent) {\n    int max1 = 0, max2 = 0; // top two max depths among children\n\n    for(int u : adj[v]) {\n        if(u == parent) continue;\n        dfs(u, v);\n\n        int depth = dp[u] + 1; // edge from v -> u\n\n        // keep track of the two largest depths\n        if(depth > max1) {\n            max2 = max1;\n            max1 = depth;\n        } else if(depth > max2) {\n            max2 = depth;\n        }\n\n        // update diameter through this node\n        diameter = max(diameter, max1 + max2);\n\n        // store height for this node\n        dp[v] = max1;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n;\n    for(int i = 0; i < n - 1; ++i) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    dfs(1, 0);\n\n    cout << diameter << \"\\n\";\n}"
        }
      ]
    },
    {
      "id": "tree-matching",
      "folder": "DP on Trees and DAGs",
      "title": "Tree Matching",
      "sourceFile": "DP on Trees and DAGs/Tree Matching.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1130",
      "rating": null,
      "tags": [
        "dp",
        "trees",
        "tree-matching"
      ],
      "summary": "Find the maximum cardinality edge matching (no two chosen edges share a vertex) on an n-node tree (1 <= n <= 2*10^5) in O(N) using 2-state bottom-up Tree DP.",
      "sections": [
        {
          "heading": "DP State Definition",
          "bullets": [
            "Root the tree at vertex 1 and solve bottom-up via DFS.",
            "dp[v][0]: maximum matching size in subtree rooted at v when v is NOT matched with any child (free to match with its parent).",
            "dp[v][1]: maximum matching size in subtree rooted at v when v IS matched with exactly one of its children."
          ],
          "diagramNote": "5-node sample tree highlighting valid matchings: {(1,2), (3,4)} size 2, {(1,2), (3,5)} size 2, and {(1,3)} size 1."
        },
        {
          "heading": "Transitions & O(N) Optimization",
          "bullets": [
            "Case 1 (v unmatched with children): all children are independent and free to be matched or unmatched -> `sum = dp[v][0] = sum_u max(dp[u][0], dp[u][1])`.",
            "Case 2 (v matched with child u): gain +1 for edge (v, u), force child u to use `dp[u][0]`, and let every other child w != u take `max(dp[w][0], dp[w][1])`.",
            "Reuse precomputed `sum` so each candidate child u evaluates in O(1): `1 + dp[u][0] + (sum - max(dp[u][0], dp[u][1]))`.",
            "Final answer: `max(dp[1][0], dp[1][1])`."
          ],
          "formula": "dp[v][0] = sum_u max(dp[u][0], dp[u][1]);  dp[v][1] = max_u (1 + dp[u][0] + dp[v][0] - max(dp[u][0], dp[u][1]))"
        }
      ],
      "pitfalls": [
        "Recomputing `sum_{w != u}` inside the loop for each child u degrades time complexity to O(N^2) on star graphs; subtract `max(dp[u][0], dp[u][1])` from `sum` instead.",
        "Using `max(dp[u][0], dp[u][1])` instead of `dp[u][0]` for the matched child u illegally matches u with both v and one of u's children."
      ],
      "complexity": {
        "time": "O(N)",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Two-State Tree Maximum Matching DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 200005;\nvector<int> adj[MAXN];\nint n;\nlong long dp[MAXN][2];\nbool vis[MAXN];\n\nvoid dfs(int v, int parent) {\n    dp[v][0] = 0;\n    dp[v][1] = 0;\n\n    long long sum = 0;\n    for(int u : adj[v]) {\n        if(u == parent) continue;\n        dfs(u, v);\n        sum += max(dp[u][0], dp[u][1]);\n    }\n\n    dp[v][0] = sum;\n\n    long long best = 0;\n    for(int u : adj[v]) {\n        if(u == parent) continue;\n\n        long long candidate = 1 + dp[u][0] + (sum - max(dp[u][0], dp[u][1]));\n\n        best = max(best, candidate);\n    }\n\n    dp[v][1] = best;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n;\n    for(int i = 0; i < n - 1; ++i) {\n        int a, b;\n        cin >> a >> b;\n        adj[a].push_back(b);\n        adj[b].push_back(a);\n    }\n\n    dfs(1, 0);\n\n    cout << max(dp[1][0], dp[1][1]) << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Maximum weight matching on trees (replace `1 +` with `weight(v, u) +`)",
        "Bipartite tree matching and vertex cover duality on trees"
      ],
      "cfProblems": []
    },
    {
      "id": "binary-lifting",
      "folder": "Binary Lifting and LCA",
      "title": "Binary Lifting (K-th Ancestor)",
      "sourceFile": "Binary Lifting and LCA/BINARY LIFTING.md",
      "kind": "technique",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "trees",
        "binary-lifting",
        "kth-ancestor",
        "dp-on-trees",
        "cache-locality"
      ],
      "summary": "Precomputes power-of-two ancestor jumps up[u][j] via DFS in O(N log N) time to find any k-th ancestor in O(log k) time using binary decomposition, universal sink node 0, and cache-contiguous vector<array<int, MAX_BITS>> storage.",
      "sections": [
        {
          "heading": "Core Problem & Binary Decomposition",
          "bullets": [
            "Naive parent-by-parent upward traversal takes O(k) time per query and gets TLE on 10^5 queries.",
            "Expressing k in binary (e.g., k = 13 = 1101_2 = 8 + 4 + 1) decomposes the jump into at most O(log k) precomputed power-of-two jumps."
          ]
        },
        {
          "heading": "DP State & Transition",
          "bullets": [
            "State: up[u][j] = node reached starting at u and jumping 2^j steps toward the root; base case up[u][0] = p (direct parent).",
            "Transition splits a 2^j-step jump into two sequential 2^(j-1)-step jumps: first jump 2^(j-1) steps to an intermediate node, then jump 2^(j-1) steps from there."
          ],
          "formula": "up[u][j] = up[ up[u][j - 1] ][ j - 1 ]"
        },
        {
          "heading": "Querying & High-Performance Design Principles",
          "bullets": [
            "Query loops i from 0 to MAX_BITS - 1; whenever (k >> i) & 1 is set, execute u = up[u][i], returning 0 early if u == 0.",
            "Universal Sink (Node 0): 1-based indexing leaves index 0 unused and zero-filled (up[0][i] = 0). Any jump past the root lands on 0 and stays trapped there, eliminating boundary checks.",
            "std::array Cache Locality: vector<array<int, MAX_BITS>> stores every node's jump table in one contiguous memory block (unlike heap-fragmented vector<vector<int>>), pulling up[u][0..19] into L1 cache on a single read.",
            "Constant MAX_BITS = 20 supports up to 2^20 = 1,048,576 nodes and allows compiler loop unrolling."
          ]
        }
      ],
      "pitfalls": [
        "Using vector<vector<int>> instead of vector<array<int, MAX_BITS>> causes heap pointer fragmentation and L1 cache misses.",
        "Leaving array<int, MAX_BITS> uninitialized instead of zero-filling breaks universal sink 0 (up[0][i] contains garbage).",
        "Mixing 0-based real node indices with sink 0 causes node 0 to collide with out-of-bounds sentinel 0.",
        "Setting MAX_BITS too small (e.g., 17 for N = 2e5, which needs ceil(log2(2e5)) + 1 = 18 bits)."
      ],
      "complexity": {
        "time": "O(N log N) preprocessing, O(log k) per k-th ancestor query",
        "space": "O(N log N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Cache-Friendly BinaryLifting Struct (std::array + Sink 0)",
        "snippet": "#include <iostream>\n#include <vector>\n#include <array>\n\nusing namespace std;\n\n// 20 bits is enough for 1,048,576 nodes. \n// Do not make this dynamically sized. Constant size allows compiler unrolling.\nconst int MAX_BITS = 20; \n\nstruct BinaryLifting {\n    int n;\n    // vector of arrays is significantly faster than vector of vectors for CPU caching\n    vector<array<int, MAX_BITS>> up;\n    vector<vector<int>> adj;\n\n    // Constructor: Pre-allocates all necessary memory instantly.\n    BinaryLifting(int nodes) : n(nodes) {\n        // array initializes with garbage, so we explicitly zero-fill it\n        up.assign(n + 1, array<int, MAX_BITS>{}); \n        adj.resize(n + 1);\n    }\n\n    void add_edge(int u, int v) {\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n\n    // Call this exactly once from the root before answering queries.\n    // Usually: dfs(root, 0)\n    void dfs(int u, int p) {\n        // Base case: The 2^0 ancestor (1 step up) is the parent 'p'\n        up[u][0] = p;\n\n        // DP Transition: Build all power-of-2 jumps for node 'u'\n        for (int i = 1; i < MAX_BITS; i++) {\n            up[u][i] = up[ up[u][i - 1] ][ i - 1 ];\n        }\n\n        // Continue DFS down the tree\n        for (int v : adj[u]) {\n            if (v != p) {\n                dfs(v, u);\n            }\n        }\n    }\n\n    // Query: Find the k-th ancestor of node 'u'\n    int get_kth_ancestor(int u, int k) {\n        for (int i = 0; i < MAX_BITS; i++) {\n            // Check if the i-th bit of k is a 1\n            if ((k >> i) & 1) {\n                u = up[u][i]; // Take the jump\n                \n                // If u becomes 0, we jumped higher than the root.\n                // We can stop early to save time.\n                if (u == 0) return 0; \n            }\n        }\n        return u;\n    }\n};"
      },
      "applications": [
        "Finding the k-th ancestor of any tree node in O(log N)",
        "Jumping k steps in functional graphs (successor graphs)",
        "Foundation for O(log N) Lowest Common Ancestor",
        "Precomputing associative path aggregates (max/min/sum edge weight) along power-of-two jumps"
      ],
      "cfProblems": [
        {
          "name": "Minimum Spanning Tree for Each Edge",
          "code": "609E",
          "note": "Binary lifting tracking max edge weight along tree paths to substitute non-MST edges.",
          "url": "https://codeforces.com/problemset/problem/609/E"
        },
        {
          "name": "Duff in the Army",
          "code": "587C",
          "note": "Binary lifting merging sorted top-10 lists along 2^j ancestor jumps.",
          "url": "https://codeforces.com/problemset/problem/587/C"
        },
        {
          "name": "Tree Queries",
          "code": "1328E",
          "note": "Parent shift + ancestor checks (also solvable via Euler Tour entry/exit times).",
          "url": "https://codeforces.com/problemset/problem/1328/E"
        }
      ]
    },
    {
      "id": "lowest-common-ancestor",
      "folder": "Binary Lifting and LCA",
      "title": "Lowest Common Ancestor (LCA) via Binary Lifting",
      "sourceFile": "Binary Lifting and LCA/Lowest Common Ancestor (LCA).md",
      "kind": "technique",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "trees",
        "lca",
        "binary-lifting",
        "depth",
        "cache-locality"
      ],
      "summary": "Finds the Lowest Common Ancestor of two nodes in O(log N) time after O(N log N) preprocessing by leveling depths and greedily jumping both nodes together in descending power-of-two order whenever up[u][i] != up[v][i].",
      "sections": [
        {
          "heading": "State Definition",
          "bullets": [
            "up[u][j]: 2^j-th ancestor of node u using cache-contiguous vector<array<int, MAX_BITS>> and universal sink 0.",
            "depth[u]: distance from the root (depth[root] = 0), needed to align nodes at equal height before lifting together."
          ]
        },
        {
          "heading": "The 3-Step LCA Algorithm",
          "bullets": [
            "Step 1 (Level the Playing Field): Enforce depth[u] >= depth[v] via if (depth[u] < depth[v]) swap(u, v); lift u by diff = depth[u] - depth[v]. If u == v after leveling, v was a direct ancestor -> return u.",
            "Step 2 (Maximum Safe Distance): Loop i from MAX_BITS - 1 down to 0. Jump both u and v ONLY if up[u][i] != up[v][i] (equality could mean overshooting above the LCA).",
            "Step 3 (One Final Step): After the loop, u and v sit exactly 1 step below the LCA; return up[u][0]."
          ],
          "formula": "dist(u, v) = depth[u] + depth[v] - 2 * depth[get_lca(u, v)]"
        },
        {
          "heading": "Design Principles",
          "bullets": [
            "State Enforcement (swap(u, v)): Flattens Step 1 logic and avoids symmetric if/else branches.",
            "Universal Sink (Node 0): Zero-initialized up[0][i] = 0 prevents segfaults on disconnected components or jumps past root.",
            "Descending Loop (MAX_BITS - 1 down to 0): Testing largest powers of 2 first guarantees greedy binary decomposition stops 1 step below LCA; iterating upwards fails."
          ]
        }
      ],
      "pitfalls": [
        "Iterating upwards (i = 0 to MAX_BITS - 1) instead of descending (MAX_BITS - 1 down to 0) in Step 2 breaks binary decomposition and skips valid jumps.",
        "Jumping when up[u][i] == up[v][i] overshoots past the LCA into higher common ancestors.",
        "Omitting if (u == v) return u; after depth leveling returns the LCA's parent when one node is an ancestor of the other.",
        "Source markdown contained typo `retu up[u][0];` at Step 3 (corrected to `return up[u][0];`)."
      ],
      "complexity": {
        "time": "O(N log N) preprocessing, O(log N) per LCA query",
        "space": "O(N log N)"
      },
      "code": {
        "lang": "cpp",
        "title": "High-Performance Binary Lifting LCA Struct",
        "snippet": "#include <iostream>\n#include <vector>\n#include <array>\n#include <algorithm>\n\nusing namespace std;\n\n// 20 bits supports trees up to 10^6 nodes.\nconst int MAX_BITS = 20; \n\nstruct LCA {\n    int n;\n    vector<array<int, MAX_BITS>> up;\n    vector<int> depth;\n    vector<vector<int>> adj;\n\n    // Constructor: Pre-allocates all contiguous memory instantly\n    LCA(int nodes) : n(nodes) {\n        up.assign(n + 1, array<int, MAX_BITS>{}); \n        depth.assign(n + 1, 0);\n        adj.resize(n + 1);\n    }\n\n    void add_edge(int u, int v) {\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n\n    // Precompute the DP table and depths. Call this once: dfs(root, 0, 0)\n    void dfs(int u, int p, int d) {\n        up[u][0] = p;\n        depth[u] = d;\n\n        // Build the binary lifting table for node u\n        for (int i = 1; i < MAX_BITS; i++) {\n            up[u][i] = up[ up[u][i - 1] ][ i - 1 ];\n        }\n\n        // DFS to children\n        for (int v : adj[u]) {\n            if (v != p) {\n                dfs(v, u, d + 1);\n            }\n        }\n    }\n\n    // Standard K-th ancestor logic used for Step 1\n    int get_kth_ancestor(int u, int k) {\n        for (int i = 0; i < MAX_BITS; i++) {\n            if ((k >> i) & 1) {\n                u = up[u][i];\n                if (u == 0) return 0; // Universal sink\n            }\n        }\n        return u;\n    }\n\n    // Returns the Lowest Common Ancestor of nodes u and v\n    int get_lca(int u, int v) {\n        // Step 1: Force u to be the deeper node\n        if (depth[u] < depth[v]) {\n            swap(u, v);\n        }\n\n        // Level them out to the exact same depth\n        u = get_kth_ancestor(u, depth[u] - depth[v]);\n\n        // If they collided during leveling, v was the LCA\n        if (u == v) {\n            return u;\n        }\n\n        // Step 2: Maximum Safe Distance\n        // MUST loop backwards from largest jump down to smallest jump (j = 0)\n        for (int i = MAX_BITS - 1; i >= 0; i--) {\n            // Only jump if we stay on separate branches\n            if (up[u][i] != up[v][i]) {\n                u = up[u][i];\n                v = up[v][i];\n            }\n        }\n\n        // Step 3: u is now exactly 1 step below the LCA. Return its parent.\n        return up[u][0];\n    }\n};"
      },
      "applications": [
        "O(log N) shortest-path distance and midpoint queries on trees",
        "Combining with 2N Euler Tour for dynamic node/edge path sum & XOR queries",
        "Tree difference arrays (+1 at u, +1 at v, -2 at LCA) for path frequency counting",
        "Finding maximum/minimum edge weight along u-v path in O(log N)"
      ],
      "cfProblems": [
        {
          "name": "A and B and Lecture Rooms",
          "code": "519E",
          "note": "Computes equidistant tree vertices using LCA, depth, k-th ancestor, and subtree sizes.",
          "url": "https://codeforces.com/problemset/problem/519/E"
        },
        {
          "name": "1-Trees and Queries",
          "code": "1304E",
          "note": "Evaluates shortest path parity with/without an added edge via O(log N) LCA distances.",
          "url": "https://codeforces.com/problemset/problem/1304/E"
        },
        {
          "name": "Fools and Roads",
          "code": "191C",
          "note": "Accumulates path visits using LCA difference-array markers and a bottom-up DFS.",
          "url": "https://codeforces.com/problemset/problem/191/C"
        }
      ]
    },
    {
      "id": "euler-tour-path",
      "folder": "Euler Tour",
      "title": "Euler Tour Technique — Variation B: Path Tour (Size 2N)",
      "sourceFile": "Euler Tour/Euler Tour 2.md",
      "kind": "technique",
      "platform": "CSES",
      "problemCode": "1138",
      "rating": null,
      "tags": [
        "trees",
        "euler-tour",
        "path-queries",
        "lca",
        "fenwick-tree",
        "mos-algorithm",
        "cses"
      ],
      "summary": "Simulates the DFS call stack in a 2N array by recording +W[u] at in[u] and -W[u] at out[u] so exited side branches cancel to zero, enabling O(log N) invertible path queries (sum, XOR, edge weights) and Mo's on trees—while non-invertible operations require HLD (includes CSES 1138).",
      "sections": [
        {
          "heading": "Core Intuition: Call Stack & Cancellation",
          "bullets": [
            "Assign in[u] = ++timer (activate +W[u] on stack push) and out[u] = ++timer (deactivate -W[u] on stack pop), creating a 2N chronological ledger.",
            "Prefix sum from 1 to in[u] sums only active stack ancestors: every fully explored branch contributes +W and -W, canceling to 0."
          ]
        },
        {
          "heading": "Node-to-Node Ranges & The LCA Exception",
          "bullets": [
            "Assume in[u] < in[v]. Case 1 (u is ancestor of v): range [in[u], in[v]] captures the downward path directly (side branches cancel).",
            "Case 2 (u not ancestor of v): range [out[u], in[v]] includes exits of u-side ancestors and entries of v-side descendants, omitting LCA(u, v) whose entry < out[u] and exit > in[v] — add LCA(u, v) manually.",
            "With BIT + LCA, compute arbitrary path sum or XOR directly from root-prefix queries."
          ],
          "formula": "PathSum(u, v) = query(in[u]) + query(in[v]) - 2 * query(in[lca]) + W[lca];  PathXOR(u, v) = query(in[u]) ^ query(in[v]) ^ W[lca]"
        },
        {
          "heading": "Four Classic Applications",
          "bullets": [
            "Mo's Algorithm on Trees (distinct path colors): query [in[u], in[v]] or [out[u], in[v]] (+ separate LCA check), flipping visited[x] on each pointer move to toggle color frequency.",
            "Dynamic Path XOR Queries: store W[u] at both in[u] and out[u] (since X ^ X = 0), answering via query(in[u]) ^ query(in[v]) ^ W[lca].",
            "Edge Weight Queries: push each edge weight down to the deeper endpoint (depth[v] > depth[u] => W[v] = w) and OMIT W[lca] from the final path answer.",
            "O(1) Path Membership ('Is X on path u..v?'): check in/out boundary conditions against u, v, and LCA(u, v)."
          ]
        },
        {
          "heading": "When to Abandon the 2N Tour (Use HLD)",
          "bullets": [
            "2N ETT relies completely on algebraic inverses (+W + (-W) = 0 or W ^ W = 0).",
            "Non-invertible queries (Max, Min, Matrix Multiplication, string concatenation) cannot undo an exited branch ('you cannot un-max a value').",
            "Whenever a path query is non-invertible, abandon the 2N Path Tour and build Heavy-Light Decomposition (HLD)."
          ]
        }
      ],
      "pitfalls": [
        "Allocating size N instead of 2 * N for the BIT/array overflows because timer reaches 2N.",
        "Attempting range Min/Max path queries with a 2N tour fails because min/max lack inverses (must use HLD).",
        "Forgetting to add +W[lca] back in node-weight PathSum/PathXOR, or accidentally including W[lca] in edge-weight queries.",
        "Note in CSES 1138 snippet: `int diff = new_val - W[u];` is safe within 10^9 values, though `long long diff` prevents overflow if negative/large values appear."
      ],
      "complexity": {
        "time": "O(N log N) preprocessing, O(log N) per node update or path query",
        "space": "O(N log N) with LCA table (O(N) for root-to-node queries only)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1138: Path Queries & Arbitrary Path Sum (2N Tour + BIT + LCA)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 2e5 + 5;\nconst int LOG = 18;\n\nvector<int> adj[MAXN];\nint W[MAXN]; // Node weights\n\n// Euler Tour state\nint in[MAXN], out[MAXN], timer = 0;\n\n// Binary Lifting state\nint up[MAXN][LOG], depth[MAXN];\n\n// Fenwick Tree (Binary Indexed Tree) sized for 2N\nlong long bit[MAXN * 2];\n\nvoid add(int idx, long long val) {\n    for (; idx < MAXN * 2; idx += idx & -idx)\n        bit[idx] += val;\n}\n\nlong long query(int idx) {\n    long long sum = 0;\n    for (; idx > 0; idx -= idx & -idx)\n        sum += bit[idx];\n    return sum;\n}\n\n// DFS to populate ETT, Depth, and Binary Lifting table\nvoid dfs(int u, int p) {\n    in[u] = ++timer;\n    \n    // Add positive weight on entry\n    add(in[u], W[u]);\n    \n    up[u][0] = p;\n    for (int i = 1; i < LOG; i++) {\n        up[u][i] = up[up[u][i-1]][i-1];\n    }\n    \n    for (int v : adj[u]) {\n        if (v != p) {\n            depth[v] = depth[u] + 1;\n            dfs(v, u);\n        }\n    }\n    \n    out[u] = ++timer;\n    \n    // Add negative weight on exit\n    add(out[u], -W[u]);\n}\n\n// Standard O(log N) LCA using Binary Lifting\nint get_lca(int u, int v) {\n    if (depth[u] < depth[v]) swap(u, v);\n    int diff = depth[u] - depth[v];\n    for (int i = 0; i < LOG; i++) {\n        if ((diff >> i) & 1) {\n            u = up[u][i];\n        }\n    }\n    if (u == v) return u;\n    for (int i = LOG - 1; i >= 0; i--) {\n        if (up[u][i] != up[v][i]) {\n            u = up[u][i];\n            v = up[v][i];\n        }\n    }\n    return up[u][0];\n}\n\n// Function to update a node's weight dynamically\nvoid update_node(int u, int new_val) {\n    int diff = new_val - W[u];\n    W[u] = new_val;\n    \n    // Update the +1 state and the -1 state\n    add(in[u], diff);\n    add(out[u], -diff);\n}\n\n// Function to get the sum of the path between u and v\nlong long get_path_sum(int u, int v) {\n    int lca = get_lca(u, v);\n    long long sum_u = query(in[u]);\n    long long sum_v = query(in[v]);\n    long long sum_lca = query(in[lca]);\n    \n    return sum_u + sum_v - 2 * sum_lca + W[lca];\n}\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n\n    int n, q;\n    cin >> n >> q;\n\n    for (int i = 1; i <= n; i++) {\n        cin >> W[i];\n    }\n\n    for (int i = 0; i < n - 1; i++) {\n        int u, v;\n        cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n\n    // Initialize Root as node 1\n    depth[1] = 0;\n    dfs(1, 1);\n\n    // Process Queries\n    while (q--) {\n        int type;\n        cin >> type;\n        if (type == 1) {\n            // Update node u to new_val\n            int u, new_val;\n            cin >> u >> new_val;\n            update_node(u, new_val);\n        } else if (type == 2) {\n            // Query path sum between u and v\n            int u = 1;\n            int v;\n            cin >> v;\n            cout << get_path_sum(u, v) << \"\\n\";\n        }\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Dynamic node-weight path sum and path XOR queries",
        "Dynamic edge-weight path sum/XOR queries (push weight to deeper child, omit LCA)",
        "Mo's Algorithm on Trees for offline distinct path color counts",
        "O(1) verification of whether node x lies on path(u, v)"
      ],
      "cfProblems": [
        {
          "name": "Passable Paths (hard version)",
          "code": "1702G2",
          "note": "Tests whether queried node sets lie on a single path via Euler timestamps and LCA.",
          "url": "https://codeforces.com/problemset/problem/1702/G2"
        },
        {
          "name": "Tree Queries",
          "code": "1328E",
          "note": "Uses DFS entry/exit boundaries to verify root-to-deepest path containment.",
          "url": "https://codeforces.com/problemset/problem/1328/E"
        },
        {
          "name": "Fools and Roads",
          "code": "191C",
          "note": "Tree edge path-counting dualized via LCA difference markers.",
          "url": "https://codeforces.com/problemset/problem/191/C"
        }
      ]
    },
    {
      "id": "euler-tour-lca",
      "folder": "Euler Tour",
      "title": "Euler Tour Technique — Variation C: LCA Tour (Size 2N - 1) & O(1) RMQ",
      "sourceFile": "Euler Tour/Euler Tour 3.md",
      "kind": "technique",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "trees",
        "euler-tour",
        "lca",
        "sparse-table",
        "rmq",
        "virtual-trees"
      ],
      "summary": "Records every step of the physical DFS walk (entry and every child backtrack) into a (2N - 1)-length tour and depth array, reducing LCA to a static Range Minimum Query solved in strictly O(1) via Sparse Table—the prerequisite for O(K log K) Virtual Trees.",
      "sections": [
        {
          "heading": "Core Intuition: Physical Walk & Minimum Depth",
          "bullets": [
            "Record the current node on initial visit AND every time DFS returns to it from a child.",
            "Any walk from first[u] to first[v] must climb up to LCA(u, v) and walk down to v, so LCA(u, v) is guaranteed to be the node with minimum depth in [first[u], first[v]]."
          ]
        },
        {
          "heading": "Why Size 2N - 1 & Parallel Arrays",
          "bullets": [
            "An N-node tree has N - 1 edges, each traversed twice (down and back up) = 2N - 2 transitions, plus the initial root visit = exactly 2N - 1 entries.",
            "tour[2N]: sequence of node IDs visited.",
            "depth[2N]: depth of the node at step t.",
            "first[N]: index in tour where node u first appears."
          ]
        },
        {
          "heading": "O(1) Sparse Table RMQ & Virtual Trees",
          "bullets": [
            "Build Sparse Table st[i][j] storing the INDEX in tour of the minimum depth across [i, i + 2^j - 1] in O(N log N).",
            "To answer get_lca(u, v): take L = first[u], R = first[v] (swap if L > R), j = log_table[R - L + 1], compare st[L][j] and st[R - (1<<j) + 1][j] by depth, return tour[min_idx].",
            "Prerequisite for Virtual Trees (Auxiliary Trees): compresses queries of K nodes (sum K <= 10^5) down to K nodes + pairwise LCAs in O(K log K) instead of O(N)."
          ],
          "formula": "|tour| = 2N - 1;  LCA(u, v) = tour[argmin_{t in [first[u], first[v]]} depth[t]]"
        }
      ],
      "pitfalls": [
        "Sizing tour, depth, st, or log_table to MAXN instead of 2 * MAXN overflows since tour length is 2N - 1.",
        "Storing minimum depth values in st[i][j] instead of their tour indices loses which node achieved the minimum.",
        "Recording u only on entry and final exit (the 2N tour) instead of after every child breaks the RMQ property between siblings because the LCA might not appear between first[u] and first[v].",
        "Using LOG too small for 2 * MAXN (for N = 2e5, 2N - 1 ~= 4e5 requires 2^19 > 4e5, so LOG = 20 is safe)."
      ],
      "complexity": {
        "time": "O(N log N) Sparse Table build, O(1) per LCA query",
        "space": "O(N log N) ((2N - 1) * LOG entries)"
      },
      "code": {
        "lang": "cpp",
        "title": "Variation C: (2N - 1) Euler Tour + Sparse Table O(1) LCA",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 2e5 + 5;\nconst int LOG = 20; // log2(2 * MAXN)\n\nvector<int> adj[MAXN];\n\n// ETT State\nint tour[MAXN * 2];\nint depth[MAXN * 2];\nint first[MAXN];\nint timer = 0;\n\n// Sparse Table: st[i][j] stores the *index* of the minimum depth \n// in the range starting at i with length 2^j\nint st[MAXN * 2][LOG];\nint log_table[MAXN * 2];\n\nvoid dfs(int u, int p, int d) {\n    // 1. Enter the node\n    first[u] = timer;\n    tour[timer] = u;\n    depth[timer] = d;\n    timer++;\n\n    for (int v : adj[u]) {\n        if (v != p) {\n            dfs(v, u, d + 1);\n            \n            // 2. Return from the child (backtrack step)\n            tour[timer] = u;\n            depth[timer] = d;\n            timer++;\n        }\n    }\n}\n\nvoid build_sparse_table(int m) {\n    // Precompute logarithms for O(1) RMQ\n    log_table[1] = 0;\n    for (int i = 2; i <= m; i++)\n        log_table[i] = log_table[i/2] + 1;\n\n    // Initialize base cases (intervals of length 1)\n    for (int i = 0; i < m; i++)\n        st[i][0] = i;\n\n    // Build the table: O(N log N)\n    for (int j = 1; (1 << j) <= m; j++) {\n        for (int i = 0; i + (1 << j) <= m; i++) {\n            int left_idx = st[i][j - 1];\n            int right_idx = st[i + (1 << (j - 1))][j - 1];\n            \n            // We want to store the index of the minimum depth\n            if (depth[left_idx] < depth[right_idx])\n                st[i][j] = left_idx;\n            else\n                st[i][j] = right_idx;\n        }\n    }\n}\n\n// Strictly O(1) query\nint get_lca(int u, int v) {\n    int L = first[u];\n    int R = first[v];\n    if (L > R) swap(L, R);\n\n    // Find the largest power of 2 that fits in the range\n    int j = log_table[R - L + 1];\n    \n    // Combine two overlapping intervals of size 2^j\n    int left_idx = st[L][j];\n    int right_idx = st[R - (1 << j) + 1][j];\n\n    if (depth[left_idx] < depth[right_idx])\n        return tour[left_idx];\n    else\n        return tour[right_idx];\n}\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n\n    int n, q;\n    cin >> n >> q;\n\n    for (int i = 0; i < n - 1; i++) {\n        int u, v;\n        cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n\n    // 1. Flatten the tree\n    dfs(1, 1, 0);\n\n    // 2. The total number of steps is timer (which will be 2N - 1)\n    build_sparse_table(timer);\n\n    // 3. Process O(1) queries\n    while (q--) {\n        int u, v;\n        cin >> u >> v;\n        cout << get_lca(u, v) << \"\\n\";\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Strictly O(1) LCA queries when query volume dominates preprocessing",
        "Constructing Virtual Trees (Auxiliary Trees) in O(K log K) per query",
        "O(1) pairwise node distances in static trees"
      ],
      "cfProblems": [
        {
          "name": "A and B and Lecture Rooms",
          "code": "519E",
          "note": "Constant-time LCA option for distance checks between tree nodes.",
          "url": "https://codeforces.com/problemset/problem/519/E"
        },
        {
          "name": "1-Trees and Queries",
          "code": "1304E",
          "note": "Benefits from O(1) LCA when evaluating 5 shortest-path checks per query.",
          "url": "https://codeforces.com/problemset/problem/1304/E"
        },
        {
          "name": "Passable Paths (hard version)",
          "code": "1702G2",
          "note": "Virtual-tree / multi-node LCA pattern over K-node query subsets.",
          "url": "https://codeforces.com/problemset/problem/1702/G2"
        }
      ]
    },
    {
      "id": "euler-tour-subtree",
      "folder": "Euler Tour",
      "title": "Euler Tour Technique — Variation A: Subtree Tour (Size N)",
      "sourceFile": "Euler Tour/Euler Tour Techinuqe.md",
      "kind": "technique",
      "platform": "CSES",
      "problemCode": "1137",
      "rating": null,
      "tags": [
        "trees",
        "euler-tour",
        "subtree-queries",
        "fenwick-tree",
        "cses"
      ],
      "summary": "Flattens a rooted tree into a size-N array using DFS entry (in[u]) and exit (out[u]) timestamps so every subtree maps to one contiguous interval, enabling O(log N) subtree queries/updates and O(1) ancestor checks (includes CSES 1137).",
      "sections": [
        {
          "heading": "Core Intuition & Entry/Exit Mechanics",
          "bullets": [
            "Running DFS over each subtree per query takes O(N); ETT maps every subtree to a contiguous array slice for O(log N) BIT or Segment Tree operations.",
            "Record in[u] upon entering u and out[u] after all children finish (without pushing u a second time, keeping array size N).",
            "Every descendant v of u is visited strictly between in[u] and out[u]."
          ],
          "formula": "Subtree(u) = [in[u], out[u] - 1] (if in[u]=timer++) or [in[u], out[u]] (if in[u]=++timer)"
        },
        {
          "heading": "Variation A Use Cases (Size N)",
          "bullets": [
            "Point update + subtree sum/XOR query using a Fenwick Tree.",
            "Subtree range update + subtree min/max/sum query using a Lazy Segment Tree.",
            "O(1) ancestry test without LCA."
          ],
          "formula": "u is an ancestor of v  <=>  in[u] <= in[v] && out[u] >= out[v]"
        },
        {
          "heading": "Worked Problem: CSES 1137 — Subtree Queries",
          "bullets": [
            "Constraints: 1 <= n, q <= 2*10^5, node values 1 <= v_i, x <= 10^9.",
            "1-indexed DFS sets in[u] = ++timer and out[u] = timer, then initializes a Fenwick Tree with update(in[i], val[i]).",
            "Query `1 s x`: update(in[s], x - val[s]) and set val[s] = x. Query `2 s`: print query(out[s]) - query(in[s] - 1)."
          ]
        }
      ],
      "pitfalls": [
        "Mixing 0-based post-increment (`in[u] = timer++`, range `[in[u], out[u] - 1]`) with 1-based pre-increment (`in[u] = ++timer`, range `[in[u], out[u]]`) causes off-by-one subtree bugs.",
        "Passing a 0-based `in[u]` into a 1-based Fenwick Tree causes an infinite loop at index 0.",
        "Forgetting `long long` overflows subtree sums up to 2 * 10^14.",
        "Passing `x` instead of `delta = x - val[s]` to `update()` adds rather than replaces the node value."
      ],
      "complexity": {
        "time": "O(N) DFS flattening, O(log N) per point/subtree operation, O(1) ancestor check",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "Variation A: Size-N Subtree Euler Tour Template",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAXN = 2e5 + 5;\nvector<int> adj[MAXN];\nint timer = 0;\n\n// in[u] stores the flattened array index for node u\nint in[MAXN], out[MAXN]; \nint flat_tree[MAXN]; // Optional: Maps the new index back to the node values\n\nvoid dfs(int u, int p = -1) {\n    in[u] = timer;           // Record entry time\n    flat_tree[timer] = u;    // Map timer back to node (useful for Segment Trees)\n    timer++;                 \n    \n    for (int v : adj[u]) {\n        if (v != p) {\n            dfs(v, u);\n        }\n    }\n    out[u] = timer;          // Record exit time (non-inclusive)\n}\n\nint main() {\n    int n; // number of nodes\n    cin >> n;\n    \n    for(int i = 0; i < n - 1; i++) {\n        int u, v;\n        cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n    \n    // 1-indexed nodes assumed\n    dfs(1);\n    \n    // Now, the subtree of node 'u' is perfectly represented by \n    // the contiguous range [ in[u], out[u] - 1 ]\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "title": "CSES 1137: Subtree Queries (Type 1 Tour + Fenwick Tree)",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\n\nint n, q;\nvector<ll> val;\nvector<vector<int>> adj;\n\nvector<int> in, out;\nint timer = 0;\n\nvector<ll> bit;\n\nvoid update(int i, ll delta) {\n    for(; i <= n; i += i & -i) {\n        bit[i] += delta;\n    }\n}\n\nll query(int i) {\n    ll res = 0;\n    for(; i > 0; i -= i & -i) {\n        res += bit[i];\n    }\n    return res;\n}\n\nvoid dfs(int u, int p) {\n    in[u] = ++timer;\n\n    for(int v : adj[u]) {\n        if(v != p) {\n            dfs(v, u);\n        }\n    }\n\n    out[u] = timer;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> q;\n\n    val.resize(n + 1);\n    for(int i = 1; i <= n; ++i) {\n        cin >> val[i];\n    }\n\n    adj.resize(n + 1);\n    for(int i = 0; i < n - 1; ++i) {\n        int u, v;\n        cin >> u >> v;\n        adj[u].push_back(v);\n        adj[v].push_back(u);\n    }\n\n    in.resize(n + 1);\n    out.resize(n + 1);\n\n    dfs(1, 0);\n\n    bit.assign(n + 1, 0);\n    for(int i = 1; i <= n; ++i) {\n        update(in[i], val[i]);\n    }\n\n    while(q--) {\n        int type;\n        cin >> type;\n\n        if(type == 1) {\n            int s;\n            ll x;\n            cin >> s >> x;\n\n            ll delta = x - val[s];\n            update(in[s], delta);\n            val[s] = x;\n        } else {\n            int s;\n            cin >> s;\n            cout << query(out[s]) - query(in[s] - 1) << '\\n';\n        }\n    }\n\n    return 0;\n}"
        }
      ],
      "applications": [
        "Point update and subtree sum/XOR queries via BIT",
        "Subtree assignment/addition and subtree min/max/sum via Lazy Segment Tree",
        "O(1) ancestor verification (in[u] <= in[v] && out[u] >= out[v])",
        "Depth-parity subtree updates (alternating signs by depth parity)"
      ],
      "cfProblems": [
        {
          "name": "Propagating tree",
          "code": "383C",
          "note": "Flattens tree via Type 1 Euler Tour and uses two parity-split Fenwick Trees for alternating-depth subtree updates.",
          "url": "https://codeforces.com/problemset/problem/383/C"
        },
        {
          "name": "New Year Tree",
          "code": "620E",
          "note": "Type 1 Euler Tour + Lazy Segment Tree maintaining 60-bit color bitmasks per subtree.",
          "url": "https://codeforces.com/problemset/problem/620/E"
        },
        {
          "name": "Danil and a Part-time Job",
          "code": "877E",
          "note": "Type 1 Euler Tour + Lazy Segment Tree supporting subtree bit-flip and count queries.",
          "url": "https://codeforces.com/problemset/problem/877/E"
        }
      ]
    },
    {
      "id": "crayon",
      "folder": "Fenwick Tree",
      "title": "Crayon (Dynamic Interval Overlaps via Inclusion-Exclusion & 2 BITs)",
      "sourceFile": "Fenwick Tree/Crayon.pdf",
      "kind": "problem",
      "platform": "SPOJ",
      "problemCode": "CRAYON",
      "rating": null,
      "tags": [
        "fenwick-tree",
        "coordinate-compression",
        "intervals",
        "inclusion-exclusion",
        "spoj"
      ],
      "summary": "Solves SPOJ CRAYON (dynamic segment draw D L R, delete C i, and overlap count Q L R up to 10^9 coordinates) using offline coordinate compression and two Fenwick Trees for segment starts and ends via inclusion-exclusion: #(start <= R) - #(end < L).",
      "sections": [
        {
          "heading": "Problem Operations & Overlap Condition",
          "bullets": [
            "Up to N <= 10^6 operations (1 <= L <= R <= 10^9): `D L R` draws [L, R], `C i` deletes the i-th added segment (deleted once), `Q L R` counts active segments sharing >= 1 point with [L, R].",
            "Two segments [L1, R1] and [L2, R2] overlap iff max(L1, L2) <= min(R1, R2), i.e., start <= R AND end >= L."
          ]
        },
        {
          "heading": "Inclusion-Exclusion into Two Independent 1D BITs",
          "bullets": [
            "Counting two inequalities simultaneously is hard; instead count `(active segments with start <= R) - (active segments with start <= R AND end < L)`.",
            "Because every segment has start <= end and queries satisfy L <= R, `end < L` implies `start <= end < L <= R`, so the second term is simply `(active segments with end < L)`.",
            "Maintain two compressed Fenwick Trees: bitStart (active starts) and bitEnd (active ends), plus `added` storing compressed (L, R) pairs for O(1) C i deletion."
          ],
          "formula": "answer(Q L R) = bitStart.query(comp(R)) - bitEnd.query(comp(L) - 1)"
        },
        {
          "heading": "Operations Breakdown",
          "bullets": [
            "D L R: L = getId(L), R = getId(R); bitStart.update(L, +1); bitEnd.update(R, +1); added.push_back({L, R});",
            "C i: look up [L, R] = added[i - 1]; bitStart.update(L, -1); bitEnd.update(R, -1);",
            "Q L R: output bitStart.query(getId(R)) - bitEnd.query(getId(L) - 1)."
          ]
        }
      ],
      "pitfalls": [
        "Source PDF omitted `[&]` capture on `auto getId = (long long x)` — fixed to `auto getId = [&](long long x)` so `coords` is captured.",
        "Querying `bitEnd.query(comp(L))` instead of `comp(L) - 1` wrongly subtracts segments whose right endpoint touches L (`end == L`).",
        "Forgetting 1-to-0-based conversion (`added[int(x) - 1]`) on `C i` deletes the wrong segment.",
        "PDF description typo reads `N <= 1,000,00`, whereas the summary box correctly notes up to `1e6` operations and `1e9` coordinates."
      ],
      "complexity": {
        "time": "O(N log N) total (sorting 2N coordinates + O(log M) per BIT op)",
        "space": "O(N) (up to 2N compressed coords and N stored segments)"
      },
      "code": {
        "lang": "cpp",
        "title": "SPOJ CRAYON: Coordinate Compression + Dual Fenwick Trees",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Fenwick {\n    int n;\n    vector<int> bit;\n\n    Fenwick(int n) : n(n), bit(n + 1, 0) {}\n\n    void update(int i, int v) {\n        for (; i <= n; i += i & -i)\n            bit[i] += v;\n    }\n\n    int query(int i) const {\n        int s = 0;\n        for (; i > 0; i -= i & -i)\n            s += bit[i];\n        return s;\n    }\n\n    int rangeQuery(int l, int r) const {\n        if (l > r) return 0;\n        return query(r) - query(l - 1);\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int N;\n    cin >> N;\n\n    vector<tuple<char, long long, long long>> ops;\n    ops.reserve(N);\n\n    vector<long long> coords; // for coordinate compression\n\n    for (int i = 0; i < N; i++) {\n        char type;\n        cin >> type;\n        if (type == 'D') {\n            long long L, R;\n            cin >> L >> R;\n            ops.emplace_back(type, L, R);\n            coords.push_back(L);\n            coords.push_back(R);\n        } else if (type == 'Q') {\n            long long L, R;\n            cin >> L >> R;\n            ops.emplace_back(type, L, R);\n            coords.push_back(L);\n            coords.push_back(R);\n        } else { // C\n            long long idx;\n            cin >> idx;\n            ops.emplace_back(type, idx, 0);\n        }\n    }\n\n    // Coordinate compression\n    sort(coords.begin(), coords.end());\n    coords.erase(unique(coords.begin(), coords.end()), coords.end());\n\n    auto getId = [&](long long x) {\n        return int(lower_bound(coords.begin(), coords.end(), x) - coords.begin()) + 1;\n    };\n\n    int M = coords.size();\n    Fenwick bitStart(M), bitEnd(M);\n\n    // store added segments so we can delete by index\n    vector<pair<int,int>> added; // (compressed L, compressed R)\n    added.reserve(N + 1);\n\n    int addCount = 0;\n\n    for (auto &[type, x, y] : ops) {\n        if (type == 'D') {\n            int L = getId(x);\n            int R = getId(y);\n\n            bitStart.update(L, +1);\n            bitEnd.update(R, +1);\n\n            added.push_back({L, R});\n            addCount++;\n        }\n        else if (type == 'C') {\n            int idx = int(x) - 1; // 0-based\n            auto [L, R] = added[idx];\n\n            bitStart.update(L, -1);\n            bitEnd.update(R, -1);\n        }\n        else { // Q\n            int L = getId(x);\n            int R = getId(y);\n\n            int startsBeforeR = bitStart.query(R);\n            int endsBeforeL   = bitEnd.query(L - 1);\n\n            cout << startsBeforeR - endsBeforeL << \"\\n\";\n        }\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Dynamic interval overlap counting without interval trees or lazy segtrees",
        "Separating two-sided interval inequalities (start <= R && end >= L) into two 1D prefix counts",
        "Offline compression + history vector for indexed deletion"
      ],
      "cfProblems": [
        {
          "name": "Boring Segments",
          "code": "1555E",
          "note": "Interval coverage optimization via sorting, two pointers, and Segment Tree.",
          "url": "https://codeforces.com/problemset/problem/1555/E"
        },
        {
          "name": "Maximum Crossings (Hard Version)",
          "code": "1676H2",
          "note": "Counting intersecting segments using Fenwick Trees.",
          "url": "https://codeforces.com/problemset/problem/1676/H2"
        }
      ]
    },
    {
      "id": "fenwick-tree-101",
      "folder": "Fenwick Tree",
      "title": "Fenwick Tree (Binary Indexed Tree) 101",
      "sourceFile": "Fenwick Tree/Fenwick Tree 101.pdf",
      "kind": "technique",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "data-structures",
        "fenwick-tree",
        "bit",
        "prefix-sums",
        "lsb"
      ],
      "summary": "Stores partial aggregates of power-of-two blocks ending at each 1-based index i with block size LSB(i) = i & (-i), supporting O(log N) point updates, O(log N) prefix/range queries via backward block walking, and O(N) bottom-up construction.",
      "sections": [
        {
          "heading": "Blocks, Powers of Two & Lowest Set Bit (LSB)",
          "bullets": [
            "Instead of storing every prefix sum(1..k), bit[i] stores the aggregate of a power-of-two block ending at i whose length is the largest power of two dividing i.",
            "These checkpoints combine cleanly to form any prefix in O(log N) blocks."
          ],
          "formula": "LSB(x) = x & (-x);  bit[i] covers [i - LSB(i) + 1 .. i]",
          "diagramNote": "Binary block hierarchy for indices 1..16 (1..10000_2): odd indices (LSB=1) cover [i..i]; multiples of 2 cover length-2 blocks ([1..2], [5..6], [9..10], [13..14]); multiples of 4 cover length-4 ([1..4], [9..12]); 8 covers [1..8]; 16 covers [1..16]."
        },
        {
          "heading": "Querying (Walking Backward) & Updating (Propagating Forward)",
          "bullets": [
            "Prefix Query(idx): take block bit[idx], jump backward by its length (idx -= idx & (-idx)), repeat while idx > 0. Example sum(1,7): bit[7] [7..7] -> bit[6] [5..6] -> bit[4] [1..4].",
            "Point Update(idx, delta): visit every block containing idx by jumping to the next parent block (idx += idx & (-idx)) while idx <= n. Example update(3): bit[3] -> bit[4] -> bit[8] -> 16 (stop).",
            "Each step halves remaining range (query) or doubles block size (update) -> O(log N) steps."
          ],
          "formula": "rangeQuery(l, r) = query(r) - query(l - 1)"
        },
        {
          "heading": "Building: Simple O(N log N) vs Fast O(N)",
          "bullets": [
            "Option 1 (Simple, O(N log N)): call fenwick.update(i, A[i]) for i = 1..n.",
            "Option 2 (Fast Build, O(N)): add A[i] to bit[i], then push bit[i] into its immediate parent j = i + (i & -i) if j <= n."
          ]
        }
      ],
      "pitfalls": [
        "Fenwick Trees require 1-based indexing (1..n); calling update(0, delta) loops forever because 0 + (0 & 0) == 0.",
        "Range query `query(r) - query(l - 1)` requires an invertible operation (+ or ^); cannot directly answer arbitrary-range min/max.",
        "Using `int` instead of `long long` overflows prefix sums when elements are up to 10^9.",
        "Calling `rangeQuery(l, r)` with `l > r` returns a spurious negative value unless guarded with `if (l > r) return 0;`."
      ],
      "complexity": {
        "time": "O(N) fast build (or O(N log N)), O(log N) per update and query",
        "space": "O(N) (n + 1 elements)"
      },
      "code": {
        "lang": "cpp",
        "title": "Complete 1-Indexed Fenwick Tree Struct",
        "snippet": "struct Fenwick {\n    int n;\n    vector<long long> bit;\n\n    Fenwick(int n) {\n        this->n = n;\n        bit.assign(n + 1, 0);\n    }\n\n    void update(int idx, long long delta) {\n        while (idx <= n) {\n            bit[idx] += delta;\n            idx += idx & (-idx);\n        }\n    }\n\n    long long query(int idx) {\n        long long sum = 0;\n        while (idx > 0) {\n            sum += bit[idx];\n            idx -= idx & (-idx);\n        }\n        return sum;\n    }\n\n    long long rangeQuery(int l, int r) {\n        return query(r) - query(l - 1);\n    }\n};"
      },
      "additionalCodes": [
        {
          "title": "Option 2: O(N) Linear-Time Fenwick Build",
          "snippet": "for (int i = 1; i <= n; i++) {\n    bit[i] += A[i];\n\n    int j = i + (i & -i);\n    if (j <= n) {\n        bit[j] += bit[i];\n    }\n}"
        }
      ],
      "applications": [
        "Point updates and prefix/range sum or XOR queries with tiny constant factor",
        "Counting array inversions in O(N log N)",
        "Range updates + point queries via difference array (CSES 1651)",
        "Binary lifting on BIT for O(log N) k-th order statistic in multisets"
      ],
      "cfProblems": [
        {
          "name": "Multiset",
          "code": "1354D",
          "note": "Binary lifting directly over a frequency Fenwick Tree in O(log N) per query.",
          "url": "https://codeforces.com/problemset/problem/1354/D"
        },
        {
          "name": "Maximum Crossings (Hard Version)",
          "code": "1676H2",
          "note": "Sweep-line inversion counting via Fenwick Tree.",
          "url": "https://codeforces.com/problemset/problem/1676/H2"
        },
        {
          "name": "Little Girl and Maximum Sum",
          "code": "276C",
          "note": "Range-add frequency accumulation using difference arrays / BIT.",
          "url": "https://codeforces.com/problemset/problem/276/C"
        }
      ]
    },
    {
      "id": "range-update-queries",
      "folder": "Fenwick Tree",
      "title": "Range Update Queries (Difference Array + Fenwick Tree)",
      "sourceFile": "Fenwick Tree/Range Update Queries.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1651",
      "rating": null,
      "tags": [
        "fenwick-tree",
        "difference-array",
        "range-update",
        "point-query",
        "cses"
      ],
      "summary": "Solves CSES 1651 (range increment [a, b] by u, point query at k) by storing a difference array D inside a standard Fenwick Tree, converting every range update into two point updates and every point query into a prefix sum.",
      "sections": [
        {
          "heading": "Problem Statement & Duality Insight",
          "bullets": [
            "Constraints: 1 <= n, q <= 2*10^5, 1 <= x_i, u <= 10^9. Operations: `1 a b u` (add u to A[a..b]) and `2 k` (print A[k]).",
            "Standard BIT supports point update + prefix query, which looks opposite to range update + point query.",
            "Key trick: instead of changing the data structure, change what it represents — store the difference array D."
          ]
        },
        {
          "heading": "Difference Array Mechanics",
          "bullets": [
            "Define D[1] = A[1] and D[i] = A[i] - A[i - 1] for i > 1; then A[k] is simply the prefix sum D[1] + ... + D[k].",
            "Adding u to A[a..b] only modifies two entries of D: D[a] += u and D[b + 1] -= u (if b + 1 <= n).",
            "Initialization: fw.update(1, A[1]); for i = 2..n: fw.update(i, A[i] - A[i - 1]).",
            "Query Type 1 (`1 a b u`): fw.update(a, +u); if (b + 1 <= n) fw.update(b + 1, -u).",
            "Query Type 2 (`2 k`): answer = fw.query(k)."
          ],
          "formula": "D[1] = A[1], D[i] = A[i] - A[i - 1];  A[k] = sum_{i=1..k} D[i]"
        }
      ],
      "pitfalls": [
        "Omitting `if (b + 1 <= n)` check when decrementing at `b + 1` (not fatal for `while (idx <= n)`, but cleaner and essential for fixed structures).",
        "Inserting A[i] instead of A[i] - A[i - 1] into the BIT at initialization corrupts all point queries.",
        "Using 32-bit `int` instead of `long long` overflows when cumulative increments reach ~2 * 10^14."
      ],
      "complexity": {
        "time": "O(N log N) initialization, O(log N) per range update or point query",
        "space": "O(N)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1651: Range Update Queries (Difference Array + BIT)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Fenwick {\n    int n;\n    vector<long long> bit;\n\n    Fenwick(int n) : n(n), bit(n + 1, 0) {}\n\n    void update(int idx, long long val) {\n        while (idx <= n) {\n            bit[idx] += val;\n            idx += idx & -idx;\n        }\n    }\n\n    long long query(int idx) {\n        long long sum = 0;\n        while (idx > 0) {\n            sum += bit[idx];\n            idx -= idx & -idx;\n        }\n        return sum;\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, q;\n    cin >> n >> q;\n\n    Fenwick fw(n);\n\n    vector<long long> A(n + 1);\n    for (int i = 1; i <= n; i++) {\n        cin >> A[i];\n    }\n\n    // Build difference array in Fenwick Tree\n    fw.update(1, A[1]);\n    for (int i = 2; i <= n; i++) {\n        fw.update(i, A[i] - A[i - 1]);\n    }\n\n    while (q--) {\n        int type;\n        cin >> type;\n\n        if (type == 1) {\n            int a, b;\n            long long u;\n            cin >> a >> b >> u;\n            fw.update(a, u);\n            if (b + 1 <= n) {\n                fw.update(b + 1, -u);\n            }\n        } else {\n            int k;\n            cin >> k;\n            cout << fw.query(k) << \"\\n\";\n        }\n    }\n}"
      },
      "applications": [
        "Lightweight alternative to Lazy Segment Tree for range-add + point-query",
        "Extending to 2D Fenwick Tree for submatrix-add + cell-query",
        "Subtree range-add + node point-query on Euler Tour Type 1"
      ],
      "cfProblems": [
        {
          "name": "Little Girl and Maximum Sum",
          "code": "276C",
          "note": "Offline difference array / frequency reconstruction over range queries.",
          "url": "https://codeforces.com/problemset/problem/276/C"
        },
        {
          "name": "Propagating tree",
          "code": "383C",
          "note": "Subtree range updates transformed via Euler Tour + parity difference BITs.",
          "url": "https://codeforces.com/problemset/problem/383/C"
        }
      ]
    },
    {
      "id": "salary-queries",
      "folder": "Fenwick Tree",
      "title": "Salary Queries (Offline Coordinate Compression + BIT)",
      "sourceFile": "Fenwick Tree/Salary Queries.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1144",
      "rating": null,
      "tags": [
        "fenwick-tree",
        "coordinate-compression",
        "offline-queries",
        "frequency",
        "cses"
      ],
      "summary": "Solves CSES 1144 (salary updates ! k x and value-range counts ? a b up to 10^9) by collecting all initial, updated, and queried values offline, compressing them into dense ranks [1..M], and tracking salary frequencies in a Fenwick Tree.",
      "sections": [
        {
          "heading": "Problem Statement & Value-vs-Index Shift",
          "bullets": [
            "Constraints: 1 <= n, q <= 2*10^5, 1 <= p_i, x, a, b <= 10^9. Queries: `! k x` (set employee k's salary to x) and `? a b` (count employees with salary in [a, b]).",
            "Key observation: we are querying counts in a value range [a, b], not array indices.",
            "A direct freq[salary] array fails because salary <= 10^9 explodes memory while BIT needs dense indices."
          ]
        },
        {
          "heading": "Offline Coordinate Compression & Frequency BIT",
          "bullets": [
            "Only relative ordering matters: collect all initial p[i], all update values x, and all query endpoints a, b into `values`.",
            "Sort, deduplicate (`unique` + `erase`), and map each number to dense 1-based rank in [1..M] (example [3,7,2,2,5] -> [2,3,5,7] -> 2->1, 3->2, 5->3, 7->4).",
            "BIT stores frequency of each compressed salary: update `! k x` decrements old rank (`-1`), updates `p[k-1] = x`, increments new rank (`+1`); query `? a b` returns `fw.rangeQuery(getId(a), getId(b))`."
          ],
          "formula": "getId(x) = (lower_bound(values.begin(), values.end(), x) - values.begin()) + 1"
        }
      ],
      "pitfalls": [
        "Compressing only initial salaries without adding update values `x` and query endpoints `a, b` causes `getId` lookups to fail or shift bounds.",
        "Source PDF code omitted `[&]` capture on `auto getId = (int x)` — fixed to `auto getId = [&](int x)` so `values` is captured.",
        "If query bounds `a, b` are NOT included in compression, `left` needs `lower_bound` while `right` needs `upper_bound - 1` plus an `if (left > right) 0` guard.",
        "Remember employee index `k` is 1-based in input; convert to `k - 1` for 0-based `p`."
      ],
      "complexity": {
        "time": "O((N + Q) log(N + Q))",
        "space": "O(N + Q) (at most N + 2Q unique compressed coordinates)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1144: Salary Queries (Offline Compression + BIT)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Fenwick {\n    int n;\n    vector<int> bit;\n\n    Fenwick(int n) : n(n), bit(n + 1, 0) {}\n\n    void update(int idx, int delta) {\n        while (idx <= n) {\n            bit[idx] += delta;\n            idx += idx & -idx;\n        }\n    }\n\n    int query(int idx) {\n        int sum = 0;\n        while (idx > 0) {\n            sum += bit[idx];\n            idx -= idx & -idx;\n        }\n        return sum;\n    }\n\n    int rangeQuery(int l, int r) {\n        return query(r) - query(l - 1);\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, q;\n    cin >> n >> q;\n\n    vector<int> p(n);\n    for (int i = 0; i < n; i++) {\n        cin >> p[i];\n    }\n\n    vector<tuple<char, int, int>> queries;\n    vector<int> values;\n\n    // Initial salaries\n    for (int x : p) values.push_back(x);\n\n    for (int i = 0; i < q; i++) {\n        char type;\n        cin >> type;\n        if (type == '!') {\n            int k, x;\n            cin >> k >> x;\n            queries.emplace_back(type, k - 1, x);\n            values.push_back(x);\n        } else {\n            int a, b;\n            cin >> a >> b;\n            queries.emplace_back(type, a, b);\n            values.push_back(a);\n            values.push_back(b);\n        }\n    }\n\n    // Coordinate compression\n    sort(values.begin(), values.end());\n    values.erase(unique(values.begin(), values.end()), values.end());\n\n    auto getId = [&](int x) {\n        return lower_bound(values.begin(), values.end(), x) - values.begin() + 1;\n    };\n\n    Fenwick fw(values.size());\n\n    // Initialize frequencies\n    for (int i = 0; i < n; i++) {\n        fw.update(getId(p[i]), 1);\n    }\n\n    // Process queries\n    for (auto &[type, x, y] : queries) {\n        if (type == '!') {\n            // remove old salary\n            fw.update(getId(p[x]), -1);\n            // add new salary\n            p[x] = y;\n            fw.update(getId(p[x]), +1);\n        } else {\n            int left = getId(x);\n            int right = getId(y);\n            cout << fw.rangeQuery(left, right) << \"\\n\";\n        }\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Dynamic value-range frequency counting over large domains (10^9+)",
        "Offline coordinate compression pattern for BIT / Segment Tree",
        "Dynamic multiset rank queries (k-th element / count in [a, b])"
      ],
      "cfProblems": [
        {
          "name": "Multiset",
          "code": "1354D",
          "note": "Maintains dynamic frequencies in a Fenwick Tree for order-statistic queries.",
          "url": "https://codeforces.com/problemset/problem/1354/D"
        },
        {
          "name": "Maximum Crossings (Hard Version)",
          "code": "1676H2",
          "note": "Maintains active endpoint frequencies in a Fenwick Tree.",
          "url": "https://codeforces.com/problemset/problem/1676/H2"
        }
      ]
    },
    {
      "id": "segment-tree-001",
      "folder": "Segment Tree",
      "title": "Segment Tree Fundamentals (Sum & Minimum)",
      "sourceFile": "Segment Tree/Segment Tree 001.pdf",
      "kind": "technique",
      "platform": "Codeforces EDU",
      "problemCode": null,
      "rating": null,
      "tags": [
        "data-structures",
        "segment-tree",
        "range-query",
        "point-update",
        "rmq",
        "cf-edu"
      ],
      "summary": "Covers Segment Tree fundamentals using a 0-indexed 1D array of size 4N (children 2*idx+1 and 2*idx+2), recursive build/update/query with the 3 overlap cases (No Overlap, Complete Overlap, Partial Overlap), and full C++ templates for Range Sum and Range Minimum (CF EDU Step 1A & 1B).",
      "sections": [
        {
          "heading": "Core Idea & 4N Array Representation",
          "bullets": [
            "Sports tournament analogy: leaves store original array elements; each internal node merges its two halves [l, mid] and [mid+1, r]; root 0 represents [0, n-1].",
            "Stored as a 0-indexed binary-heap-style 1D array: left child = 2*idx + 1, right child = 2*idx + 2.",
            "4N Sizing: allocate 4 * n elements because when n is not a power of 2, the tree is not perfectly balanced and recursive indices can exceed 2n."
          ],
          "formula": "left = 2 * idx + 1,  right = 2 * idx + 2,  mid = (l + r) / 2,  tree.resize(4 * n)",
          "diagramNote": "Two diagrams: (1) 8-element sum tree over [2,5,7,1,2,3,8,1] -> [7,8,5,9] -> [15,14] -> 29; (2) 7-node binary tree {a..g} mapped onto 0-indexed flat array indices [0..6]."
        },
        {
          "heading": "Build, Query (3 Overlap Cases) & Update",
          "bullets": [
            "build(idx, l, r): if l == r set tree[idx] = arr[l]; else build both children and merge.",
            "query(idx, l, r, ql, qr) — 3 Overlap Cases: (1) No Overlap (r < ql || l > qr) -> return identity (0 for Sum, +INF for Min); (2) Complete Overlap (ql <= l && r <= qr) -> return tree[idx]; (3) Partial Overlap -> recurse on both children and merge.",
            "update(idx, l, r, pos, val): descend to leaf (pos <= mid -> left, else right), assign arr[l] = tree[idx] = val, and recalculate ancestors on the way back up."
          ]
        },
        {
          "heading": "Complexity Table",
          "bullets": [
            "Build visits ~2n nodes linearly; queries split along at most two paths (~4 log n nodes); point updates visit one root-to-leaf path (~2 log n nodes)."
          ],
          "table": {
            "headers": [
              "Operation",
              "Time Complexity",
              "Explanation"
            ],
            "rows": [
              [
                "Build",
                "O(n)",
                "Visits all ~2n nodes once."
              ],
              [
                "Query",
                "O(log n)",
                "Visits at most 4 * log n nodes by only going down two paths in the tree."
              ],
              [
                "Update",
                "O(log n)",
                "Visits log n nodes to find the leaf and log n nodes to update ancestors. Total ~2 * log n nodes."
              ],
              [
                "Space",
                "O(n)",
                "Storage for the original array and the segment tree array (4n elements)."
              ]
            ]
          }
        },
        {
          "heading": "Generalizing Sum to Min (or Max)",
          "bullets": [
            "To switch from Sum (CF EDU Step 1A) to Minimum (CF EDU Step 1B), change only two places: merge (`+` -> `min`) and No-Overlap identity (`0` -> `+INF` / `LLONG_MAX`). (Max analogously uses `max` and `-INF`.)",
            "Both CF EDU drivers accept half-open query ranges [l, r) and convert to inclusive [l, r - 1]."
          ]
        }
      ],
      "pitfalls": [
        "Allocating 2 * n instead of 4 * n nodes causes out-of-bounds access when n is not a power of 2.",
        "Returning 0 on No Overlap in a Minimum Segment Tree corrupts answers whenever array elements are positive; always return the true identity (+INF).",
        "Source PDF's Part B (Minimum) declared `int query(...)` returning `INT_MAX` inside a `long long` class; widened to `ll query(...)` returning `LLONG_MAX` here to prevent 32-bit truncation.",
        "Passing half-open [l, r) bounds directly without subtracting 1 from r queries one element too far."
      ],
      "complexity": {
        "time": "O(N) build, O(log N) per query and point update",
        "space": "O(N) (4N tree array)"
      },
      "code": {
        "lang": "cpp",
        "title": "A. Segment Tree for the Sum (Codeforces EDU Step 1A)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\n\nclass SegmentTree {\nprivate:\n    vector<ll> tree;\n    vector<ll> arr;\n    int n;\n\n    void build(int idx, int l, int r) {\n        if (l == r) {\n            tree[idx] = arr[l];\n            return;\n        }\n        int mid = (l + r) / 2;\n        build(2*idx+1, l, mid);\n        build(2*idx+2, mid+1, r);\n        tree[idx] = tree[2*idx+1] + tree[2*idx+2];\n    }\n\n    ll query(int idx, int l, int r, int ql, int qr) {\n        if (ql > r || qr < l) return 0;\n        if (ql <= l && r <= qr) return tree[idx];\n\n        int mid = (l + r) / 2;\n        ll leftRes = query(2*idx+1, l, mid, ql, qr);\n        ll rightRes = query(2*idx+2, mid+1, r, ql, qr);\n\n        return leftRes + rightRes;\n    }\n\n    void update(int idx, int l, int r, int pos, ll val) {\n        if (l == r) {\n            arr[l] = val;\n            tree[idx] = val;\n            return;\n        }\n        int mid = (l + r) / 2;\n        if (pos <= mid) update(2*idx+1, l, mid, pos, val);\n        else update(2*idx+2, mid+1, r, pos, val);\n        tree[idx] = tree[2*idx+1] + tree[2*idx+2];\n    }\n\npublic:\n    SegmentTree(const vector<ll>& input) {\n        arr = input;\n        n = arr.size();\n        tree.resize(4 * n);\n        build(0, 0, n-1);\n    }\n\n    ll getSum(int l, int r) {\n        return query(0, 0, n-1, l, r);\n    }\n\n    void setValue(int pos, ll val) {\n        update(0, 0, n-1, pos, val);\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n,m;\n    cin >> n >> m;\n\n    vector<ll> arr(n);\n    for(int i=0; i<n; ++i) cin >> arr[i];\n\n    SegmentTree st(arr);\n\n    for(int j=0; j<m; ++j) {\n        int t;\n        cin >> t;\n\n        if(t == 1) {\n            int i;\n            ll v;\n            cin >> i >> v;\n            st.setValue(i, v);\n        } else {\n            int l,r;\n            cin >> l >> r;\n            cout << st.getSum(l, r-1) << \"\\n\";\n        }\n    }\n\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "title": "B. Segment Tree for the Minimum (Codeforces EDU Step 1B)",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\n\nclass SegmentTree {\nprivate:\n    vector<ll> tree;\n    vector<ll> arr;\n    int n;\n\n    void build(int idx, int l, int r) {\n        if (l == r) {\n            tree[idx] = arr[l];\n            return;\n        }\n        int mid = (l + r) / 2;\n        build(2*idx+1, l, mid);\n        build(2*idx+2, mid+1, r);\n        tree[idx] = min(tree[2*idx+1], tree[2*idx+2]);\n    }\n\n    ll query(int idx, int l, int r, int ql, int qr) {\n        if (ql > r || qr < l) return LLONG_MAX;\n        if (ql <= l && r <= qr) return tree[idx];\n\n        int mid = (l + r) / 2;\n        ll leftRes = query(2*idx+1, l, mid, ql, qr);\n        ll rightRes = query(2*idx+2, mid+1, r, ql, qr);\n\n        return min(leftRes, rightRes);\n    }\n\n    void update(int idx, int l, int r, int pos, ll val) {\n        if (l == r) {\n            arr[l] = val;\n            tree[idx] = val;\n            return;\n        }\n        int mid = (l + r) / 2;\n        if (pos <= mid) update(2*idx+1, l, mid, pos, val);\n        else update(2*idx+2, mid+1, r, pos, val);\n        tree[idx] = min(tree[2*idx+1], tree[2*idx+2]);\n    }\n\npublic:\n    SegmentTree(const vector<ll>& input) {\n        arr = input;\n        n = arr.size();\n        tree.resize(4 * n);\n        build(0, 0, n-1);\n    }\n\n    ll getMin(int l, int r) {\n        return query(0, 0, n-1, l, r);\n    }\n\n    void setValue(int pos, ll val) {\n        update(0, 0, n-1, pos, val);\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n,m;\n    cin >> n >> m;\n\n    vector<ll> arr(n);\n    for(int i=0; i<n; ++i) cin >> arr[i];\n\n    SegmentTree st(arr);\n\n    for(int j=0; j<m; ++j) {\n        int t;\n        cin >> t;\n\n        if(t == 1) {\n            int i;\n            ll v;\n            cin >> i >> v;\n            st.setValue(i, v);\n        } else {\n            int l,r;\n            cin >> l >> r;\n            cout << st.getMin(l, r-1) << \"\\n\";\n        }\n    }\n\n    return 0;\n}"
        }
      ],
      "applications": [
        "Non-invertible associative range queries (min, max, gcd, max-subarray-sum, matrix product)",
        "Custom monoid nodes tracking multiple aggregates (e.g., min value + frequency count)",
        "Segment tree walking (descending in O(log N) for first index >= x or k-th 1)",
        "Foundation for Lazy Propagation (range updates + range queries)"
      ],
      "cfProblems": [
        {
          "name": "Xenia and Bit Operations",
          "code": "339D",
          "note": "Segment tree alternating OR and XOR merge operations across tree levels.",
          "url": "https://codeforces.com/problemset/problem/339/D"
        },
        {
          "name": "Sereja and Brackets",
          "code": "380C",
          "note": "Custom Segment Tree node merging (matched, open, close) bracket counts.",
          "url": "https://codeforces.com/problemset/problem/380/C"
        },
        {
          "name": "Circular RMQ",
          "code": "52C",
          "note": "Range minimum with range increment (Lazy Segment Tree) over circular array.",
          "url": "https://codeforces.com/problemset/problem/52/C"
        }
      ]
    },
    {
      "id": "maths-binary-exponentiation",
      "folder": "Maths",
      "title": "Binary Exponentiation",
      "sourceFile": "Maths/Binary Exponentiation.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "binary-exponentiation",
        "fast-power",
        "modular-arithmetic",
        "divide-and-conquer",
        "math"
      ],
      "summary": "Computes a^n (and a^n mod m) in O(log n) multiplications instead of O(n) by decomposing the exponent in binary and repeatedly squaring the base.",
      "sections": [
        {
          "heading": "Core Intuition & Binary Decomposition",
          "bullets": [
            "Naive repeated multiplication takes O(n) operations, which times out when n reaches 10^9 (e.g., 3^13, 5^1000000, 2^10^9).",
            "Write the exponent n in binary and use a^(b+c) = a^b * a^c to multiply only powers corresponding to 1-bits.",
            "Example: 13 = 1101_2 = 8 + 4 + 1, so a^13 = a^8 * a^4 * a^1.",
            "Mental rule: square the base for each bit of the exponent, and multiply into the answer only when the current bit is 1."
          ],
          "formula": "13 = 1101_2 = 1\\cdot 8 + 1\\cdot 4 + 0\\cdot 2 + 1\\cdot 1 \\implies a^{13} = a^8 \\cdot a^4 \\cdot a^1"
        },
        {
          "heading": "Recursive Halving Rules & Recurrence",
          "bullets": [
            "Even exponent: compute a^(n/2) once and square it (e.g., a^10 = a^5 * a^5).",
            "Odd exponent: peel off one factor of a so n - 1 is even (e.g., a^13 = a * a^12 = a * (a^6)^2).",
            "Each step halves the remaining exponent: T(n) = T(n/2) + O(1) = O(log n)."
          ],
          "formula": "a^n = \\begin{cases} 1, & n = 0 \\\\ (a^{n/2})^2, & n \\text{ even} \\\\ a \\cdot (a^{(n-1)/2})^2, & n \\text{ odd} \\end{cases}"
        },
        {
          "heading": "Modular Fast Exponentiation",
          "bullets": [
            "Reduce base a %= mod initially and take % mod after every multiplication to prevent integer overflow.",
            "Iterative bitwise implementation (n & 1, n >>= 1) is preferred in contests because it uses O(1) stack space."
          ],
          "formula": "a^n \\bmod m"
        }
      ],
      "pitfalls": [
        "Always initialize result = 1 (and note result %= mod if mod == 1 so 0 is returned instead of 1).",
        "Take a %= mod before entering the loop; otherwise the first a * a or result * a can overflow signed 64-bit long long.",
        "If mod > 3e9, (a * a) % mod still overflows 64-bit long long; cast to __int128 for multiplication.",
        "Iterative binary exponentiation assumes n >= 0."
      ],
      "complexity": {
        "time": "O(log n)",
        "space": "O(1) iterative, O(log n) recursive call stack"
      },
      "code": {
        "lang": "cpp",
        "title": "Modular Fast Exponentiation (Iterative)",
        "snippet": "long long modpow(long long a, long long n, long long mod) {\n    long long result = 1;\n    a %= mod;\n\n    while (n > 0) {\n        if (n & 1)\n            result = (result * a) % mod;\n        a = (a * a) % mod;\n        n >>= 1;\n    }\n    return result;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Recursive Binary Exponentiation",
          "snippet": "long long binpow_rec(long long a, long long n) {\n    if (n == 0) return 1;        // base case\n    long long half = binpow_rec(a, n / 2);\n\n    if (n % 2 == 0)\n        return half * half;      // even power\n    else\n        return half * half * a;  // odd power\n}"
        },
        {
          "lang": "cpp",
          "title": "Iterative Binary Exponentiation (Unmodulo)",
          "snippet": "long long binpow_iter(long long a, long long n) {\n    long long result = 1;\n    while (n > 0) {\n        if (n & 1)               // if current bit is 1\n            result *= a;\n        a *= a;                  // square base\n        n >>= 1;                 // divide exponent by 2\n    }\n    return result;\n}"
        }
      ],
      "applications": [
        "Modular multiplicative inverse via Fermat's Little Theorem: a^(p-2) mod p",
        "Matrix exponentiation for linear recurrences and fixed-length graph paths",
        "Precomputing factorial inverses and fast geometric series sums"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-combinatorics",
      "folder": "Maths",
      "title": "Combinatorics & Binomial Coefficients",
      "sourceFile": "Maths/Combinatorics.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "combinatorics",
        "permutations",
        "combinations",
        "binomial-coefficients",
        "pascals-triangle",
        "math"
      ],
      "summary": "Covers foundational Sum/Product counting rules, permutations vs combinations, Binomial Theorem, Pascal's Triangle DP for n <= 2000, and O(N + log MOD) factorial/invfact precomputation for O(1) nCr queries.",
      "sections": [
        {
          "heading": "Fundamental Counting Principles",
          "bullets": [
            "Product Rule (Multiplication): Independent steps with A and B ways yield A * B total ways. Keywords: 'choose independently', 'for each position', 'for each step'. Examples: 3-digit strings (10^3), binary strings of length n (2^n; for n=100000, answer is 2^100000).",
            "Sum Rule (Addition): Mutually exclusive methods with A and B ways yield A + B total ways ('either method 1 or method 2, never both'). Example: choose even from {2,4,6} OR odd from {1,3} => 3 + 2 = 5."
          ],
          "formula": "\\text{Product Rule: } A \\times B, \\qquad \\text{Sum Rule: } A + B"
        },
        {
          "heading": "Permutations & Combinations",
          "bullets": [
            "Permutation: ordered arrangement where swapping elements changes the outcome (ABC != BAC; {A,B,C} has 3! = 6 arrangements). Total arrangements of n distinct items: n! = n * (n-1) * ... * 1.",
            "r-Permutations P(n, r) = n * (n-1) * ... * (n-r+1) = n! / (n-r)! (used for rankings/positions; e.g., gold/silver/bronze among 10 players = 10 * 9 * 8).",
            "Combination C(n, r) = (n choose r): unordered selection ({A,B} = {B,A}). Each combination is counted r! times in P(n, r), so C(n, r) = P(n, r) / r! = n! / (r!(n-r)!)."
          ],
          "formula": "P(n, r) = \\frac{n!}{(n - r)!}, \\qquad \\binom{n}{r} = C(n, r) = \\frac{n!}{r!(n - r)!}"
        },
        {
          "heading": "Binomial Properties, Identities & Theorem",
          "bullets": [
            "Symmetry: C(n, r) = C(n, n - r) (choosing r to include equals choosing n - r to exclude); compute min(r, n - r) to save time and reduce overflow.",
            "Boundaries: C(n, 0) = 1 and C(n, n) = 1.",
            "Pascal's Identity: C(n, r) = C(n-1, r) + C(n-1, r-1) (fix element x: either exclude x -> C(n-1, r), or include x -> C(n-1, r-1)).",
            "Binomial Theorem: (a+b)^n = sum_{r=0}^n C(n,r) a^(n-r) b^r (choose r positions for b, remaining n-r are a; e.g., (a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 with coefficients 1, 3, 3, 1).",
            "Pascal's Triangle rows 0..5: [1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1], [1,5,10,10,5,1]."
          ],
          "formula": "\\binom{n}{r} = \\binom{n}{n-r}, \\qquad \\binom{n}{r} = \\binom{n-1}{r} + \\binom{n-1}{r-1}, \\qquad (a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r"
        },
        {
          "heading": "Computing nCr in Competitive Programming",
          "bullets": [
            "Direct n! / (r!(n-r)!) overflows 64-bit integers even for small n (e.g., 21! > 2^63).",
            "Method 1 (Pascal DP, n <= 2000): C[n][r] = C[n-1][r] + C[n-1][r-1] in O(N^2) time/space; requires NO modular inverse (works for composite mod).",
            "Method 2 (Factorials + Fermat Inverse, n up to 10^6 or 10^7, prime mod p = 10^9+7): precompute fact[0..MAXN], set invfact[MAXN] = modpow(fact[MAXN], MOD-2), then compute invfact[i-1] = invfact[i] * i % MOD backward in O(MAXN) total.",
            "Query C(n, r) = fact[n] * invfact[r] % MOD * invfact[n-r] % MOD in O(1), returning 0 when r < 0 or r > n."
          ],
          "formula": "\\binom{n}{r} \\equiv \\text{fact}[n] \\cdot \\text{invfact}[r] \\cdot \\text{invfact}[n-r] \\pmod{p}, \\qquad \\text{invfact}[i-1] = \\text{invfact}[i] \\cdot i \\bmod p"
        }
      ],
      "pitfalls": [
        "Always guard if (r < 0 || r > n) return 0; inside nCr(n, r) to avoid out-of-bounds access on invfact[n - r].",
        "Multiply step-by-step with % MOD: fact[n] * invfact[r] % MOD * invfact[n-r] % MOD; multiplying all three before % MOD overflows 64-bit long long.",
        "Do not compute modpow(fact[i], MOD - 2) inside the precomputation loop if MAXN = 10^6..10^7 (takes O(MAXN log MOD)); compute modpow once at MAXN and sweep down in O(MAXN).",
        "Fermat inverse precomputation requires MOD to be prime and MAXN < MOD."
      ],
      "complexity": {
        "time": "O(MAXN + log MOD) precompute, O(1) per nCr query; Pascal DP is O(N^2)",
        "space": "O(MAXN) for factorials; O(N^2) for Pascal DP"
      },
      "code": {
        "lang": "cpp",
        "title": "Precomputed Factorials & O(1) nCr Modulo 10^9+7",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\nstatic const int MAXN = 1000000;\n\nlong long fact[MAXN + 1];\nlong long invfact[MAXN + 1];\n\nlong long modpow(long long a, long long b) {\n    long long res = 1;\n    while (b > 0) {\n        if (b & 1) res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid precompute() {\n    fact[0] = 1;\n    for (int i = 1; i <= MAXN; i++) {\n        fact[i] = fact[i - 1] * i % MOD;\n    }\n\n    // Fermat inverse of fact[MAXN]\n    invfact[MAXN] = modpow(fact[MAXN], MOD - 2);\n\n    for (int i = MAXN; i > 0; i--) {\n        invfact[i - 1] = invfact[i] * i % MOD;\n    }\n}\n\nlong long nCr(int n, int r) {\n    if (r < 0 || r > n) return 0;\n    return fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;\n}\n\nint main() {\n    precompute();\n\n    cout << nCr(5, 2) << endl; // 10\n    cout << nCr(1000000, 500000) << endl;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Building Pascal's Triangle (Basic DP, n <= 2000)",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int N = 10;\n    vector<vector<long long>> C(N + 1, vector<long long>(N + 1, 0));\n\n    for (int n = 0; n <= N; n++) {\n        C[n][0] = C[n][n] = 1; // boundary cases\n        for (int r = 1; r < n; r++) {\n            C[n][r] = C[n - 1][r] + C[n - 1][r - 1];\n        }\n    }\n\n    // Example: print C(5,2)\n    cout << C[5][2] << endl; // 10\n}"
        }
      ],
      "applications": [
        "Grid paths, subset/string counting, and Stars and Bars",
        "Counting DP transitions and probability calculations"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-divisors",
      "folder": "Maths",
      "title": "Divisors (Count, Sum & Sieve Precomputation)",
      "sourceFile": "Maths/Divisors.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "divisors",
        "number-theory",
        "prime-factorization",
        "sieve",
        "sqrt-enumeration",
        "math"
      ],
      "summary": "Covers divisor definitions, O(sqrt(n)) divisor enumeration via (i, n/i) pairing, prime-factorization formulas for count tau(n) and sum sigma(n), O(N log N) sieve precomputation, and CSES Counting Divisors.",
      "sections": [
        {
          "heading": "Divisors & O(sqrt(n)) Enumeration",
          "bullets": [
            "a divides b (a | b) if b / a leaves no remainder; otherwise a !| b (e.g., factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24; 4 | 24, 5 !| 24).",
            "Brute force loop 1..n takes O(n) (only viable for n <= 10^6, too slow for n <= 10^12).",
            "Key pairing property: if d | n, then (n/d) | n, and at least one of (d, n/d) is <= sqrt(n).",
            "Loop i from 1 while i * i <= n: push i and (if i != n / i) push n / i. Runs in O(sqrt(n)), standard up to n <= 10^12."
          ]
        },
        {
          "heading": "Count tau(n) & Sum sigma(n) via Prime Factorization",
          "bullets": [
            "Given n = p_1^(a_1) * p_2^(a_2) * ... * p_k^(a_k), each prime exponent in a divisor has (a_i + 1) choices (0 to a_i).",
            "Number of divisors: tau(n) = prod_{i=1}^k (a_i + 1). Example: 84 = 2^2 * 3^1 * 7^1 => tau(84) = (2+1)(1+1)(1+1) = 12 divisors (1,2,3,4,6,7,12,14,21,28,42,84).",
            "Sum of divisors (geometric series per prime): sigma(n) = prod_{i=1}^k (1 + p_i + ... + p_i^(a_i)) = prod_{i=1}^k (p_i^(a_i+1) - 1) / (p_i - 1).",
            "Example: sigma(84) = (2^3 - 1)/(2 - 1) * (3^2 - 1)/(3 - 1) * (7^2 - 1)/(7 - 1) = 7 * 4 * 8 = 224."
          ],
          "formula": "\\tau(n) = \\prod_{i=1}^k (\\alpha_i + 1), \\qquad \\sigma(n) = \\prod_{i=1}^k \\frac{p_i^{\\alpha_i + 1} - 1}{p_i - 1}"
        },
        {
          "heading": "Sieve-Style Precomputation (Multiple Queries up to N <= 10^6)",
          "bullets": [
            "When answering many queries asking for divisors of numbers up to N = 10^6, iterate i = 1..N and step j = i, 2i, 3i, ... <= N, appending i to divisors[j].",
            "Total work is sum_{i=1}^N N/i = O(N log N) by the harmonic series."
          ]
        },
        {
          "heading": "Worked Problem: CSES Counting Divisors (1713)",
          "bullets": [
            "Given n <= 10^5 queries each with x <= 10^6, print tau(x) (example: 3 queries 16, 17, 18 -> 5, 2, 6).",
            "Per-query O(sqrt(x)) counting pairs (d, x/d) does ~10^5 * 10^3 = 10^8 operations worst-case (tight but passes with fast I/O); O(1) space."
          ]
        }
      ],
      "pitfalls": [
        "Always check if (i != n / i) when adding paired divisors up to sqrt(n) so perfect squares do not double-count sqrt(n).",
        "Use long long i in for (long long i = 1; i * i <= n; i++) when n can reach 10^12 so i * i does not overflow 32-bit int.",
        "In countDivisors(), remember if (n > 1) ans *= 2; after the trial division loop to include a remaining prime factor > sqrt(n).",
        "Storing all divisor lists vector<vector<int>> divisors(1e6 + 1) allocates ~1.4e7 ints (~55 MB + vector overhead); if only divisor counts or sums are needed, store a flat int array instead."
      ],
      "complexity": {
        "time": "O(sqrt(n)) single query; O(N log N) sieve precompute; O(n sqrt(x)) for CSES Counting Divisors",
        "space": "O(1) for counting; O(sqrt(n)) for storing one number's divisors; O(N log N) for sieve divisor lists"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1713 - Counting Divisors (O(sqrt(n)) per query)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid solve() {\n    int n;\n    cin >> n;\n\n    int count = 0;\n\n    for (int d = 1; d * d <= n; ++d) {\n        if (n % d == 0) {\n            count++;\n            if (d != n / d) {\n                count++;\n            }\n        }\n    }\n\n    cout << count << endl;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int t;\n    cin >> t;\n\n    while (t--) {\n        solve();\n    }\n\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "List All Divisors in O(sqrt(n))",
          "snippet": "vector<long long> divisors;\nfor (long long i = 1; i * i <= n; i++) {\n    if (n % i == 0) {\n        divisors.push_back(i);\n        if (i != n / i)\n            divisors.push_back(n / i);\n    }\n}"
        },
        {
          "lang": "cpp",
          "title": "Count Divisors via Prime Factorization",
          "snippet": "long long countDivisors(long long n) {\n    long long ans = 1;\n    for (long long i = 2; i * i <= n; i++) {\n        int cnt = 0;\n        while (n % i == 0) {\n            n /= i;\n            cnt++;\n        }\n        ans *= (cnt + 1);\n    }\n    if (n > 1) ans *= 2; // remaining prime\n    return ans;\n}"
        },
        {
          "lang": "cpp",
          "title": "Precompute All Divisors up to N in O(N log N)",
          "snippet": "int N = 1e6;\nvector<vector<int>> divisors(N + 1);\n\nfor (int i = 1; i <= N; i++) {\n    for (int j = i; j <= N; j += i) {\n        divisors[j].push_back(i);\n    }\n}"
        }
      ],
      "applications": [
        "Counting/summing divisors and checking primality or perfect squares",
        "Divisor DP and sieve-based multiplicative function precomputation"
      ],
      "cfProblems": [
        {
          "name": "Counting Divisors (CSES)",
          "code": "CSES-1713",
          "note": "Worked example in PDF: report tau(x) for n <= 10^5 integers with x <= 10^6."
        }
      ]
    },
    {
      "id": "maths-harmonic-numbers",
      "folder": "Maths",
      "title": "Harmonic Numbers & Quotient Grouping",
      "sourceFile": "Maths/Harmonic Numbers.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "harmonic-numbers",
        "complexity-analysis",
        "harmonic-lemma",
        "quotient-grouping",
        "number-theory",
        "math"
      ],
      "summary": "Explains why H_n = ln n + gamma + eps_n = O(log n) makes divisor/multiple nested loops run in O(n log n), and introduces the O(sqrt(n)) block-grouping trick for sums involving floor(n / i).",
      "sections": [
        {
          "heading": "Definition, Growth & Integral Proof",
          "bullets": [
            "The n-th harmonic number is H_n = 1 + 1/2 + 1/3 + ... + 1/n.",
            "Asymptotic: H_n = ln n + gamma + eps_n where Euler-Mascheroni constant gamma ~= 0.57721 and eps_n -> 0, so H_n = O(log n) (at n = 10^6, H_n is only ~14.39).",
            "Integral proof: since f(x) = 1/x is positive and decreasing, int_1^(n+1) (1/x) dx <= H_n <= 1 + int_1^n (1/x) dx => ln(n+1) <= H_n <= 1 + ln n => H_n = ln n + O(1)."
          ],
          "formula": "H_n = \\sum_{i=1}^{n} \\frac{1}{i} = \\ln n + \\gamma + \\varepsilon_n = O(\\log n), \\qquad \\ln(n+1) \\le H_n \\le 1 + \\ln n",
          "table": {
            "headers": [
              "n",
              "H_n"
            ],
            "rows": [
              [
                "1",
                "1.000"
              ],
              [
                "2",
                "1.500"
              ],
              [
                "5",
                "2.283"
              ],
              [
                "10",
                "2.928"
              ],
              [
                "100",
                "5.187"
              ],
              [
                "1000",
                "7.485"
              ],
              [
                "10^6",
                "~14.39"
              ]
            ]
          }
        },
        {
          "heading": "O(n log n) Nested Divisor/Multiple Loops",
          "bullets": [
            "In for (int i = 1; i <= n; i++) for (int j = i; j <= n; j += i), the inner loop runs floor(n/i) times for each i.",
            "Total work is sum_{i=1}^n floor(n/i) <= n * H_n = O(n log n), making sieve-style divisor count, divisor sum, and multiple counting fast for n <= 10^6."
          ],
          "formula": "\\sum_{i=1}^{n} \\frac{n}{i} = n H_n \\in O(n \\log n)"
        },
        {
          "heading": "Distinct Values of floor(n / i) & Block Grouping",
          "bullets": [
            "Claim: floor(n / i) takes at most ~2*sqrt(n) = O(sqrt(n)) distinct values for 1 <= i <= n (at most sqrt(n) values for i <= sqrt(n), and floor(n/i) < sqrt(n) for i > sqrt(n)).",
            "Example (n = 10): floor(10/i) for i=1..10 is [10, 5, 3, 2, 2, 1, 1, 1, 1, 1], giving only 5 distinct values {10, 5, 3, 2, 1}.",
            "For any left endpoint l with quotient q = floor(n / l), the contiguous interval [l, r] sharing the same quotient ends at r = floor(n / q) = floor(n / floor(n / l)).",
            "Enables evaluating sums like sum_{d=1}^n d * floor(n/d) for n <= 10^12 in O(sqrt(n)) instead of O(n). (Note: slide p0_i0_07 contains typo floor(n / floor(l/n)); the code on p0_i0_08 correctly uses q = n / l; r = n / q;)."
          ],
          "formula": "\\sum_{d=1}^{n} d \\left\\lfloor \\frac{n}{d} \\right\\rfloor, \\qquad q = \\left\\lfloor \\frac{n}{l} \\right\\rfloor,\\; r = \\left\\lfloor \\frac{n}{q} \\right\\rfloor",
          "table": {
            "headers": [
              "i",
              "n / i (n=10)",
              "floor(n / i)"
            ],
            "rows": [
              [
                "1",
                "10.0",
                "10"
              ],
              [
                "2",
                "5.0",
                "5"
              ],
              [
                "3",
                "3.33",
                "3"
              ],
              [
                "4",
                "2.5",
                "2"
              ],
              [
                "5",
                "2.0",
                "2"
              ],
              [
                "6",
                "1.66",
                "1"
              ],
              [
                "7",
                "1.42",
                "1"
              ],
              [
                "8",
                "1.25",
                "1"
              ],
              [
                "9",
                "1.11",
                "1"
              ],
              [
                "10",
                "1.0",
                "1"
              ]
            ]
          }
        }
      ],
      "pitfalls": [
        "Loop condition must terminate when l > n (or (n / l) > 0), otherwise q = n / l becomes 0 and r = n / q divides by zero!",
        "When n <= 10^12, use 64-bit long long for l, q, r and reduce sum_of_range(l, r) safely modulo MOD to avoid overflow."
      ],
      "complexity": {
        "time": "O(n log n) for multiple-stepping loops; O(sqrt(n)) for floor(n/i) block iteration",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "O(sqrt(n)) Quotient-Grouping Loop for Sum of Divisors",
        "snippet": "for (ll l = 1; (n / l) > 0; l = r + 1) {\n    ll q = n / l;\n    ll r = n / q;\n    ans += sum_of_range(l, r) * q;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Classic O(n log n) Multiple-Stepping Loop",
          "snippet": "for (int i = 1; i <= n; i++) {\n    for (int j = i; j <= n; j += i) {\n        // constant work\n    }\n}"
        }
      ],
      "applications": [
        "Analyzing runtime of Sieve of Eratosthenes / divisor sieves / Möbius precomputation",
        "Computing sum_{i=1}^n sigma(i) and Dirichlet hyperbola / Mobius inversion block sums in O(sqrt(n))"
      ],
      "cfProblems": [
        {
          "name": "Sum of Divisors (CSES)",
          "code": "CSES-1082",
          "note": "Direct application of O(sqrt(n)) quotient grouping for sum_{d=1}^n d * floor(n/d) with n <= 10^12."
        }
      ]
    },
    {
      "id": "maths-matrix-exponentiation",
      "folder": "Maths",
      "title": "Matrix Exponentiation",
      "sourceFile": "Maths/Matrix Exponentiation.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "matrix-exponentiation",
        "linear-recurrence",
        "dp",
        "binary-exponentiation",
        "math"
      ],
      "summary": "Accelerates linear recurrences and fixed-size DP transitions f(n) = sum_{i=1}^k c_i f(n-i) to O(k^3 log n) by packing the k minimum previous values into a state vector and raising the companion transition matrix M to M^(n-1).",
      "sections": [
        {
          "heading": "Linear Recurrences & Applicability",
          "bullets": [
            "A recurrence is linear if f(n) = c_1 f(n-1) + c_2 f(n-2) + ... + c_k f(n-k) with constant coefficients c_i, no multiplication between f(...) terms, and no conditionals.",
            "Applies to Fibonacci, Tribonacci (T(n) = T(n-1) + T(n-2) + T(n-3)), tiling DP, counting paths, automata transitions, and small-state DP with n up to 10^9 or 10^18.",
            "Why it works: matrix multiplication computes fixed linear combinations of state entries, and associativity allows repeated squaring: S(n+1) = M * S(n) => S(n) = M^(n-1) * S(1)."
          ],
          "formula": "f(n) = c_1 f(n - 1) + c_2 f(n - 2) + \\cdots + c_k f(n - k), \\qquad S(n) = M^{n-1} \\cdot S(1)"
        },
        {
          "heading": "The Universal 3-Step Method",
          "bullets": [
            "Step 1 (Decide state): Identify the minimum self-sufficient vector S(n) needed to compute step n+1 (State != single value; e.g., [F(n), F(n-1)]^T, not just F(n)).",
            "Step 2 (Write next state): Express every entry of S(n+1) as a linear combination of entries in S(n).",
            "Step 3 (Fill matrix rows): Each equation becomes one row of transition matrix M."
          ]
        },
        {
          "heading": "Examples & General Companion Matrix",
          "bullets": [
            "Example 1 (Fibonacci, order 2): F(n+1) = 1*F(n) + 1*F(n-1), F(n) = 1*F(n) + 0*F(n-1) => M = [[1, 1], [1, 0]].",
            "Example 2 (f(n) = 2f(n-1) + 3f(n-2)): S(n) = [f(n), f(n-1)]^T => M = [[2, 3], [1, 0]].",
            "Example 3 (Tribonacci, order 3): S(n) = [f(n), f(n-1), f(n-2)]^T => M = [[1, 1, 1], [1, 0, 0], [0, 1, 0]].",
            "General k-order companion matrix: top row holds [c_1, c_2, ..., c_k]; remaining k - 1 rows shift the state downward with 1s on the subdiagonal and 0s elsewhere."
          ],
          "formula": "M = \\begin{bmatrix} c_1 & c_2 & \\cdots & c_{k-1} & c_k \\\\ 1 & 0 & \\cdots & 0 & 0 \\\\ 0 & 1 & \\cdots & 0 & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ 0 & 0 & \\cdots & 1 & 0 \\end{bmatrix}"
        }
      ],
      "pitfalls": [
        "Choosing a single value instead of the full k-element dependency vector breaks self-sufficiency of S(n) -> S(n+1).",
        "Recurrence must be linear with constant coefficients and no conditionals; non-linear terms like f(n-1)*f(n-2) cannot be written as a transition matrix.",
        "Always verify the base vector index (e.g., S(1) vs S(0)) so the exponent n - 1 vs n matches without an off-by-one error.",
        "Initialize all entries of the result matrix to the identity matrix (1s on diagonal, 0s elsewhere) and zero-initialize product matrix C."
      ],
      "complexity": {
        "time": "O(k^3 log n) for k states",
        "space": "O(k^2)"
      },
      "code": {
        "lang": "cpp",
        "title": "2x2 Matrix Multiply & Binary Matrix Exponentiation",
        "snippet": "// Multiply two 2x2 matrices\nMatrix multiply(Matrix A, Matrix B) {\n    Matrix C;\n    memset(C.a, 0, sizeof(C.a));\n\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            for (int k = 0; k < 2; k++) {\n                C.a[i][j] = (C.a[i][j] + A.a[i][k] * B.a[k][j]) % MOD;\n            }\n        }\n    }\n    return C;\n}\n\n// Fast exponentiation of matrix\nMatrix matrix_power(Matrix base, long long exp) {\n    // Identity matrix\n    Matrix result;\n    result.a[0][0] = 1; result.a[0][1] = 0;\n    result.a[1][0] = 0; result.a[1][1] = 1;\n\n    while (exp > 0) {\n        if (exp & 1)\n            result = multiply(result, base);\n        base = multiply(base, base);\n        exp >>= 1;\n    }\n    return result;\n}"
      },
      "applications": [
        "High-order linear recurrences (Fibonacci, Tribonacci, k-step recurrences)",
        "Counting fixed-length walks and shortest fixed-length walks on graphs",
        "Constant-state DP over 10^9..10^18 time steps and string/automata counting"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-modular-arithmetic",
      "folder": "Maths",
      "title": "Modular Arithmetic",
      "sourceFile": "Maths/Modular Arithmetic.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "modular-arithmetic",
        "congruence",
        "residue-classes",
        "number-theory",
        "math"
      ],
      "summary": "Wraps unbounded integers into m canonical residue buckets {0, ..., m-1} via congruence mod m, preserving addition, subtraction, and multiplication while requiring modular inverses for division.",
      "sections": [
        {
          "heading": "Motivation & Remainder Operator",
          "bullets": [
            "Models wrap-around systems (e.g., 12-hour clock: 13 -> 1, 14 -> 2, 25 -> 1 via time mod 12).",
            "In CP, answers like 10^30, 10^100, or 10^(10^5) exceed 32-bit (~10^9) and 64-bit (~10^18) integers; taking modulo M compresses values into M residues.",
            "For integer a and positive modulus m, unique quotient q and remainder r satisfy a = q * m + r with 0 <= r < m (e.g., 13 = 2*5 + 3 => 13 mod 5 = 3; in C++, r = a % m).",
            "Note on source slide: slide example writes 13 = 2*5 + 3 followed by typo '13 mod 5 = 2'; mathematically 13 mod 5 = 3."
          ],
          "formula": "a = q \\cdot m + r,\\quad 0 \\le r < m,\\quad n \\bmod m = n - \\left\\lfloor \\frac{n}{m} \\right\\rfloor m"
        },
        {
          "heading": "Congruence as an Equivalence Relation",
          "bullets": [
            "a is congruent to b modulo m (a === b (mod m)) iff m | (a - b), i.e., a - b = k * m for some integer k.",
            "Example: 17 - 2 = 15 = 5 * 3 => 17 === 2 (mod 5); all integers ..., -8, -3, 2, 7, 12, 17, ... differ by multiples of 5.",
            "Congruence modulo m partitions Z into m disjoint residue classes [a]_m = {x in Z | x === a (mod m)} with canonical representatives Z_m = {0, 1, ..., m - 1}."
          ],
          "formula": "a \\equiv b \\pmod{m} \\iff m \\mid (a - b),\\quad [a]_m = \\{x \\in \\mathbb{Z} \\mid x \\equiv a \\pmod{m}\\}",
          "table": {
            "headers": [
              "Property",
              "Meaning",
              "Congruence Proof"
            ],
            "rows": [
              [
                "Reflexive",
                "a ~ a",
                "a - a = 0 and m | 0 => a === a (mod m)"
              ],
              [
                "Symmetric",
                "a ~ b => b ~ a",
                "m | (a - b) => m | (b - a) => b === a (mod m)"
              ],
              [
                "Transitive",
                "a ~ b, b ~ c => a ~ c",
                "m | (a - b) and m | (b - c) => m | [(a - b) + (b - c)] = (a - c)"
              ]
            ]
          },
          "diagramNote": "Number line wrap: wrapping the infinite integer line around a circle of circumference m groups integers into m buckets (residue classes in Z_m)."
        },
        {
          "heading": "Modular Operations & Division Rule",
          "bullets": [
            "Congruent values can be substituted freely inside addition, subtraction, and multiplication: if a === b (mod m) and c === d (mod m), then a+c === b+d, a-c === b-d, and ac === bd (mod m).",
            "Addition: (a + b) mod m = ((a mod m) + (b mod m)) mod m (always valid).",
            "Subtraction: (a - b) mod m = ((a mod m) - (b mod m) + m) mod m (+m prevents negative results).",
            "Multiplication: (a * b) mod m = ((a mod m) * (b mod m)) mod m (always valid).",
            "Division does NOT directly exist under mod; instead compute a / b === a * b^(-1) (mod m), valid ONLY when gcd(b, m) = 1. When m is prime, every nonzero b mod m has an inverse."
          ],
          "formula": "\\frac{a}{b} \\equiv a \\cdot b^{-1} \\pmod{m} \\quad (\\text{valid iff } \\gcd(b, m) = 1)"
        }
      ],
      "pitfalls": [
        "In C++, (-x) % m produces a negative remainder in (-m, 0]; always normalize subtraction with ((a % m - b % m) + m) % m.",
        "Never distribute % over division: (a / b) % m != ((a % m) / (b % m)) % m; must multiply by the modular inverse b^(-1) mod m when gcd(b, m) = 1.",
        "Do not take % mod on exponents directly; exponents reduce mod phi(m) (or m - 1 for prime m when base is coprime), NOT mod m.",
        "Two 32-bit values near 10^9 + 7 still overflow 32-bit int when multiplied; always cast to long long before multiplying and reducing."
      ],
      "complexity": {
        "time": "O(1) per +, -, * modular operation",
        "space": "O(1)"
      },
      "code": null,
      "applications": [
        "Preventing overflow in counting DP, combinatorics, and matrix exponentiation",
        "Hashing, cyclic array indexing, and periodic simulation"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-modular-multiplicative-inverse",
      "folder": "Maths",
      "title": "Modular Multiplicative Inverse & Fermat's Little Theorem",
      "sourceFile": "Maths/Modular Multiplicative Inverse.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "modular-inverse",
        "fermats-little-theorem",
        "modular-arithmetic",
        "number-theory",
        "math"
      ],
      "summary": "Defines A^(-1) mod M (exists iff gcd(A, M) = 1) to enable modular division (A/B) % M = (A * B^(-1)) % M, and computes A^(-1) = A^(M-2) mod M when M is prime via Fermat's Little Theorem.",
      "sections": [
        {
          "heading": "Fermat's Little Theorem",
          "bullets": [
            "If p is prime, then for any integer a, a^p - a is divisible by p: a^p === a (mod p) (e.g., 2^7 - 2 = 126 = 7 * 18).",
            "If p does not divide a (gcd(a, p) = 1), equivalently a^(p-1) === 1 (mod p) (e.g., 2^6 - 1 = 63 = 7 * 9).",
            "Proof: List a, 2a, ..., (p-1)a. Since ra === sa (mod p) => r === s (mod p), these p-1 nonzero multiples are distinct mod p and permute {1, 2, ..., p-1}. Multiplying yields a^(p-1) * (p-1)! === (p-1)! (mod p); cancelling (p-1)! gives a^(p-1) === 1 (mod p).",
            "Corollary proof for all a: trivial (0 === 0) if p | a; otherwise multiply a^(p-1) === 1 (mod p) by a."
          ],
          "formula": "a^{p-1} \\equiv 1 \\pmod{p} \\quad (p \\text{ prime},\\; p \\nmid a), \\qquad a^p \\equiv a \\pmod{p} \\quad (\\forall a \\in \\mathbb{Z})"
        },
        {
          "heading": "Definition & Existence Condition",
          "bullets": [
            "Given A and M, the modular multiplicative inverse X = A^(-1) (mod M) satisfies A * X === 1 (mod M) (e.g., A = 2, M = 3 => X = 2 since 2 * 2 = 4 === 1 (mod 3)).",
            "Existence theorem: A^(-1) (mod M) exists if and only if gcd(A, M) = 1 (A and M are coprime).",
            "Proof of non-existence when not coprime: AX === 1 (mod M) means M | (AX - 1). If some D > 1 divides both A and M, then D | (AX - 1) and D | AX, forcing D | 1, which is impossible."
          ],
          "formula": "AX \\equiv 1 \\pmod{M} \\iff X \\equiv A^{-1} \\pmod{M}, \\quad \\text{exists iff } \\gcd(A, M) = 1"
        },
        {
          "heading": "Computing Inverse via FLT & Modular Division",
          "bullets": [
            "When M is prime and gcd(A, M) = 1, dividing A^(M-1) === 1 (mod M) by A gives A^(M-2) === A^(-1) (mod M).",
            "Compute A^(M-2) % M in O(log M) using modular binary exponentiation.",
            "To evaluate fractions like 12/9 % 5: reduce if needed (4/3 % 5), then replace division by multiplying by inverse: (4 * 3^(-1)) % 5 = ((4 % 5) * (3^(-1) % 5)) % 5.",
            "General rule: (A / B) % M = ((A % M) * (B^(-1) % M)) % M."
          ],
          "formula": "A^{-1} \\equiv A^{M-2} \\pmod{M} \\; (M \\text{ prime},\\; M \\nmid A), \\qquad \\frac{A}{B} \\bmod M = (A \\cdot B^{-1}) \\bmod M"
        }
      ],
      "pitfalls": [
        "A^(M-2) mod M ONLY works when M is prime and A is not a multiple of M; for composite M with gcd(A, M) = 1, use Extended Euclidean Algorithm or Euler's theorem (A^(phi(M)-1) mod M).",
        "If A % M == 0, A has no modular inverse (0^(M-2) = 0).",
        "Before applying inverse to a fraction A/B mod M when M | B, you cannot simply invert B mod M; check if common factors cancel first or track prime powers separately."
      ],
      "complexity": {
        "time": "O(log M) via binary exponentiation (prime M)",
        "space": "O(1)"
      },
      "code": null,
      "applications": [
        "Computing nCr mod p using precomputed inverse factorials",
        "Expected value problems in probability/DP requiring p / q mod (10^9 + 7)",
        "Solving linear congruences ax === b (mod p)"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-pigeonhole-principle",
      "folder": "Maths",
      "title": "Pigeonhole Principle",
      "sourceFile": "Maths/Pigeonhole Principle.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "combinatorics",
        "pigeonhole-principle",
        "math",
        "number-theory"
      ],
      "summary": "If more than n objects (pigeons) are placed into n boxes (pigeonholes), at least one box contains more than one object; more generally, placing p pigeons into h holes guarantees at least one hole has at least ceil(p/h) pigeons.",
      "sections": [
        {
          "heading": "Core Definitions & Forms",
          "bullets": [
            "Naive Form: If more than n objects are placed into n boxes, at least one box contains more than one object.",
            "Form 1 (Quantitative): Placing p pigeons into h holes guarantees at least one hole contains at least ceil(p / h) pigeons.",
            "Generalized Version: Placing more than k * n objects into n boxes guarantees at least one box contains more than k objects."
          ],
          "formula": "min_max_per_hole = ceil(p / h); if p > k * n, some hole has >= k + 1 objects",
          "diagramNote": "Visual mapping of 5 circular objects (pigeons) placed into 4 rounded boxes (holes): 3 boxes hold 1 object each and 1 box holds 2 objects."
        },
        {
          "heading": "3-Step Problem-Solving Strategy",
          "bullets": [
            "1. Recognize that the problem asks for a guaranteed existence/collision and may require the Pigeonhole Principle.",
            "2. Define what plays the role of pigeons and what plays the role of holes (typically the crux move).",
            "3. Perform any required post-PHP work: PHP often yields only an intermediate collision or penultimate step (e.g., subtracting two equal-remainder prefix sums)."
          ]
        },
        {
          "heading": "Classic Examples from Notes",
          "bullets": [
            "Example 1 (Plane 2-coloring): Every point on the plane is colored red or blue -> two points 1 mile apart share a color. Direct proof uses a 1-mile circle; PHP proof places an equilateral triangle of side 1 mile (3 vertices = pigeons, 2 colors = holes).",
            "Example 2 (Socks): Box has 3 pairs of socks (red, blue, white). Drawing 4 socks (4 pigeons, 3 color holes) guarantees a matching pair.",
            "Example 3 (Divisible Subset Sum): Given n positive integers a1..an, form prefix sums S1..Sn. If none is 0 mod n, the n sums leave only n - 1 nonzero remainders {1..n-1} mod n, so Sj ≡ Si (mod n) for some j > i, making Sj - Si = a[i+1] + ... + a[j] divisible by n.",
            "Example 4 (IMO 1972): From 10 distinct 2-digit decimal integers, two disjoint subsets share a sum. Pigeons = 2^10 = 1024 subsets; Holes = sums from 10 to 99+98+...+90 = 945, giving 945 - 10 + 1 = 936 distinct sums. Since 1024 > 936, two subsets share a sum."
          ],
          "formula": "Prefix-sum trick: S_j - S_i ≡ 0 (mod n) <=> S_j ≡ S_i (mod n)"
        }
      ],
      "pitfalls": [
        "Choosing pigeons vs. holes backwards; define holes as the bounded equivalence classes (remainders, sum ranges, colors) and pigeons as the larger combinatorial set (elements, pairs, subsets).",
        "Assuming PHP directly finishes the proof: in Example 3 you must subtract S_j - S_i, and in IMO 1972 (if two equal-sum subsets intersect) you must remove their common elements to obtain disjoint non-empty subsets.",
        "Forgetting to exclude empty subsets or zero sums when bounding the hole count (e.g., 1024 includes the empty subset with sum 0, or 1023 non-empty subsets > 936 positive sums)."
      ],
      "complexity": {
        "time": "O(1) existence check (or O(n) / O(min(n, m)^2) when finding the colliding pair)",
        "space": "O(m) or O(max_sum) to track seen holes"
      },
      "code": null,
      "applications": [
        "Proving subarray/subset sum divisibility by n via prefix sums mod n",
        "Bounding search size when pair/subset count exceeds distinct value range (forcing early collision)",
        "Short-circuiting products of differences mod m when n > m"
      ],
      "cfProblems": [
        {
          "name": "Kuroni and Impossible Calculation",
          "code": "1305C",
          "note": "If n > m, two elements share the same remainder mod m so product of |a_i - a_j| is 0 mod m; otherwise brute force in O(n^2).",
          "url": "https://codeforces.com/problemset/problem/1305/C"
        },
        {
          "name": "Going Home",
          "code": "1501C",
          "note": "Because a_i <= 2.5e6, pair sums are <= 5e6, guaranteeing 4 distinct indices with a_w + a_x = a_y + a_z quickly as pairs grow.",
          "url": "https://codeforces.com/problemset/problem/1501/C"
        }
      ]
    },
    {
      "id": "maths-probability",
      "folder": "Maths",
      "title": "Probability",
      "sourceFile": "Maths/Probability.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "probabilities",
        "expected-value",
        "linearity-of-expectation",
        "math",
        "dp"
      ],
      "summary": "Core probability foundations for competitive programming: sample spaces, complement and conditional rules, probability DP over state DAGs, expected value, indicator random variables, and the contribution technique via linearity of expectation.",
      "sections": [
        {
          "heading": "Sample Space, Events & Basic Rules",
          "bullets": [
            "Sample space Ω is the set of all possible outcomes (e.g., die {1..6}, two coins {HH, HT, TH, TT}); always list Ω explicitly for small cases.",
            "An event A is a subset of Ω (not an action). When outcomes are equally likely ('uniformly at random'), P(A) = |A| / |Ω|.",
            "Complement Rule: P(A) = 1 - P(not A) — count failure when success is hard.",
            "Union / Inclusion-Exclusion: P(A ∪ B) = P(A) + P(B) - P(A ∩ B)."
          ],
          "formula": "P(A) = |A| / |Ω|;  P(A ∪ B) = P(A) + P(B) - P(A ∩ B)"
        },
        {
          "heading": "Conditional Probability & Probability DP",
          "bullets": [
            "Conditional Probability: P(A | B) = |A ∩ B| / |B| (probability of A given B already happened).",
            "Chain Rule (Step-by-Step): P(A1 ∧ A2 ∧ ... ∧ Ak) = P(A1) * P(A2 | A1) * ... * P(Ak | A1..Ak-1). Example: drawing 2 red balls without replacement from 2R, 1B gives (2/3) * (1/2) = 1/3.",
            "DP on Probabilities: View states as nodes in a DAG where probability flows from step k to k + 1, initialized with dp[start_state] = 1.0."
          ],
          "formula": "dp[start_state] = 1.0;  P(A_1..A_k) = Π P(A_i | A_1..A_{i-1})"
        },
        {
          "heading": "Expected Value & Linearity of Expectation",
          "bullets": [
            "Expected value is the long-run average outcome over infinitely many trials (not necessarily a realizable outcome; e.g., E[fair die] = (1+2+3+4+5+6)/6 = 3.5).",
            "Linearity of Expectation (MOST IMPORTANT PROPERTY): E[X + Y] = E[X] + E[Y] ALWAYS holds—no independence required.",
            "Why EV is gold in CP: avoids full probability distributions, avoids exponential states/heavy DP, and often yields direct O(n) or O(1) solutions.",
            "Self-loop recurrence example (Expected tosses until first Head): E = 1 + (1/2)*0 + (1/2)*E => E = 2."
          ],
          "formula": "E[X] = lim_{N->∞} (1/N) * Σ X_trial = Σ_{i=1..k} x_i * P(X = x_i);  E[X + Y] = E[X] + E[Y]"
        },
        {
          "heading": "Indicator Variables & Contribution Technique",
          "bullets": [
            "Indicator random variable I(event) = 1 if event occurs else 0, with E[I(event)] = P(event).",
            "Handshake example: n people, each pair shakes hands with prob p -> C(n,2) indicators => E[total] = n(n-1)/2 * p.",
            "4-Step Local Maxima Framework (random permutation of [1..n]): define I_i for i in [2..n-1]; among 3! = 6 orderings of (i-1, i, i+1), 2 have middle largest => P(I_i = 1) = 1/3 => E[local maxima] = (n - 2) / 3.",
            "Deterministic warm-up (sum of all subarrays): a[i] appears in (i+1)*(n-i) subarrays => sum = Σ a[i] * (i+1) * (n-i).",
            "Random contribution: X = Σ value * I_i => E[X] = Σ value * P(I_i = 1).",
            "Examples: E[heads in n tosses] = n * (1/2); E[inversions in random permutation] = C(n, 2) * (1/2); E[max of random subset] = Σ a[i] * P(a[i] chosen) * P(all elements > a[i] not chosen)."
          ],
          "formula": "E[Σ value_i * I_i] = Σ value_i * P(I_i = 1)"
        }
      ],
      "pitfalls": [
        "Using favorable/total when outcomes in Ω are NOT equally likely.",
        "Assuming events must be independent to apply Linearity of Expectation (they do NOT—only expectations of products E[XY] = E[X]E[Y] require independence).",
        "Forgetting boundary positions (indices 1 and n) cannot be local maxima in the 3-neighbor definition, giving (n-2)/3 rather than n/3.",
        "In Expected Maximum of a random subset, tie-breaking matters if elements are not distinct, and the empty subset is assumed to contribute 0."
      ],
      "complexity": {
        "time": "O(1) to O(n) via linearity/indicators; depends on state space for probability DP",
        "space": "O(1) for direct expectation; O(|states|) for probability DP"
      },
      "code": null,
      "applications": [
        "Counting expected inversions, fixed points, local maxima, and subarray/pair contributions",
        "Solving Markov-chain / absorbing-state expectations via one-step linear equations",
        "Modeling stochastic state transitions with DAG probability DP"
      ],
      "cfProblems": [
        {
          "name": "Bag of Mice",
          "code": "148D",
          "note": "Probability DP over remaining (w, b) white/black mice with sequential princess/dragon/escape transitions.",
          "url": "https://codeforces.com/problemset/problem/148/D"
        },
        {
          "name": "Little Pony and Expected Maximum",
          "code": "453A",
          "note": "Expected maximum of n fair m-sided dice using E[max] = Σ_{k=1..m} k * ((k/m)^n - ((k-1)/m)^n).",
          "url": "https://codeforces.com/problemset/problem/453/A"
        },
        {
          "name": "Game on Tree",
          "code": "280C",
          "note": "Pure linearity of expectation with indicator per node: E[steps] = Σ 1 / depth(v).",
          "url": "https://codeforces.com/problemset/problem/280/C"
        },
        {
          "name": "Let's Play Osu!",
          "code": "235B",
          "note": "Expected score over squared streak lengths maintained in O(n) using E[(L+1)^2] expansion.",
          "url": "https://codeforces.com/problemset/problem/235/B"
        }
      ]
    },
    {
      "id": "maths-properties-of-gcd",
      "folder": "Maths",
      "title": "Properties of GCD",
      "sourceFile": "Maths/Properties of GCD.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "gcd",
        "euclidean-algorithm",
        "bezouts-identity",
        "number-theory",
        "math"
      ],
      "summary": "Compiles 15 core GCD properties: divisibility blueprint, Bézout's identity, zero/scaling/multiple-addition rules, Euclidean identity, conditional multiplicativity, lattice points, AP GCD, factorials, and powers.",
      "sections": [
        {
          "heading": "Core Structural & Algebraic Properties (1–8)",
          "bullets": [
            "1. Blueprint / building block: any combination ax + by is a multiple of g = gcd(a, b) (e.g., 12 = 6*2, 18 = 6*3 => 12x + 18y is always a multiple of 6).",
            "2. Every common divisor divides GCD: c | a and c | b => c | gcd(a, b) (common divisors of 24 and 36 are 1, 2, 3, 4, 6, 12; all divide 12).",
            "3. Bézout's Identity: gcd(a, b) is the smallest positive integer expressible as ap + bq (e.g., gcd(30, 18) = 6 = 30*1 + 18*(-1) = 30*(-1) + 18*2). Basis for Extended Euclidean Algorithm, modular inverse, and ax + by = c.",
            "4. GCD with zero: gcd(a, 0) = |a| (every integer divides 0; stopping criterion of Euclidean algorithm).",
            "5. Scaling & coprime reduction: gcd(m*a, m*b) = m * gcd(a, b) (for m > 0); dividing by g = gcd(a, b) gives gcd(a/g, b/g) = 1.",
            "6. Adding multiples preserves GCD: gcd(a, b) = gcd(a + m*b, b) (e.g., gcd(14, 8) = gcd(14 + 16, 8) = 2).",
            "7. Euclidean Identity: gcd(a, b) = gcd(b, a % b) (e.g., gcd(48, 18) -> (18, 12) -> (12, 6) -> (6, 0) = 6), giving O(log(min(a,b))) time.",
            "8. Conditional multiplicativity: if gcd(a_1, a_2) = 1, then gcd(a_1 * a_2, b) = gcd(a_1, b) * gcd(a_2, b) (e.g., a_1=4, a_2=9, b=6 => 6 = 2 * 3). Fails if a_1, a_2 are not coprime."
          ],
          "formula": "\\gcd(a, 0) = |a|, \\qquad \\gcd(ma, mb) = m\\gcd(a, b), \\qquad \\gcd(a, b) = \\gcd(b, a \\bmod b)"
        },
        {
          "heading": "Order, Geometry & Special Sequences (9–15)",
          "bullets": [
            "9. Commutative: gcd(a, b) = gcd(b, a).",
            "10. Associative: gcd(a, gcd(b, c)) = gcd(gcd(a, b), c) (enables array, prefix, and suffix GCD).",
            "11. Distributive identity: gcd(a, lcm(b, c)) = lcm(gcd(a, b), gcd(a, c)).",
            "12. Geometric interpretation: integer lattice points on segment from (0, 0) to (a, b) (inclusive, a,b >= 0) = gcd(a, b) + 1 (e.g., (0,0) to (6,4) has 2 + 1 = 3 points).",
            "13. Arithmetic progression GCD: gcd(a, a+d, a+2d, ..., a+kd) = gcd(a, d) (for k >= 1; e.g., [14, 20, 26, 32] -> gcd(14, 6) = 2).",
            "14. Factorials: gcd(n!, m!) = min(n, m)! (e.g., gcd(5!, 3!) = 3!).",
            "15. Powers: gcd(a^x, a^y) = a^min(x, y) (e.g., gcd(2^5, 2^3) = 2^3). Slide also notes gcd(a^x, b^y) = gcd(a, b)^min(x, y) when a, b share primes (see pitfalls)."
          ],
          "formula": "\\text{Lattice points on } (0,0)-(a,b) = \\gcd(a,b) + 1, \\qquad \\gcd(a, a+d, \\dots, a+kd) = \\gcd(a, d), \\qquad \\gcd(n!, m!) = \\min(n,m)!"
        }
      ],
      "pitfalls": [
        "Multiplicativity gcd(a_1*a_2, b) = gcd(a_1, b)*gcd(a_2, b) fails whenever gcd(a_1, a_2) > 1.",
        "The generalized power formula gcd(a^x, b^y) = gcd(a, b)^min(x, y) stated in the slide does NOT hold in general when shared prime exponents in a and b differ (e.g., gcd(4^1, 2^2) = 4 != gcd(4, 2)^1 = 2); verify prime-by-prime min(x*v_p(a), y*v_p(b)).",
        "For negative inputs, gcd(a, 0) = |a| and scaling uses |m|; C++ std::gcd always returns a non-negative integer.",
        "AP property gcd(a, a+d, ..., a+kd) = gcd(a, d) requires at least two terms (k >= 1); for a single element [a], the GCD is |a|."
      ],
      "complexity": {
        "time": "O(log(min(a, b))) via Euclidean identity",
        "space": "O(1) iterative"
      },
      "code": null,
      "applications": [
        "Prefix/suffix GCD queries, array GCD reductions, and range-GCD segment trees",
        "Solving linear Diophantine equations ax + by = c (solvable iff gcd(a,b) | c)",
        "Counting grid lattice points on segments (Pick's theorem problems)"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-stars-and-bars",
      "folder": "Maths",
      "title": "Stars and Bars",
      "sourceFile": "Maths/Stars and Bars.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "stars-and-bars",
        "combinatorics",
        "integer-compositions",
        "multichoose",
        "math"
      ],
      "summary": "Counts ways to distribute n identical items into k distinct boxes (solutions to x_1 + ... + x_k = n) as C(n + k - 1, k - 1) for x_i >= 0, C(n - 1, k - 1) for x_i >= 1, and handles general lower bounds via variable shifting.",
      "sections": [
        {
          "heading": "Base Case: Non-Negative Solutions (Empty Boxes Allowed)",
          "bullets": [
            "Keywords in CP: distribute, split, partition, non-negative integers, sum equals target.",
            "Counts solutions to x_1 + x_2 + ... + x_k = n with x_i >= 0.",
            "Visual model: represent the n identical items as n stars (*) and separate them into k distinct boxes using k - 1 bars (|).",
            "Total symbols = n + k - 1; choosing k - 1 positions for bars (equivalently n positions for stars) gives C(n + k - 1, k - 1) = C(n + k - 1, n).",
            "Example: x_1 + x_2 + x_3 = 7 with x_i >= 0 => C(7 + 3 - 1, 3 - 1) = C(9, 2) = 36."
          ],
          "formula": "\\binom{n + k - 1}{k - 1} = \\binom{n + k - 1}{n}",
          "diagramNote": "Stars and bars arrangement (e.g. * * | * * * | * uses k - 1 = 2 bars to partition stars into k = 3 boxes: Box 1 = 2, Box 2 = 3, Box 3 = 1)."
        },
        {
          "heading": "Positive Solutions & General Lower Bounds",
          "bullets": [
            "No empty boxes (x_i >= 1): guarantee 1 item per box via y_i = x_i - 1 >= 0, reducing to y_1 + ... + y_k = n - k, giving C(n - 1, k - 1).",
            "Example (x_i >= 1): x_1 + x_2 + x_3 = 7 => C(7 - 1, 3 - 1) = C(6, 2) = 15.",
            "General lower bounds (x_i >= l_i): shift variables y_i = x_i - l_i >= 0 so y_1 + ... + y_k = n - sum(l_i), then apply the base formula.",
            "Example: x_1 + x_2 + x_3 = 20 with x_1 >= 2, x_2 >= 5, x_3 >= 3 => y_1 + y_2 + y_3 = 20 - (2 + 5 + 3) = 10 => C(10 + 3 - 1, 3 - 1) = C(12, 2) = 66."
          ],
          "formula": "\\binom{n - 1}{k - 1} \\quad (x_i \\ge 1), \\qquad \\binom{n - \\sum l_i + k - 1}{k - 1} \\quad (x_i \\ge l_i)"
        },
        {
          "heading": "Upper Bounds Limitation",
          "bullets": [
            "Stars and Bars does NOT directly handle upper-bound constraints (e.g., x_1 + x_2 + x_3 = 10 with 0 <= x_i <= 5).",
            "To handle upper bounds, combine Stars and Bars with the Inclusion-Exclusion Principle (subtracting states where one or more variables violate x_i >= u_i + 1)."
          ]
        }
      ],
      "pitfalls": [
        "Applies only to IDENTICAL items into DISTINCT boxes; distinct items into distinct boxes is k^n.",
        "If n < sum(l_i) (or n < k when x_i >= 1), the number of solutions is 0; ensure nCr returns 0 for negative first argument.",
        "Precomputed factorial table MAXN must cover n + k - 1 (not just n)."
      ],
      "complexity": {
        "time": "O(1) per formula evaluation after factorial precomputation",
        "space": "O(n + k) for factorial tables"
      },
      "code": null,
      "applications": [
        "Distributing prime exponents across array elements (e.g., ABC110-D Factorization)",
        "Counting non-decreasing sequences and integer compositions with lower bounds",
        "Bounded sum counting when paired with Inclusion-Exclusion"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-array",
      "folder": "Maths",
      "title": "Array",
      "sourceFile": "Maths/Array.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "57C",
      "rating": 1900,
      "tags": [
        "combinatorics",
        "math",
        "stars-and-bars",
        "inclusion-exclusion"
      ],
      "summary": "Codeforces 57C: Count arrays of length n with values in [1, n] that are either non-decreasing or non-increasing modulo 10^9 + 7 using Stars and Bars and subtracting the n constant arrays counted twice.",
      "sections": [
        {
          "heading": "Problem Statement & Constraints",
          "bullets": [
            "Count beautiful arrays of length n containing integers from 1 to n (1 <= n <= 10^5).",
            "An array is beautiful if it is non-decreasing (a_1 <= a_2 <= ... <= a_n) OR non-increasing (a_1 >= a_2 >= ... >= a_n).",
            "Print the total count modulo 10^9 + 7 (Samples: n=2 -> 4, n=3 -> 17)."
          ]
        },
        {
          "heading": "Stars and Bars Reduction",
          "bullets": [
            "For non-decreasing arrays, let x_i >= 0 be the count of value i (1 <= i <= n). Once (x_1, ..., x_n) is chosen, the array is uniquely determined.",
            "Count non-negative integer solutions to x_1 + x_2 + ... + x_n = n.",
            "Visual Stars and Bars: n stars (array positions) + (n - 1) bars (separating values 1..n) = 2n - 1 total symbols => C(2n - 1, n - 1) ways.",
            "Non-increasing arrays are exact reversals of non-decreasing arrays, so their count is also C(2n - 1, n - 1)."
          ],
          "formula": "non_decreasing = non_increasing = C(2n - 1, n - 1)",
          "diagramNote": "Stars and Bars mapping: n stars represent the n array elements and n - 1 bars divide them into n frequency buckets x_1..x_n."
        },
        {
          "heading": "Inclusion-Exclusion for Double Counting",
          "bullets": [
            "Arrays that are both non-decreasing and non-increasing are the constant arrays [1,1,...], [2,2,...], ..., [n,n,...].",
            "There are exactly n constant arrays, each counted in both sets.",
            "Subtract n once from 2 * C(2n - 1, n - 1) modulo 10^9 + 7."
          ],
          "formula": "Answer = (2 * C(2n - 1, n - 1) - n) mod (10^9 + 7)"
        }
      ],
      "pitfalls": [
        "Forgetting to subtract the n constant arrays that satisfy both non-decreasing and non-increasing conditions.",
        "Precomputing factorials only up to MAXN = 10^5 instead of 2 * 10^5, causing out-of-bounds on fact[2*n - 1].",
        "Negative modulo wrap-around when subtracting n: always use ((2 * non_decreasing % MOD) - n + MOD) % MOD."
      ],
      "complexity": {
        "time": "O(n) precomputation (with O(log MOD) inverse for fact[MAXN]), O(1) query",
        "space": "O(n) for fact[] and invfact[] up to 200000"
      },
      "code": {
        "lang": "cpp",
        "title": "Codeforces 57C - Array (Stars and Bars + Modular nCr)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\nstatic const int MAXN = 200000; // enough for 2*n\n\nlong long fact[MAXN + 1], invfact[MAXN + 1];\n\nlong long modpow(long long a, long long b) {\n    long long res = 1;\n    while (b > 0) {\n        if (b & 1) res = (res * a) % MOD;\n        a = (a * a) % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid precompute() {\n    fact[0] = 1;\n    for (int i = 1; i <= MAXN; i++) {\n        fact[i] = fact[i - 1] * i % MOD;\n    }\n\n    invfact[MAXN] = modpow(fact[MAXN], MOD - 2);\n    for (int i = MAXN; i > 0; i--) {\n        invfact[i - 1] = invfact[i] * i % MOD;\n    }\n}\n\nlong long nCr(int n, int r) {\n    if (r < 0 || r > n) return 0;\n    return fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    precompute();\n\n    int n;\n    cin >> n;\n\n    long long non_decreasing = nCr(2 * n - 1, n - 1);\n    long long ans = (2 * non_decreasing % MOD - n + MOD) % MOD;\n\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Counting monotonic sequences over bounded integer alphabets using Stars and Bars",
        "Combining symmetric combinatorial counts with inclusion-exclusion on constant sequences"
      ],
      "cfProblems": [
        {
          "name": "Array",
          "code": "57C",
          "note": "Source problem (Rating 1900): monotonic arrays of length n over [1, n].",
          "url": "https://codeforces.com/problemset/problem/57/C"
        }
      ]
    },
    {
      "id": "maths-bad-luck-island",
      "folder": "Maths",
      "title": "Bad Luck Island",
      "sourceFile": "Maths/Bad Luck Island.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "540D",
      "rating": 1900,
      "tags": [
        "dp",
        "probabilities"
      ],
      "summary": "Codeforces 540D: Given initial counts (R, S, P <= 100) of rocks, scissors, and papers, compute each species' survival probability via top-down push DP conditioned on cross-species encounters.",
      "sections": [
        {
          "heading": "Problem Statement & Modeling",
          "bullets": [
            "Rock kills Scissors, Scissors kill Paper, Paper kills Rock; all unordered pairs meet equiprobably.",
            "Constraints: 1 <= r, s, p <= 100; required absolute/relative error <= 10^-9.",
            "Total pairs is C(r + s + p, 2), but same-species meetings leave state (r, s, p) unchanged, so we condition strictly on the T = r*s + s*p + p*r cross-species killing pairs.",
            "Simulation is too slow/inaccurate due to exponential branching and 10^-9 precision; use Probability DP."
          ],
          "formula": "T = r*s + s*p + p*r;  P(R kills S) = r*s/T,  P(S kills P) = s*p/T,  P(P kills R) = p*r/T"
        },
        {
          "heading": "Probability DP Transitions & Base/Terminal States",
          "bullets": [
            "State: dp[r][s][p] = probability of ever reaching state (r, s, p), initialized with dp[R][S][P] = 1.0.",
            "Iterate r = R..0, s = S..0, p = P..0 downward; skip terminal single-species states where two counts are 0.",
            "Push probability from (r, s, p) to (r, s-1, p), (r, s, p-1), and (r-1, s, p) weighted by r*s/T, s*p/T, and p*r/T.",
            "Sum survival probabilities at terminal states: pr = Σ_{i=1..R} dp[i][0][0], ps = Σ_{i=1..S} dp[0][i][0], pp = Σ_{i=1..P} dp[0][0][i]."
          ],
          "formula": "dp[r][s-1][p] += dp[r][s][p] * (r*s/T);  dp[r][s][p-1] += dp[r][s][p] * (s*p/T);  dp[r-1][s][p] += dp[r][s][p] * (p*r/T)"
        }
      ],
      "pitfalls": [
        "Dividing by total pairs C(r+s+p, 2) instead of effective killing pairs T = r*s + s*p + p*r (or failing to handle self-loops).",
        "Note typo in PDF slide ('For every state with r, s, p >= 1'): you MUST still transition states where exactly one species is 0 (e.g., r > 0, s > 0, p == 0) until two species hit 0.",
        "Floating-point overflow/truncation in r*s when using int if not cast to double, or division by zero when T == 0.",
        "Insufficient output precision: print with fixed << setprecision(12) to satisfy 10^-9 error tolerance."
      ],
      "complexity": {
        "time": "O(R * S * P) (~10^6 states)",
        "space": "O(R * S * P) (static double dp[101][101][101])"
      },
      "code": {
        "lang": "cpp",
        "title": "Codeforces 540D - Bad Luck Island (Push Probability DP)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int R, S, P;\n    cin >> R >> S >> P;\n\n    static double dp[101][101][101] = {};\n    dp[R][S][P] = 1.0;\n\n    for (int r = R; r >= 0; r--) {\n        for (int s = S; s >= 0; s--) {\n            for (int p = P; p >= 0; p--) {\n                if (r == 0 && s == 0) continue;\n                if (s == 0 && p == 0) continue;\n                if (p == 0 && r == 0) continue;\n\n                double cur = dp[r][s][p];\n                if (cur == 0.0) continue;\n\n                double T = (double)r*s + (double)s*p + (double)p*r;\n                if (T == 0) continue;\n\n                if (r > 0 && s > 0)\n                    dp[r][s-1][p] += cur * (r * s) / T;\n                if (s > 0 && p > 0)\n                    dp[r][s][p-1] += cur * (s * p) / T;\n                if (p > 0 && r > 0)\n                    dp[r-1][s][p] += cur * (p * r) / T;\n            }\n        }\n    }\n\n    double pr = 0, ps = 0, pp = 0;\n    for (int i = 1; i <= R; i++) pr += dp[i][0][0];\n    for (int i = 1; i <= S; i++) ps += dp[0][i][0];\n    for (int i = 1; i <= P; i++) pp += dp[0][0][i];\n\n    cout << fixed << setprecision(12)\n         << pr << \" \" << ps << \" \" << pp << \"\\n\";\n}"
      },
      "applications": [
        "Conditioning Markov/absorption DPs on state-changing transitions to eliminate self-loops",
        "Multi-species stochastic elimination problems"
      ],
      "cfProblems": [
        {
          "name": "Bad Luck Island",
          "code": "540D",
          "note": "Source problem (Rating 1900): 3-species rock-paper-scissors absorption probabilities.",
          "url": "https://codeforces.com/problemset/problem/540/D"
        }
      ]
    },
    {
      "id": "maths-battling-with-numbers",
      "folder": "Maths",
      "title": "Battling with Numbers",
      "sourceFile": "Maths/Battling with Numbers.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "1866B",
      "rating": 1400,
      "tags": [
        "combinatorics",
        "math",
        "number-theory",
        "prime-factorization"
      ],
      "summary": "Codeforces 1866B: Given prime factorizations of X and Y, count ordered positive pairs (p, q) with LCM(p, q) = X and GCD(p, q) = Y modulo 998244353 by analyzing min/max exponents independently for each prime.",
      "sections": [
        {
          "heading": "Problem Statement & Prime-wise Reduction",
          "bullets": [
            "X = Π A_i^{B_i} and Y = Π C_j^{D_j} are given in sorted prime-factorized form (N, M <= 10^5; A_i, C_j <= 2*10^6; B_i, D_j <= 10^5).",
            "Necessary condition: Y must divide X, otherwise answer is 0.",
            "For any prime r with exponent B in X, D in Y, α in p, β in q: min(α, β) = D and max(α, β) = B.",
            "Primes are completely independent, so Answer = Π (ways per prime) mod 998244353."
          ],
          "formula": "min(α, β) = D,  max(α, β) = B  =>  Answer = Π_p ways(p) mod 998244353",
          "table": {
            "headers": [
              "Condition",
              "Ways",
              "Ordered Pairs (α, β)"
            ],
            "rows": [
              [
                "D > B (includes prime only in Y)",
                "0",
                "Impossible"
              ],
              [
                "D = B",
                "1",
                "(B, B)"
              ],
              [
                "D < B (includes prime only in X, D = 0)",
                "2",
                "(B, D) or (D, B)"
              ]
            ]
          }
        },
        {
          "heading": "Two-Pointer Merge Algorithm",
          "bullets": [
            "Since A[] and C[] are already strictly increasing, run a two-pointer merge over i in [0..N-1] and j in [0..M-1].",
            "Prime only in X (A[i] < C[j] or j == M): D = 0 < B => multiply ans by 2 mod 998244353.",
            "Prime only in Y (C[j] < A[i] or i == N): D > 0 = B => output 0 immediately.",
            "Prime in both (A[i] == C[j]): if D[j] > B[i] output 0; if D[j] < B[i] multiply ans by 2; if D[j] == B[i] multiply by 1."
          ]
        }
      ],
      "pitfalls": [
        "Forgetting that (p, q) are ordered pairs—distinct exponents D < B give 2 choices, while D == B gives only 1.",
        "Failing to check primes present in Y but missing in X (output must be 0).",
        "Using modulo 10^9 + 7 out of habit instead of the problem's 998244353."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Codeforces 1866B - Battling with Numbers",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 998244353;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int N;\n    cin >> N;\n    vector<int> A(N), B(N);\n    for (int i = 0; i < N; i++) cin >> A[i];\n    for (int i = 0; i < N; i++) cin >> B[i];\n\n    int M;\n    cin >> M;\n    vector<int> C(M), D(M);\n    for (int i = 0; i < M; i++) cin >> C[i];\n    for (int i = 0; i < M; i++) cin >> D[i];\n\n    long long ans = 1;\n\n    int i = 0, j = 0;\n    while (i < N || j < M) {\n        if (j == M || (i < N && A[i] < C[j])) {\n            // Prime only in X\n            // D = 0, B > 0 -> contributes 2\n            ans = (ans * 2) % MOD;\n            i++;\n        } else if (i == N || C[j] < A[i]) {\n            // Prime in Y but not in X -> impossible\n            cout << 0 << \"\\n\";\n            return 0;\n        } else {\n            // Same prime\n            int b = B[i];\n            int d = D[j];\n            if (d > b) {\n                cout << 0 << \"\\n\";\n                return 0;\n            }\n            if (d < b) {\n                ans = (ans * 2) % MOD;\n            }\n            // else d == b -> multiply by 1\n            i++;\n            j++;\n        }\n    }\n\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Decomposing GCD/LCM pair-counting problems independently over prime exponents"
      ],
      "cfProblems": [
        {
          "name": "Battling with Numbers",
          "code": "1866B",
          "note": "Source problem (Rating 1400): counting pairs (p, q) with fixed LCM and GCD.",
          "url": "https://codeforces.com/problemset/problem/1866/B"
        }
      ]
    },
    {
      "id": "maths-factorization",
      "folder": "Maths",
      "title": "Factorization (Sequences with Fixed Product)",
      "sourceFile": "Maths/Factorization.pdf",
      "kind": "problem",
      "platform": "AtCoder",
      "problemCode": "ABC110-D",
      "rating": null,
      "tags": [
        "prime-factorization",
        "stars-and-bars",
        "combinatorics",
        "product-rule",
        "atcoder"
      ],
      "summary": "Counts positive integer sequences a_1 * ... * a_N = M modulo 10^9+7 by decomposing M into prime powers p_j^(e_j) and multiplying independent Stars-and-Bars counts C(e_j + N - 1, N - 1).",
      "sections": [
        {
          "heading": "Problem Statement & Constraints",
          "bullets": [
            "Given positive integers N and M (1 <= N <= 10^5, 1 <= M <= 10^9), count sequences a = (a_1, ..., a_N) of positive integers with a_1 * a_2 * ... * a_N = M modulo 10^9 + 7."
          ]
        },
        {
          "heading": "Prime Independence & Stars and Bars Reduction",
          "bullets": [
            "Key transformation: multiplication constraints become addition constraints after prime factorization.",
            "Factor M = p_1^(e_1) * p_2^(e_2) * ... * p_k^(e_k) (e.g., 12 = 2^2 * 3^1).",
            "For each prime p_j, let x_i >= 0 be the exponent of p_j in a_i; then x_1 + x_2 + ... + x_N = e_j.",
            "By Stars and Bars, distributing e_j identical prime copies across N positions takes C(e_j + N - 1, N - 1) ways.",
            "Since each prime's exponent distribution is independent, multiply across all prime factors by the Product Rule."
          ],
          "formula": "\\text{Answer} = \\prod_{j=1}^{k} \\binom{e_j + N - 1}{N - 1} \\pmod{10^9 + 7}"
        }
      ],
      "pitfalls": [
        "Do not forget the leftover prime factor check if (M > 1) after trial division up to sqrt(M); its exponent is 1, contributing C(1 + N - 1, N - 1) = N.",
        "Precomputation bound MAXN must accommodate N + max_exponent (for N <= 10^5 and M <= 10^9, max e_j <= 29, so MAXN = 200000 is safe).",
        "Use long long p in for (long long p = 2; p * p <= M; p++) to avoid p * p overflow if M were larger."
      ],
      "complexity": {
        "time": "O(MAXN + log MOD + sqrt(M))",
        "space": "O(MAXN)"
      },
      "code": {
        "lang": "cpp",
        "title": "AtCoder ABC110-D - Factorization",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\nstatic const int MAXN = 200000; // enough for N + max exponent\n\nlong long fact[MAXN + 1], invfact[MAXN + 1];\n\nlong long modpow(long long a, long long b) {\n    long long res = 1;\n    while (b) {\n        if (b & 1) res = res * a % MOD;\n        a = a * a % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid precompute() {\n    fact[0] = 1;\n    for (int i = 1; i <= MAXN; i++)\n        fact[i] = fact[i - 1] * i % MOD;\n\n    invfact[MAXN] = modpow(fact[MAXN], MOD - 2);\n    for (int i = MAXN; i > 0; i--)\n        invfact[i - 1] = invfact[i] * i % MOD;\n}\n\nlong long nCr(int n, int r) {\n    if (r < 0 || r > n) return 0;\n    return fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    precompute();\n\n    long long N, M;\n    cin >> N >> M;\n\n    long long ans = 1;\n\n    for (long long p = 2; p * p <= M; p++) {\n        if (M % p == 0) {\n            int cnt = 0;\n            while (M % p == 0) {\n                M /= p;\n                cnt++;\n            }\n            ans = ans * nCr(cnt + N - 1, N - 1) % MOD;\n        }\n    }\n\n    // If M is still > 1, it's a prime\n    if (M > 1) {\n        ans = ans * nCr(1 + N - 1, N - 1) % MOD;\n    }\n\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Counting multiplicative tuples/arrays, divisor products, and GCD/LCM-constrained sequences by splitting over prime exponents"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-fibonacci-numbers",
      "folder": "Maths",
      "title": "Fibonacci Numbers",
      "sourceFile": "Maths/Fibonacci Numbers.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1722",
      "rating": null,
      "tags": [
        "fibonacci",
        "matrix-exponentiation",
        "linear-recurrence",
        "dp",
        "cses"
      ],
      "summary": "Computes the n-th Fibonacci number F_n mod (10^9+7) for 0 <= n <= 10^18 in O(log n) using 2x2 matrix exponentiation on the state vector [F(n), F(n-1)]^T.",
      "sections": [
        {
          "heading": "Problem Statement & Constraints",
          "bullets": [
            "Definition: F_0 = 0, F_1 = 1, F_n = F_{n-2} + F_{n-1}.",
            "Input: single integer n (0 <= n <= 10^18). Output: F_n mod (10^9 + 7).",
            "Example: n = 10 -> 55.",
            "Linear O(n) loop F[i] = F[i-1] + F[i-2] is impossible for n = 10^18; logarithmic O(log n) transition jumping is required."
          ],
          "formula": "F_0 = 0,\\; F_1 = 1,\\; F_n = F_{n-1} + F_{n-2} \\pmod{10^9 + 7}"
        },
        {
          "heading": "State Vector & Matrix Transition",
          "bullets": [
            "Think in terms of minimum state needed for the next step: S(n) = [F(n), F(n-1)]^T.",
            "Transition S(n+1) = M * S(n) gives S(n) = M^(n-1) * S(1) for n >= 1.",
            "Base state: S(1) = [F_1, F_0]^T = [1, 0]^T, so F_n equals the first entry of M^(n-1) * S(1) = (M^(n-1))[0][0].",
            "Special cases: n = 0 -> output 0; n = 1 -> output 1."
          ],
          "formula": "S(n) = \\begin{bmatrix} F(n) \\\\ F(n-1) \\end{bmatrix}, \\quad M = \\begin{bmatrix} 1 & 1 \\\\ 1 & 0 \\end{bmatrix}, \\quad S(n) = M^{n-1} \\begin{bmatrix} 1 \\\\ 0 \\end{bmatrix}"
        }
      ],
      "pitfalls": [
        "Explicitly handle n == 0 and n == 1 before calling matrix_power(M, n - 1), since exp = n - 1 would be negative when n = 0.",
        "Zero-initialize Matrix C in multiply() (memset(C.a, 0, sizeof(C.a))) and initialize all 4 entries of the identity matrix in matrix_power().",
        "Take % MOD after each accumulated product inside multiply() to avoid overflow (note: up to 2 terms of (MOD-1)^2 < 2e18 fit in signed 64-bit, and taking % MOD each iteration stays < 10^18)."
      ],
      "complexity": {
        "time": "O(log n) (specifically 8 * log2(n) operations for 2x2 matrices)",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1722 - Fibonacci Numbers (Matrix Exponentiation)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\nconst ll MOD = 1000000007;\n\n// 2x2 matrix\nstruct Matrix {\n    ll a[2][2];\n};\n\n// Multiply two 2x2 matrices\nMatrix multiply(Matrix A, Matrix B) {\n    Matrix C;\n    memset(C.a, 0, sizeof(C.a));\n\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            for (int k = 0; k < 2; k++) {\n                C.a[i][j] = (C.a[i][j] + A.a[i][k] * B.a[k][j]) % MOD;\n            }\n        }\n    }\n    return C;\n}\n\n// Fast exponentiation of matrix\nMatrix matrix_power(Matrix base, long long exp) {\n    // Identity matrix\n    Matrix result;\n    result.a[0][0] = 1; result.a[0][1] = 0;\n    result.a[1][0] = 0; result.a[1][1] = 1;\n\n    while (exp > 0) {\n        if (exp & 1)\n            result = multiply(result, base);\n        base = multiply(base, base);\n        exp >>= 1;\n    }\n    return result;\n}\n\nint main() {\n    long long n;\n    cin >> n;\n\n    if (n == 0) {\n        cout << 0 << \"\\n\";\n        return 0;\n    }\n    if (n == 1) {\n        cout << 1 << \"\\n\";\n        return 0;\n    }\n\n    Matrix M;\n    M.a[0][0] = 1; M.a[0][1] = 1;\n    M.a[1][0] = 1; M.a[1][1] = 0;\n\n    Matrix Mn = matrix_power(M, n - 1);\n\n    // S(1) = [1, 0]\n    ll Fn = (Mn.a[0][0] * 1 + Mn.a[0][1] * 0) % MOD;\n    cout << Fn << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Template for any order-2 linear recurrence (tiling, staircase DP)",
        "Fast nth Fibonacci queries up to n = 10^18"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-graph-paths-i",
      "folder": "Maths",
      "title": "Graph Paths I",
      "sourceFile": "Maths/Graph Paths I.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1723",
      "rating": null,
      "tags": [
        "graphs",
        "matrix-exponentiation",
        "adjacency-matrix",
        "path-counting",
        "cses"
      ],
      "summary": "Counts directed paths from node 1 to node n of exact length k (k <= 10^9, n <= 100) modulo 10^9+7 by raising the graph's adjacency matrix M to the k-th power and reading M^k[0][n-1].",
      "sections": [
        {
          "heading": "Problem Statement & Constraints",
          "bullets": [
            "Given a directed graph with n nodes (1 <= n <= 100) and m edges (1 <= m <= n(n-1)), count paths from node 1 to node n with exactly k edges (1 <= k <= 10^9) modulo 10^9 + 7.",
            "Example: n=3, m=4, k=8 with edges 1->2, 2->3, 3->1, 3->2 yields 2 paths (1->2->3->1->2->3->1->2->3 and 1->2->3->2->3->2->3->2->3)."
          ]
        },
        {
          "heading": "DP to Adjacency Matrix Powering",
          "bullets": [
            "Standard DP: dp[len][v] = number of ways to reach v using len edges; dp[len+1][to] += dp[len][from]. Fails directly because k <= 10^9.",
            "Pack node counts at step t into state vector S(t) of size n. Each edge u -> v adds S(t)[u] to S(t+1)[v], giving linear transition S(t+1)[v] = sum_{u -> v} S(t)[u].",
            "Key insight: matrix exponentiation on graphs = powering the adjacency matrix (M[u][v] = count of directed edges u -> v; row-to-column convention yields answer M^k[0][n-1]).",
            "Initial state S(0) = [1, 0, 0, ..., 0]^T (at node 1 with 0 edges)."
          ],
          "formula": "S(t+1)[v] = \\sum_{u \\to v} S(t)[u], \\qquad M[v][u] = \\begin{cases} \\text{edges } u \\to v, & \\text{if edge exists} \\\\ 0, & \\text{otherwise} \\end{cases}"
        }
      ],
      "pitfalls": [
        "Increment M.a[u][v] = (M.a[u][v] + 1) % MOD rather than setting = 1 so parallel/multi-edges between the same (u, v) are counted accurately.",
        "Convert 1-indexed input vertices (u, v) to 0-indexed (u--, v--).",
        "Skip zero entries via if (A.a[i][k] == 0) continue; in i-k-j loop order for faster constant factor."
      ],
      "complexity": {
        "time": "O(n^3 log k)",
        "space": "O(n^2)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1723 - Graph Paths I (Adjacency Matrix Exponentiation)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\nconst ll MOD = 1000000007;\n\nstruct Matrix {\n    int n;\n    vector<vector<ll>> a;\n    Matrix(int n) : n(n) {\n        a.assign(n, vector<ll>(n, 0));\n    }\n};\n\n// Multiply two matrices\nMatrix multiply(const Matrix &A, const Matrix &B) {\n    int n = A.n;\n    Matrix C(n);\n\n    for (int i = 0; i < n; i++) {\n        for (int k = 0; k < n; k++) {\n            if (A.a[i][k] == 0) continue;\n            for (int j = 0; j < n; j++) {\n                C.a[i][j] = (C.a[i][j] + A.a[i][k] * B.a[k][j]) % MOD;\n            }\n        }\n    }\n    return C;\n}\n\n// Fast matrix exponentiation\nMatrix matrix_power(Matrix base, long long exp) {\n    int n = base.n;\n    Matrix result(n);\n\n    // Identity matrix\n    for (int i = 0; i < n; i++)\n        result.a[i][i] = 1;\n\n    while (exp > 0) {\n        if (exp & 1)\n            result = multiply(result, base);\n        base = multiply(base, base);\n        exp >>= 1;\n    }\n    return result;\n}\n\nint main() {\n    int n, m;\n    long long k;\n    cin >> n >> m >> k;\n\n    Matrix M(n);\n\n    for (int i = 0; i < m; i++) {\n        int u, v;\n        cin >> u >> v;\n        u--; v--;\n        M.a[u][v] = (M.a[u][v] + 1) % MOD;\n    }\n\n    Matrix Mk = matrix_power(M, k);\n\n    // Initial state: S(0) = [1, 0, 0, ...]\n    // We want S(k)[n-1]\n    ll answer = Mk.a[0][n - 1];\n    cout << answer << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Counting fixed-length walks in directed/undirected graphs or state machines",
        "Extendable to at-most-k-edge walks by adding a self-loop sink node"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-graph-paths-ii",
      "folder": "Maths",
      "title": "Graph Paths II",
      "sourceFile": "Maths/Graph Paths II.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1724",
      "rating": null,
      "tags": [
        "graphs",
        "matrix-exponentiation",
        "min-plus-semiring",
        "shortest-path",
        "cses"
      ],
      "summary": "Finds the minimum-weight path from node 1 to node n using exactly k edges (k <= 10^9, n <= 100) via min-plus (tropical) matrix exponentiation C[i][j] = min_k(A[i][k] + B[k][j]).",
      "sections": [
        {
          "heading": "Problem Statement & Shortest-Path DP",
          "bullets": [
            "Directed weighted graph with 1 <= n <= 100, 1 <= m <= n(n-1), 1 <= k <= 10^9, edge weights 1 <= c <= 10^9; output minimum path length from 1 to n with exactly k edges, or -1 if none.",
            "Example: n=3, m=4, k=8 with edges (1,2,5), (2,3,4), (3,1,1), (3,2,2) -> Output 27.",
            "DP: dp[t][v] = min cost to reach v using t edges; base dp[0][1] = 0, dp[0][v] = INF (v != 1); transition dp[t+1][v] = min_{u -> v}(dp[t][u] + w(u, v))."
          ],
          "formula": "dp[t+1][v] = \\min_{u \\to v}\\bigl(dp[t][u] + w(u, v)\\bigr)"
        },
        {
          "heading": "Min-Plus Matrix Multiplication",
          "bullets": [
            "Pack state at step t into vector S(t) = [dp[t][1], ..., dp[t][n]]^T.",
            "Transition matrix M has M[u][v] = min weight of edge u -> v (or INF if no edge); one step is S(t+1)[v] = min_u(S(t)[u] + M[u][v]).",
            "Replace standard (+, *) matrix product with (min, +): C[i][j] = min_k(A[i][k] + B[k][j]).",
            "Min-plus multiplication represents path concatenation and is associative, so M^t gives minimum cost using exactly t edges."
          ],
          "formula": "C[i][j] = \\min_k \\bigl(A[i][k] + B[k][j]\\bigr), \\qquad M[u][v] = \\begin{cases} w(u, v), & \\text{if } u \\to v \\text{ exists} \\\\ \\infty, & \\text{otherwise} \\end{cases}",
          "table": {
            "headers": [
              "Matrix Power",
              "Meaning"
            ],
            "rows": [
              [
                "M^1",
                "Minimum cost using 1 edge"
              ],
              [
                "M^2",
                "Minimum cost using 2 edges"
              ],
              [
                "M^3",
                "Minimum cost using 3 edges"
              ],
              [
                "M^k",
                "Minimum cost using k edges"
              ]
            ]
          }
        }
      ],
      "pitfalls": [
        "Identity matrix in min-plus semiring has 0 on the main diagonal (result.a[i][i] = 0) and INF everywhere else (NOT 1 and 0!).",
        "Set INF = 4e18 so it exceeds the maximum valid path weight (k * c <= 10^18) while remaining safely below LLONG_MAX / 2 so INF + INF does not overflow.",
        "Guard with if (A.a[i][k] == INF) continue; and if (B.a[k][j] == INF) continue; before adding A.a[i][k] + B.a[k][j].",
        "Use M.a[u][v] = min(M.a[u][v], w); to keep the lightest edge when multiple edges exist between (u, v).",
        "Check if (ans >= INF / 2) ans = -1; when no path of exact length k exists."
      ],
      "complexity": {
        "time": "O(n^3 log k)",
        "space": "O(n^2)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1724 - Graph Paths II (Min-Plus Matrix Exponentiation)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing ll = long long;\nconst ll INF = (ll)4e18;\n\nstruct Matrix {\n    int n;\n    vector<vector<ll>> a;\n    Matrix(int n) : n(n) {\n        a.assign(n, vector<ll>(n, INF));\n    }\n};\n\n// Min-plus matrix multiplication\nMatrix multiply(const Matrix &A, const Matrix &B) {\n    int n = A.n;\n    Matrix C(n);\n\n    for (int i = 0; i < n; i++) {\n        for (int k = 0; k < n; k++) {\n            if (A.a[i][k] == INF) continue;\n            for (int j = 0; j < n; j++) {\n                if (B.a[k][j] == INF) continue;\n                C.a[i][j] = min(C.a[i][j], A.a[i][k] + B.a[k][j]);\n            }\n        }\n    }\n    return C;\n}\n\n// Fast exponentiation\nMatrix matrix_power(Matrix base, long long exp) {\n    int n = base.n;\n    Matrix result(n);\n\n    // Identity matrix (0 on diagonal, INF elsewhere)\n    for (int i = 0; i < n; i++)\n        result.a[i][i] = 0;\n\n    while (exp > 0) {\n        if (exp & 1)\n            result = multiply(result, base);\n        base = multiply(base, base);\n        exp >>= 1;\n    }\n    return result;\n}\n\nint main() {\n    int n, m;\n    long long k;\n    cin >> n >> m >> k;\n\n    Matrix M(n);\n\n    for (int i = 0; i < m; i++) {\n        int u, v;\n        ll w;\n        cin >> u >> v >> w;\n        u--; v--;\n        M.a[u][v] = min(M.a[u][v], w);\n    }\n\n    Matrix Mk = matrix_power(M, k);\n\n    ll ans = Mk.a[0][n - 1];\n    if (ans >= INF / 2) ans = -1;\n\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Shortest/longest path of exact length k on weighted graphs",
        "Dynamic programming problems whose transition uses min/max + constant addition"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-kyoya-and-colored-balls",
      "folder": "Maths",
      "title": "Kyoya and Colored Balls",
      "sourceFile": "Maths/Kyoya and Colored Balls.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "553A",
      "rating": 1500,
      "tags": [
        "combinatorics",
        "dp",
        "math",
        "stars-and-bars"
      ],
      "summary": "Codeforces 553A (554C): Count ways to draw k colors of indistinguishable balls (total n <= 1000) such that the last ball of color i precedes the last ball of color i+1, solved incrementally via Stars and Bars.",
      "sections": [
        {
          "heading": "Problem Statement & Key Insight",
          "bullets": [
            "k colors (1 <= k <= 1000), color i has c_i identical balls, sum(c_i) <= 1000. Output ways mod 10^9 + 7 (Sample 1: [2,2,1] -> 3; Sample 2: [1,2,3,4] -> 1680).",
            "Constraint: last(1) < last(2) < ... < last(k), where last(i) is the position of the final ball of color i.",
            "This does NOT mean all balls of color 1 appear before color 2; balls can interleave freely as long as their last balls L1, L2, ..., Lk stay ordered."
          ]
        },
        {
          "heading": "Incremental Stars and Bars Construction",
          "bullets": [
            "Process colors 1 -> 2 -> ... -> k. When placing color i, the previous S = c_1 + ... + c_{i-1} balls are already arranged (ending with L_{i-1}).",
            "Fix the last ball L_i of color i at the end of the current prefix (forced after L_{i-1}, so 1 choice for L_i).",
            "Place the remaining c_i - 1 identical balls of color i into the S + 1 gaps formed by the S existing balls (before/between/after the S stars).",
            "By Stars and Bars (y_1 + ... + y_{S+1} = c_i - 1, y_j >= 0), there are C(S + c_i - 1, c_i - 1) ways."
          ],
          "formula": "Answer = Π_{i=1..k} C(S_{i-1} + c_i - 1, c_i - 1) mod (10^9 + 7),  where S_{i-1} = Σ_{j=1..i-1} c_j",
          "diagramNote": "Visual Stars and Bars: S already-placed balls act as S stars '* * ... *', creating S + 1 insertion gaps '| * | * | ... | * |' for the c_i - 1 remaining balls of color i."
        }
      ],
      "pitfalls": [
        "Misreading the condition as grouping colors sequentially instead of only ordering their final occurrences L_1 < L_2 < ... < L_k.",
        "Note typo in the PDF's rendered Final Formula image, which writes '+ c_{i-1}' in the numerator of nCr; the true numerator (matching the derivation and code) is S_{i-1} + c_i - 1.",
        "Setting MAXN too small; total balls can reach 1000 so factorials up to at least 1000 (code uses 2000) are needed."
      ],
      "complexity": {
        "time": "O(MAXN + k) (MAXN = 2000)",
        "space": "O(MAXN)"
      },
      "code": {
        "lang": "cpp",
        "title": "Codeforces 553A - Kyoya and Colored Balls",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\nstatic const int MAXN = 2000;\n\nlong long fact[MAXN + 1], invfact[MAXN + 1];\n\nlong long modpow(long long a, long long b) {\n    long long res = 1;\n    while (b) {\n        if (b & 1) res = res * a % MOD;\n        a = a * a % MOD;\n        b >>= 1;\n    }\n    return res;\n}\n\nvoid precompute() {\n    fact[0] = 1;\n    for (int i = 1; i <= MAXN; i++)\n        fact[i] = fact[i - 1] * i % MOD;\n\n    invfact[MAXN] = modpow(fact[MAXN], MOD - 2);\n    for (int i = MAXN; i > 0; i--)\n        invfact[i - 1] = invfact[i] * i % MOD;\n}\n\nlong long nCr(int n, int r) {\n    if (r < 0 || r > n) return 0;\n    return fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    precompute();\n\n    int k;\n    cin >> k;\n\n    long long ans = 1;\n    int S = 0;\n\n    for (int i = 1; i <= k; i++) {\n        int ci;\n        cin >> ci;\n\n        ans = ans * nCr(S + ci - 1, ci - 1) % MOD;\n        S += ci;\n    }\n\n    cout << ans << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Incremental multinomial / Stars-and-Bars counting with relative ordering constraints on final elements"
      ],
      "cfProblems": [
        {
          "name": "Kyoya and Colored Balls",
          "code": "553A",
          "note": "Source problem (Rating 1500, also Div.2 554C): incremental placement before last-ball anchors.",
          "url": "https://codeforces.com/problemset/problem/553/A"
        }
      ]
    },
    {
      "id": "maths-sum-of-divisors",
      "folder": "Maths",
      "title": "Sum of Divisors",
      "sourceFile": "Maths/Sum of Divisors.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1082",
      "rating": null,
      "tags": [
        "sum-of-divisors",
        "harmonic-lemma",
        "quotient-grouping",
        "number-theory",
        "cses"
      ],
      "summary": "Computes S(n) = sum_{i=1}^n sigma(i) mod (10^9+7) for 1 <= n <= 10^12 in O(sqrt(n)) by inverting the sum to sum_{d=1}^n d * floor(n/d) and grouping ranges [d, r] with constant quotient q = floor(n/d).",
      "sections": [
        {
          "heading": "Problem Statement & Double-Counting Rewrite",
          "bullets": [
            "Let sigma(i) be the sum of all positive divisors of i (e.g., sigma(12) = 1+2+3+4+6+12 = 28).",
            "Goal: compute S(n) = sum_{i=1}^n sigma(i) mod (10^9 + 7) for 1 <= n <= 10^12.",
            "Flip contribution perspective: each divisor d divides multiples d, 2d, 3d, ... <= n, contributing to exactly floor(n/d) values of i.",
            "Therefore S(n) = sum_{d=1}^n d * floor(n / d)."
          ],
          "formula": "S(n) = \\sum_{i=1}^{n} \\sigma(i) = \\sum_{d=1}^{n} d \\left\\lfloor \\frac{n}{d} \\right\\rfloor"
        },
        {
          "heading": "Harmonic Block Grouping (O(sqrt(n)))",
          "bullets": [
            "Even for n = 10^12, floor(n/d) changes only ~2*sqrt(n) (~2*10^6) times.",
            "For current d, quotient q = n / d and last d with the same quotient is r = n / q.",
            "Block [d, r] contributes q * sum_{k=d}^r k = q * (r - d + 1) * (d + r) / 2 modulo 10^9 + 7.",
            "Arithmetic progression / 2 mod odd MOD: compute res = ((R-L+1) % MOD) * (((L % MOD) + (R % MOD)) % MOD) % MOD, then if res is even divide by 2, else (res + MOD) / 2."
          ],
          "formula": "q = \\left\\lfloor \\frac{n}{d} \\right\\rfloor, \\quad r = \\left\\lfloor \\frac{n}{q} \\right\\rfloor, \\quad \\text{sum}(L, R) = \\frac{(R - L + 1)(L + R)}{2} \\pmod{10^9 + 7}",
          "table": {
            "headers": [
              "d (n=20)",
              "floor(20 / d)"
            ],
            "rows": [
              [
                "1",
                "20"
              ],
              [
                "2",
                "10"
              ],
              [
                "3",
                "6"
              ],
              [
                "4",
                "5"
              ],
              [
                "5",
                "4"
              ],
              [
                "6",
                "3"
              ],
              [
                "7..10",
                "2"
              ],
              [
                "11..20",
                "1"
              ]
            ]
          }
        }
      ],
      "pitfalls": [
        "Because L and R can be up to 10^12, computing (R - L + 1) * (L + R) before taking % MOD overflows 64-bit long long (~10^24); reduce cnt and sumLR modulo MOD first.",
        "The parity trick if (res % 2 == 0) res /= 2; else res = (res + MOD) / 2; works only because MOD = 10^9 + 7 is odd and 0 <= res < MOD.",
        "Take q % MOD before multiplying by sumD, since q can be up to 10^12 and sumD * q without reducing q could approach 10^21 and overflow."
      ],
      "complexity": {
        "time": "O(sqrt(n))",
        "space": "O(1)"
      },
      "code": {
        "lang": "cpp",
        "title": "CSES 1082 - Sum of Divisors (Harmonic Quotient Grouping)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstatic const long long MOD = 1000000007;\n\n// Computes sum of integers from L to R modulo MOD\n// sum = (R-L+1)*(L+R)/2\nlong long range_sum(long long L, long long R) {\n    long long cnt = (R - L + 1) % MOD;\n    long long sumLR = ( (L % MOD) + (R % MOD) ) % MOD;\n\n    // multiply safely, handle /2 under mod\n    long long res = (cnt * sumLR) % MOD;\n\n    // divide by 2 modulo MOD\n    if (res % 2 == 0) res /= 2;\n    else res = (res + MOD) / 2;\n\n    return res % MOD;\n}\n\nint main() {\n    long long n;\n    cin >> n;\n\n    long long ans = 0;\n    long long d = 1;\n\n    while (d <= n) {\n        long long q = n / d;          // floor(n/d)\n        long long r = n / q;          // last d giving same q\n\n        long long sumD = range_sum(d, r);\n        ans = (ans + (sumD * (q % MOD)) % MOD) % MOD;\n\n        d = r + 1;\n    }\n\n    cout << ans % MOD;\n}"
      },
      "applications": [
        "Evaluating divisor sum prefixes and floor-quotient series up to n = 10^12"
      ],
      "cfProblems": []
    },
    {
      "id": "maths-wet-shark-and-flowers",
      "folder": "Maths",
      "title": "Wet Shark and Flowers",
      "sourceFile": "Maths/Wet Shark and Flowers.pdf",
      "kind": "problem",
      "platform": "Codeforces",
      "problemCode": "621C",
      "rating": 1700,
      "tags": [
        "combinatorics",
        "math",
        "number-theory",
        "probabilities"
      ],
      "summary": "Codeforces 621C: Compute the expected total payout across n sharks in a circle where neighboring sharks (i, j) each receive 1000 dollars if prime p divides s_i * s_j, solved in O(n) using linearity of expectation and prime divisibility.",
      "sections": [
        {
          "heading": "Problem Statement & Linearity of Expectation",
          "bullets": [
            "n sharks (3 <= n <= 10^5) sit in a circle; shark i picks s_i uniformly at random from [l_i, r_i] (1 <= l_i <= r_i <= 10^9), independently.",
            "Given prime p (2 <= p <= 10^9), whenever p | (s_i * s_j) for neighboring pair (i, j), both sharks receive 1000 (pair total = 2000). Required error <= 10^-6.",
            "Let X = Σ X_{i,j} over the n adjacent pairs (0,1)..(n-1,0). By linearity of expectation (valid despite overlapping pairs sharing a shark), E[X] = Σ E[X_{i,j}]."
          ],
          "formula": "E[X] = Σ_{i=0..n-1} 2000 * P(p | s_i * s_{(i+1)%n})"
        },
        {
          "heading": "Prime Divisibility & Pair Probability",
          "bullets": [
            "Crucial prime property: since p is prime, p | (s_i * s_j) <=> (p | s_i) OR (p | s_j).",
            "Count multiples of p in [l_i, r_i]: cnt_i = floor(r_i / p) - floor((l_i - 1) / p), len_i = r_i - l_i + 1, so q_i = P(p | s_i) = cnt_i / len_i.",
            "Using independence of s_i and s_j and inclusion-exclusion: P(p | s_i OR p | s_j) = q_i + q_j - q_i * q_j (equivalently 1 - (1 - q_i)(1 - q_j)).",
            "Sum (q_i + q_j - q_i * q_j) over all n circular pairs and multiply by 2000.0."
          ],
          "formula": "q_i = (floor(r_i/p) - floor((l_i-1)/p)) / (r_i - l_i + 1);  E[X_{i,j}] = 2000 * (q_i + q_j - q_i * q_j)"
        }
      ],
      "pitfalls": [
        "Treating p | (s_i * s_j) as equivalent to (p | s_i OR p | s_j) without noticing this requires p to be prime.",
        "Multiplying by 1000 instead of 2000 (each of the two sharks in a satisfied pair gets 1000 dollars), or forgetting the wrap-around pair (n-1, 0).",
        "Using 32-bit int for l, r, p (up to 10^9) or integer division cnt / len instead of floating-point division.",
        "Printing without sufficient precision (use fixed << setprecision(10))."
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(n) (or O(1) keeping only previous and first q)"
      },
      "code": {
        "lang": "cpp",
        "title": "Codeforces 621C - Wet Shark and Flowers",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long p;\n    cin >> n >> p;\n\n    vector<double> q(n);\n    for (int i = 0; i < n; i++) {\n        long long l, r;\n        cin >> l >> r;\n\n        long long cnt = r / p - (l - 1) / p;\n        long long len = r - l + 1;\n\n        q[i] = (double)cnt / (double)len;\n    }\n\n    double expected = 0.0;\n    for (int i = 0; i < n; i++) {\n        int j = (i + 1) % n;\n        expected += q[i] + q[j] - q[i] * q[j];\n    }\n\n    expected *= 2000.0;\n    cout << fixed << setprecision(10) << expected << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Expected value over cyclic/graph edges where overlapping vertices do not affect linearity of expectation",
        "Counting multiples in [l, r] in O(1) for probabilistic divisibility"
      ],
      "cfProblems": [
        {
          "name": "Wet Shark and Flowers",
          "code": "621C",
          "note": "Source problem (Rating 1700): circular pair expectation via linearity and prime divisibility.",
          "url": "https://codeforces.com/problemset/problem/621/C"
        }
      ]
    },
    {
      "id": "nt-chinese-remainder-theorem",
      "folder": "number_theory",
      "title": "Chinese Remainder Theorem",
      "sourceFile": "number_theory/Chinese Remainder Theorem.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "chinese-remainder-theorem",
        "number-theory",
        "modular-arithmetic",
        "extended-gcd"
      ],
      "summary": "The Chinese Remainder Theorem (CRT) guarantees a unique solution modulo M = Π m_i in [0, M-1] for a system of linear congruences x ≡ a_i (mod m_i) whenever all moduli m_i are pairwise coprime, constructed via M_i = M / m_i and modular inverses.",
      "sections": [
        {
          "heading": "Theorem Statement & Intuition",
          "bullets": [
            "Given x ≡ a_1 (mod m_1), ..., x ≡ a_n (mod m_n) with gcd(m_i, m_j) = 1 for all i != j, there is a unique solution modulo M = m_1 * m_2 * ... * m_n.",
            "Recall x ≡ a (mod n) means n | (x - a), i.e., x in {a + k*n | k in Z}.",
            "Example: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7). Listing progressions gives smallest solution x = 23, and general solution 23 + lcm(3,5,7)*k => x ≡ 23 (mod 105)."
          ],
          "formula": "x ≡ a_i (mod m_i) for i = 1..n  ==>  unique x (mod M),  M = Π m_i"
        },
        {
          "heading": "Constructive Existence & Uniqueness Proof",
          "bullets": [
            "Define M = Π m_i and M_i = M / m_i. Since moduli are pairwise coprime, gcd(M_i, m_i) = 1.",
            "By Bezout's Identity, M_i * x_i + m_i * y_i = 1, so x_i ≡ M_i^{-1} (mod m_i) (computed via Extended Euclid).",
            "Observe M_i ≡ 0 (mod m_j) for all j != i, while M_i * x_i ≡ 1 (mod m_i).",
            "Construct x = Σ a_i * M_i * inv_i (mod M), where inv_i = M_i^{-1} mod m_i; reducing mod m_j leaves only term j, giving a_j * 1 ≡ a_j (mod m_j).",
            "Uniqueness: if y is another solution, then m_i | (x - y) for every i, hence lcm(m_1..m_n) = M divides (x - y), so x ≡ y (mod M)."
          ],
          "formula": "x ≡ Σ_{i=1..n} (a_i * M_i * inv_i) (mod M),  where M_i = M / m_i,  M_i * inv_i ≡ 1 (mod m_i)"
        },
        {
          "heading": "Word Problem Example (Market Eggs)",
          "bullets": [
            "Statement: taking eggs out 2, 3, 4, 5, 6 at a time leaves 1 egg; 7 at a time leaves 0 (though the slide writes x ≡ 2 (mod 7)).",
            "Formulated congruences: x ≡ 1 (mod 2), x ≡ 1 (mod 3), x ≡ 1 (mod 4), x ≡ 1 (mod 5), x ≡ 1 (mod 6), and x ≡ 2 (mod 7) [or 0 (mod 7)].",
            "Notice 2, 3, 4, 5, 6 are NOT pairwise coprime: collapse them first to x ≡ 1 (mod lcm(2,3,4,5,6) = 60), then solve with mod 7."
          ]
        }
      ],
      "pitfalls": [
        "Applying the classical M_i * inv_i CRT formula directly when moduli are NOT pairwise coprime (mod_inverse returns -1 when gcd(M_i, m_i) != 1; use pairwise Generalized CRT with Extended GCD instead).",
        "Overflow in `a[i] * Mi % M * inv % M` when M exceeds ~3*10^9 (a[i]*Mi can exceed 64-bit long long; cast to `__int128` for M up to 10^18).",
        "Note two typos in the PDF slides: (1) uniqueness proof writes `(x - y) | m_1` instead of `m_1 | (x - y)`, and (2) the egg example prose says 'came out even' (mod 7 == 0 -> 301) while the equation writes `x ≡ 2 (mod 7)` (-> 121)."
      ],
      "complexity": {
        "time": "O(n) + Σ O(log m_i) = O(n log M_max)",
        "space": "O(n) for congruences (O(log M_max) recursion stack in extended_gcd)"
      },
      "code": {
        "lang": "cpp",
        "title": "CRT via Extended Euclidean Modular Inverse",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n// Function to find gcd and x, y such that ax + by = gcd(a, b)\nlong long extended_gcd(long long a, long long b, long long &x, long long &y) {\n    if (b == 0) {\n        x = 1; y = 0;\n        return a;\n    }\n    long long x1, y1;\n    long long g = extended_gcd(b, a % b, x1, y1);\n    x = y1;\n    y = x1 - y1 * (a / b);\n    return g;\n}\n\n// Modular inverse using Extended Euclid\nlong long mod_inverse(long long a, long long m) {\n    long long x, y;\n    long long g = extended_gcd(a, m, x, y);\n    if (g != 1) return -1; // inverse doesn't exist\n    return (x % m + m) % m;\n}\n\n// Chinese Remainder Theorem\nlong long chinese_remainder(vector<long long> a, vector<long long> m) {\n    long long M = 1;\n    for (auto val : m) M *= val;\n\n    long long x = 0;\n    for (int i = 0; i < a.size(); i++) {\n        long long Mi = M / m[i];\n        long long inv = mod_inverse(Mi, m[i]);\n        x = (x + a[i] * Mi % M * inv % M) % M;\n    }\n\n    return (x + M) % M; // ensure non-negative\n}\n\nint main() {\n    vector<long long> a = {2, 3, 2};\n    vector<long long> m = {3, 5, 7};\n\n    cout << \"x = \" << chinese_remainder(a, m) << \"\\n\";\n}"
      },
      "applications": [
        "Combining modular answers computed modulo coprime primes/prime powers (e.g., Lucas + CRT for nCr mod composite M)",
        "Solving systems of periodic events or arithmetic progressions"
      ],
      "cfProblems": [
        {
          "name": "Two Arithmetic Progressions",
          "code": "710D",
          "note": "Count integers in [L, R] satisfying two linear congruences via Generalized CRT / Extended GCD.",
          "url": "https://codeforces.com/problemset/problem/710/D"
        },
        {
          "name": "GCD Table",
          "code": "338D",
          "note": "Locate a subsegment in the GCD grid by formulating modular congruences and solving with Generalized CRT.",
          "url": "https://codeforces.com/problemset/problem/338/D"
        }
      ]
    },
    {
      "id": "nt-euclidean-algorithm",
      "folder": "number_theory",
      "title": "Euclidean Algorithm",
      "sourceFile": "number_theory/Euclidean Algorithm.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "gcd",
        "lcm",
        "euclidean-algorithm",
        "number-theory"
      ],
      "summary": "Computes GCD(a, b) in O(log min(a, b)) time by repeatedly replacing (a, b) with (b, a mod b), and reduces LCM(a, b) to a / gcd(a, b) * b to avoid overflow.",
      "sections": [
        {
          "heading": "GCD Definition & Core Properties",
          "bullets": [
            "gcd(a, b) is the greatest positive integer dividing both a and b (from prime factorizations: take lowest exponent of each common prime; e.g., gcd(36, 60) = 2^2 * 3^1 = 12).",
            "Property 1: gcd(a, 0) = |a| (every integer divides 0, so common divisors of 0 and a are the divisors of a). Convention: gcd(0, 0) = 0.",
            "Property 2: gcd(a, b) = gcd(|a|, |b|) (signs do not matter).",
            "Property 3: If a | b, then gcd(a, b) = |a|.",
            "Property 4: gcd(a, b) = gcd(a - b, b) for a >= b, because any d dividing both a and b also divides a - b."
          ],
          "formula": "gcd(a, 0) = |a|;  gcd(0, 0) = 0;  gcd(a, b) = gcd(a - b, b)"
        },
        {
          "heading": "From Repeated Subtraction to Modulo Step",
          "bullets": [
            "Subtraction trace for gcd(48, 18): (48,18) -> (30,18) -> (12,18) -> (12,6) -> (6,6) -> (0,6) => 6.",
            "Downside: subtracting once per step is slow if a >> b.",
            "By Euclidean division a = q*b + r (0 <= r < b, r = a mod b), subtracting b q times preserves common divisors: gcd(a, b) = gcd(b, a mod b).",
            "If a < b, then a mod b = a, so the first step (b, a mod b) simply swaps to (b, a) and reduction proceeds normally.",
            "Worst-case number of steps occurs on consecutive Fibonacci numbers."
          ],
          "formula": "gcd(a, b) = gcd(b, a mod b)"
        },
        {
          "heading": "Least Common Multiple (LCM)",
          "bullets": [
            "LCM reduces to GCD via lcm(a, b) = (a * b) / gcd(a, b) in O(log min(a, b)) time.",
            "Divide before multiplying (`a / gcd(a, b) * b`) to prevent intermediate integer overflow."
          ],
          "formula": "lcm(a, b) = (a / gcd(a, b)) * b"
        }
      ],
      "pitfalls": [
        "Multiplying `a * b` before dividing by `gcd(a, b)` in LCM, causing 32/64-bit overflow.",
        "Passing negative numbers without taking `llabs` if positive GCD is required (C++ `%` preserves dividend sign).",
        "Calling `a / gcd(a, b)` when both `a == 0` and `b == 0` (division by zero since `gcd(0, 0) == 0`)."
      ],
      "complexity": {
        "time": "O(log min(a, b)) worst case (consecutive Fibonacci numbers)",
        "space": "O(1) iterative; O(log min(a, b)) recursive call stack"
      },
      "code": {
        "lang": "cpp",
        "title": "Iterative Euclidean GCD (Preferred in CP)",
        "snippet": "long long gcd_euclid(long long a, long long b) {\n    a = llabs(a); b = llabs(b);\n    while (b != 0) {\n        long long r = a % b; // compresses many subtractions at once\n        a = b;\n        b = r;\n    }\n    return a; // last non-zero = gcd\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Recursive Euclidean GCD",
          "snippet": "long long gcd_rec(long long a, long long b) {\n    a = llabs(a); b = llabs(b);\n    return (b == 0) ? a : gcd_rec(b, a % b);\n}"
        },
        {
          "lang": "cpp",
          "title": "Overflow-Safe LCM",
          "snippet": "int lcm (int a, int b) {\n    return a / gcd(a, b) * b;\n}"
        }
      ],
      "applications": [
        "Reducing fractions and checking coprimality (gcd == 1)",
        "Computing LCM over arrays and simplifying shifted GCDs via gcd(x, y) = gcd(x, y - x)"
      ],
      "cfProblems": [
        {
          "name": "Row GCD",
          "code": "1458A",
          "note": "Uses gcd(a_1+b_j, a_2+b_j, ..., a_n+b_j) = gcd(a_1+b_j, gcd_{i>=2}(|a_i - a_1|)).",
          "url": "https://codeforces.com/problemset/problem/1458/A"
        }
      ]
    },
    {
      "id": "nt-eulers-totient-function",
      "folder": "number_theory",
      "title": "Euler's Totient Function",
      "sourceFile": "number_theory/Euler's totient function.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "eulers-totient",
        "phi-function",
        "euler-theorem",
        "fermats-little-theorem",
        "number-theory"
      ],
      "summary": "Euler's totient φ(n) counts integers in [1, n] coprime to n, computed via n * Π(1 - 1/p) in O(√n) for one value or O(n log log n) via sieve, and underpins Euler's theorem a^{φ(m)} ≡ 1 (mod m) for exponent reduction and modular inverses.",
      "sections": [
        {
          "heading": "Definition & Core Properties",
          "bullets": [
            "φ(n) counts k in [1, n] with gcd(k, n) = 1. Small values: φ(1)=1, φ(2)=1, φ(3)=2, φ(4)=2, φ(5)=4, φ(6)=2, φ(8)=4, φ(9)=6, φ(12)=4.",
            "Property 1 (Prime): For prime p, φ(p) = p - 1 (e.g., φ(7) = 6).",
            "Property 2 (Prime Power): Among 1..p^k, only the p^{k-1} multiples of p are not coprime to p^k, so φ(p^k) = p^k - p^{k-1} (e.g., φ(8) = 2^3 - 2^2 = 4).",
            "Property 3 (Multiplicative): If gcd(a, b) = 1, then φ(a * b) = φ(a) * φ(b) (e.g., φ(6) = φ(2)*φ(3) = 2).",
            "Property 4 (Gauss's Divisor Sum): Σ_{d | n} φ(d) = n (e.g., n=10: φ(1)+φ(2)+φ(5)+φ(10) = 1+1+4+4 = 10)."
          ],
          "formula": "φ(p^k) = p^k - p^{k-1};  gcd(a,b)=1 => φ(ab) = φ(a)φ(b);  Σ_{d|n} φ(d) = n"
        },
        {
          "heading": "Product Formula & Algorithms",
          "bullets": [
            "Factoring n = p_1^{a_1} * ... * p_k^{a_k} and applying properties 2 & 3 gives φ(n) = n * Π_{i=1..k} (1 - 1 / p_i).",
            "Single query O(√n): trial-divide p from 2 to √n; whenever p | n, strip all factors of p and update result -= result / p; if n > 1 afterward, result -= result / n.",
            "Precomputation O(n log log n) sieve: initialize phi[i] = i; for each prime p (where phi[p] == p), set phi[p] = p - 1 and for multiples m = 2p, 3p, ... update phi[m] = (phi[m] / p) * (p - 1)."
          ],
          "formula": "φ(n) = n * Π_{p | n} (1 - 1 / p)"
        },
        {
          "heading": "Euler's Theorem & Applications",
          "bullets": [
            "Euler's Theorem: If gcd(a, m) = 1, then a^{φ(m)} ≡ 1 (mod m).",
            "Special Case (Fermat's Little Theorem): When m = p is prime (and p ∤ a), a^{p-1} ≡ 1 (mod p).",
            "Application 1 (Exponent Reduction): When gcd(a, m) = 1, a^n ≡ a^{n mod φ(m)} (mod m). Example: 7^100 mod 10 => φ(10)=4, 100 mod 4=0 => 7^0 ≡ 1 (mod 10).",
            "Application 2 (Modular Inverse): When gcd(a, m) = 1, a^{-1} ≡ a^{φ(m) - 1} (mod m). Example: 3^{-1} mod 7 ≡ 3^{6-1} = 243 ≡ 5 (mod 7)."
          ],
          "formula": "gcd(a, m) = 1  ==>  a^{φ(m)} ≡ 1 (mod m),   a^n ≡ a^{n mod φ(m)} (mod m),   a^{-1} ≡ a^{φ(m) - 1} (mod m)"
        }
      ],
      "pitfalls": [
        "Assuming φ(a*b) = φ(a)*φ(b) when gcd(a, b) != 1 (e.g., φ(4) = 2 != φ(2)*φ(2) = 1).",
        "Reducing exponents with `n mod φ(m)` when gcd(a, m) != 1; when not coprime, you must use Generalized Euler's Theorem (`n mod φ(m) + φ(m)` for `n >= φ(m)`).",
        "Using 32-bit `int` in `p * p <= n` if `n` approaches 2^31 - 1 (overflow), or multiplying `phi[m] * (p - 1)` before dividing by `p`."
      ],
      "complexity": {
        "time": "O(√n) for single φ(n); O(n log log n) for totient sieve",
        "space": "O(1) for single φ(n); O(n) for sieve array"
      },
      "code": {
        "lang": "cpp",
        "title": "Single-Value Euler's Totient O(sqrt(n))",
        "snippet": "int phi(int n) {\n    int result = n;\n    for (int p = 2; p * p <= n; ++p) {\n        if (n % p == 0) {\n            while (n % p == 0)\n                n /= p;\n            result -= result / p;\n        }\n    }\n    if (n > 1)\n        result -= result / n;\n    return result;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Totient Sieve Precomputation O(n log log n)",
          "snippet": "vector<int> computeTotients(int max_n) {\n    vector<int> phi(max_n + 1);\n    for (int i = 0; i <= max_n; i++)\n        phi[i] = i;\n\n    for (int p = 2; p <= max_n; p++) {\n        if (phi[p] == p) { // p is prime\n            phi[p] = p - 1;\n            for (int multiple = 2 * p; multiple <= max_n; multiple += p) {\n                phi[multiple] = (phi[multiple] / p) * (p - 1);\n            }\n        }\n    }\n    return phi;\n}"
        }
      ],
      "applications": [
        "Simplifying huge modular exponents a^b mod m when gcd(a, m) = 1",
        "Computing modular inverses modulo composite m (when gcd(a, m) = 1)",
        "Counting coprime pairs and applying Gauss divisor sum identities"
      ],
      "cfProblems": [
        {
          "name": "Notepad",
          "code": "17D",
          "note": "Compute b^{n-1}*(b-1) mod c for huge string b, n using Euler's theorem exponent reduction.",
          "url": "https://codeforces.com/problemset/problem/17/D"
        },
        {
          "name": "Product 1 Modulo N",
          "code": "1514C",
          "note": "Max subsequence in [1, n-1] with product ≡ 1 (mod n) uses coprimes (size φ(n) or φ(n)-1).",
          "url": "https://codeforces.com/problemset/problem/1514/C"
        },
        {
          "name": "The Holmes Children",
          "code": "776E",
          "note": "Repeatedly applies φ(n) using Gauss's divisor sum identity Σ_{d|n} φ(d) = n.",
          "url": "https://codeforces.com/problemset/problem/776/E"
        }
      ]
    },
    {
      "id": "nt-extended-euclidean-algorithm",
      "folder": "number_theory",
      "title": "Extended Euclidean Algorithm",
      "sourceFile": "number_theory/Extended Euclidean Algorithm.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "extended-gcd",
        "bezout-identity",
        "diophantine-equations",
        "modular-inverse",
        "number-theory"
      ],
      "summary": "Finds integers x, y satisfying Bezout's Identity ax + by = gcd(a, b) in O(log min(a, b)) time by unwinding Euclidean recursion, enabling modular inverses, linear Diophantine equations, and chaining to 3+ variables ax + by + cz = gcd(a, b, c).",
      "sections": [
        {
          "heading": "Bezout's Identity & Base/Recursive Derivation",
          "bullets": [
            "Bezout's Identity: For integers a, b (not both zero), there exist integers x, y such that a*x + b*y = gcd(a, b).",
            "Base case (b == 0): gcd(a, 0) = a, solved trivially by x = 1, y = 0 (since a*1 + 0*0 = a).",
            "Recursive call on (b, a % b) yields g = gcd(b, a % b) and (x1, y1) with b*x1 + (a % b)*y1 = g.",
            "Substitute a % b = a - (a / b) * b (integer floor division) -> b*x1 + (a - (a / b)*b)*y1 = g.",
            "Regroup by a and b: a*(y1) + b*(x1 - (a / b)*y1) = g  =>  x = y1,  y = x1 - (a / b)*y1."
          ],
          "formula": "a*x + b*y = gcd(a, b);   Base: (x=1, y=0);   Step: x = y1,  y = x1 - (a / b) * y1"
        },
        {
          "heading": "Extension to Three Variables: ax + by + cz = gcd(a, b, c)",
          "bullets": [
            "Uses associativity gcd(a, b, c) = gcd(gcd(a, b), c).",
            "Step 1: Solve d = extended_gcd(a, b, u, v) so a*u + b*v = d.",
            "Step 2: Solve g = extended_gcd(d, c, X, Z) so d*X + c*Z = g.",
            "Step 3: Substitute d into Step 2: (a*u + b*v)*X + c*Z = g => x = u*X, y = v*X, z = Z."
          ],
          "formula": "a*(u*X) + b*(v*X) + c*Z = gcd(a, b, c)"
        },
        {
          "heading": "Practical Applications",
          "bullets": [
            "Modular Multiplicative Inverse: When gcd(a, m) = 1, a*x + m*y = 1 => x (normalized mod m) is a^{-1} mod m (works for non-prime m too).",
            "Linear Diophantine Equations: Solving a*x + b*y = c (solvable iff gcd(a, b) | c, then scale x, y by c / g).",
            "Cryptography: Computing private exponent d in RSA."
          ]
        }
      ],
      "pitfalls": [
        "Updating y before saving or using the old x1/y1 values, or overwriting x1/y1 incorrectly during recursion unwind.",
        "Forgetting that x returned for modular inverse can be negative; normalize via (x % m + m) % m and verify g == 1.",
        "Passing negative a or b without sign adjustment (Euclidean division in C++ truncates toward zero).",
        "Overflow in `int` when multiplying `u * X` in 3-variable extended GCD or scaling Diophantine solutions; use `long long` in CP."
      ],
      "complexity": {
        "time": "O(log min(a, b)) (and O(log min(a, b) + log min(d, c)) for 3 variables)",
        "space": "O(log min(a, b)) recursive call stack"
      },
      "code": {
        "lang": "cpp",
        "title": "Extended Euclidean Algorithm (2 Variables)",
        "snippet": "int extended_gcd(int a, int b, int &x, int &y) {\n    if (b == 0) {\n        x = 1;\n        y = 0;\n        return a;\n    }\n\n    int x1, y1;\n    int gcd = extended_gcd(b, a % b, x1, y1);\n\n    x = y1;\n    y = x1 - (a / b) * y1;\n\n    return gcd;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Prerequisite Recursive GCD",
          "snippet": "int gcd(int a, int b) {\n    if (b == 0)\n        return a;\n    return gcd(b, a % b);\n}"
        },
        {
          "lang": "cpp",
          "title": "Extended GCD for Three Numbers (ax + by + cz = gcd(a,b,c))",
          "snippet": "// Extended GCD for three numbers\nint extended_gcd_three(int a, int b, int c, int &x, int &y, int &z) {\n    // Step 1: Find gcd(a, b) and coefficients u, v\n    int u, v;\n    int d = extended_gcd(a, b, u, v);\n\n    // Step 2: Find gcd(d, c) and coefficients X, Z\n    int X, Z;\n    int g = extended_gcd(d, c, X, Z);\n\n    // Step 3: Combine the results\n    x = u * X;\n    y = v * X;\n    z = Z;\n\n    return g;\n}"
        }
      ],
      "applications": [
        "Computing modular inverses for arbitrary coprime moduli (used in CRT)",
        "Solving linear Diophantine equations ax + by = c and multi-variable generalizations",
        "RSA private key generation"
      ],
      "cfProblems": [
        {
          "name": "Billiard",
          "code": "982E",
          "note": "Grid-unfolding reduces corner pocket hits to solving a linear Diophantine equation via extended_gcd.",
          "url": "https://codeforces.com/problemset/problem/982/E"
        },
        {
          "name": "Two Arithmetic Progressions",
          "code": "710D",
          "note": "Uses extended_gcd to merge two arithmetic progressions and count intersections in [L, R].",
          "url": "https://codeforces.com/problemset/problem/710/D"
        }
      ]
    },
    {
      "id": "nt-primes-and-factors",
      "folder": "number_theory",
      "title": "Primes and Factors",
      "sourceFile": "number_theory/Primes and Factors.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "primes",
        "divisors",
        "prime-factorization",
        "trial-division",
        "number-theory"
      ],
      "summary": "Foundational number theory covering divisibility, unique prime factorization, divisor functions (count τ(n), sum σ(n), product μ(n)), perfect numbers, Euclid's proof of infinite primes, Prime Number Theorem π(n) ≈ n / ln n, open conjectures, and O(√n) trial-division algorithms.",
      "sections": [
        {
          "heading": "Divisors, Primes & Unique Prime Factorization",
          "bullets": [
            "Motivation: Diophantine constraints like x^2 + y^2 = 3 have infinitely many real solutions (e.g., (√2, 1), (1.5, √0.75)) yet zero integer solutions.",
            "Factor/divisor: a | b if b / a is an integer (e.g., 4 | 24, 5 ∤ 24; factors of 24 are {1,2,3,4,6,8,12,24}).",
            "Prime: integer n > 1 whose only positive divisors are 1 and n (2, 3, 5, 7, 11, 13...). Composite: > 1 and non-prime (4, 6, 9...).",
            "Fundamental Theorem of Arithmetic: every n > 1 factors uniquely as n = p_1^{α_1} * ... * p_k^{α_k} (example: 84 = 2^2 * 3^1 * 7^1)."
          ],
          "formula": "n = Π_{i=1..k} p_i^{α_i}  (unique for n > 1)"
        },
        {
          "heading": "Divisor Functions & Perfect Numbers",
          "bullets": [
            "Number of divisors τ(n): Π (α_i + 1), since each exponent ranges from 0..α_i. Example n=84: τ(84) = 3*2*2 = 12.",
            "Sum of divisors σ(n): Π (1 + p_i + ... + p_i^{α_i}) = Π ((p_i^{α_i + 1} - 1) / (p_i - 1)). Example n=84: σ(84) = 7 * 4 * 8 = 224.",
            "Product of divisors μ(n): pairing d with n/d gives τ(n)/2 pairs multiplying to n, so μ(n) = n^{τ(n)/2}. Example n=84: τ(84)=12 => 84^6 = 351298031616.",
            "Perfect numbers: equal to sum of proper divisors (n = σ(n) - n, i.e., σ(n) = 2n), e.g., 6 = 1+2+3 and 28 = 1+2+4+7+14. Open problem: existence of odd perfect numbers."
          ],
          "formula": "τ(n) = Π(α_i + 1);  σ(n) = Π((p_i^{α_i+1} - 1)/(p_i - 1));  μ(n) = n^{τ(n)/2}"
        },
        {
          "heading": "Infinity, Density & Famous Conjectures",
          "bullets": [
            "Infinite Primes (Euclid): assuming finite set P = {p_1..p_n}, N = p_1*...*p_n + 1 leaves remainder 1 mod every p_i, yet must have a prime factor—contradiction.",
            "Prime Number Theorem: π(n) (count of primes <= n) ≈ n / ln n (e.g., π(10)=4, π(20)=8, π(10^6)=78,498 vs 10^6/ln(10^6) ≈ 72,382, ~8% error shrinking for larger n).",
            "Goldbach's Conjecture: every even n > 2 is sum of 2 primes (verified <= 4*10^18; weak Goldbach for odd n > 5 as sum of 3 primes proven in 2013).",
            "Twin Prime Conjecture: infinitely many prime pairs differing by 2 (Zhang 2013 proved infinite pairs with gap <= 246).",
            "Legendre's Conjecture: at least one prime between n^2 and (n+1)^2 for all n >= 1 (verified up to n = 10^18)."
          ],
          "formula": "π(n) ≈ n / ln(n)"
        },
        {
          "heading": "Trial Division Algorithms & Factorization Trace",
          "bullets": [
            "Primality check: test divisors x in [2, √n]; if n = a*b, at least one factor is <= √n.",
            "Prime factorization: divide n repeatedly by smallest factor x while x*x <= n; if remaining n > 1 after loop, it is the last prime factor."
          ],
          "table": {
            "headers": [
              "i (divisor x)",
              "n",
              "ret (factors)"
            ],
            "rows": [
              [
                "2",
                "252",
                "{}"
              ],
              [
                "2",
                "126",
                "{2}"
              ],
              [
                "2",
                "63",
                "{2, 2}"
              ],
              [
                "3",
                "21",
                "{2, 2, 3}"
              ],
              [
                "3",
                "7",
                "{2, 2, 3, 3}"
              ]
            ]
          }
        }
      ],
      "pitfalls": [
        "Treating 1 as prime (must check `if (n < 2) return false;`).",
        "Forgetting `if (n > 1) factors.push_back(n);` after the `x * x <= n` loop (would drop the largest prime factor, e.g., 7 in 252).",
        "32-bit overflow in `x * x <= n` when n approaches INT_MAX (use `1LL * x * x <= n` or `long long`).",
        "Note PDF typos: (1) Product-of-divisors formula visually writes `n^{τ(n/2)}` instead of `n^{τ(n)/2}` (for perfect squares where τ(n) is odd, evaluate `(√n)^{τ(n)}`), and (2) `π(20)=8` was duplicated in the density line."
      ],
      "complexity": {
        "time": "O(√n) for both trial-division primality and prime factorization",
        "space": "O(1) for is_prime; O(log n) for prime factor list"
      },
      "code": {
        "lang": "cpp",
        "title": "Prime Factorization (Trial Division)",
        "snippet": "vector<int> prime_factors(int n) {\n    vector<int> factors;\n    for (int x = 2; x * x <= n; x++) {\n        while (n % x == 0) {     // Divide n by x as long as possible\n            factors.push_back(x);\n            n /= x;\n        }\n    }\n    if (n > 1) factors.push_back(n); // Last remaining prime factor\n    return factors;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Primality Check (Trial Division)",
          "snippet": "bool is_prime(int n) {\n    if (n < 2) return false;         // 0 and 1 are not primes\n    for (int x = 2; x * x <= n; x++) {\n        if (n % x == 0) return false; // Found a divisor -> not prime\n    }\n    return true;                     // No divisors -> prime\n}"
        }
      ],
      "applications": [
        "Factoring arbitrary single numbers up to ~10^14 in O(√n)",
        "Computing divisor count τ(n), divisor sum σ(n), and perfect-square/divisor parity properties"
      ],
      "cfProblems": [
        {
          "name": "T-primes",
          "code": "230B",
          "note": "A number has exactly 3 divisors iff it is p^2 for a prime p (τ(p^2) = 2 + 1 = 3).",
          "url": "https://codeforces.com/problemset/problem/230/B"
        },
        {
          "name": "Almost Prime",
          "code": "26A",
          "note": "Count integers in [1, n] with exactly 2 distinct prime factors.",
          "url": "https://codeforces.com/problemset/problem/26/A"
        }
      ]
    },
    {
      "id": "nt-sieve-of-eratosthenes",
      "folder": "number_theory",
      "title": "Sieve of Eratosthenes",
      "sourceFile": "number_theory/Sieve of Eratosthenes.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "sieve-of-eratosthenes",
        "primes",
        "smallest-prime-factor",
        "divisor-sieve",
        "number-theory"
      ],
      "summary": "Precomputes all primes up to n in O(n log log n) time and O(n) space by marking multiples of each prime, with optimizations (i^2 start, √n outer bound, odd-only) and extensions for O(log k) SPF factorization, sum of divisors, and largest prime factor.",
      "sections": [
        {
          "heading": "Core Algorithm & Optimizations",
          "bullets": [
            "Standard Sieve: initialize is_prime[0..n] = true (0,1 false); for each unmarked prime i, mark multiples 2i, 3i, ... as false in O(n log log n) time, O(n) space.",
            "Optimization 1 (Start at i^2): smaller multiples k*i (k < i) are already marked by smaller primes.",
            "Optimization 2 (Outer loop up to √n): any composite <= n has a prime factor <= √n; reduces operations by ~50% (e.g., for n=10^8 checks ~10k primes instead of 100M numbers) while keeping O(n log log n).",
            "Optimization 3 (Odd-Only Sieve): handle even numbers >= 4 separately, iterate odd i = 3, 5, ... and step j += 2*i (halves inner work; bitset/compressed array halves memory).",
            "Standard Sieve Limitations: cache-inefficient memory strides and high memory usage for very large n (n > 10^8)."
          ],
          "formula": "Time: O(n log log n),  Space: O(n)",
          "diagramNote": "Two 0..20 cell grids: initial empty grid, then marked grid showing 'T' at primes {2, 3, 5, 7, 11, 13, 17, 19} and cross-hatched composite cells at {4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20}."
        },
        {
          "heading": "Enhanced Sieves: SPF Factorization, Divisor Sum & Largest Prime",
          "bullets": [
            "Smallest Prime Factor (SPF) Sieve: marks first prime dividing u so `sieve[x] == 0` checks primality in O(1) and `factorize(k)` runs in O(log k) by repeatedly dividing by `sieve[k]`.",
            "Example trace for k = 12: sieve[12]=2 -> [2], k=6; sieve[6]=2 -> [2,2], k=3; sieve[3]=0 -> push 3 -> [2,2,3].",
            "Sum of Divisors Sieve (O(n log n)): add divisor i to sumdiv[j] for every multiple j = i, 2i, ... <= n.",
            "Biggest Prime Divisor Sieve (O(n log log n)): when `big[i] == 1` (prime), overwrite `big[j] = i` for all multiples j."
          ],
          "formula": "SPF factorization: O(log k) per query;  Sum of divisors sieve: O(n log n);  LPF sieve: O(n log log n)",
          "diagramNote": "SPF array [0..20] shown as [0, 0, 2, 3, 2, 5, 2, 7, 2, 3, 2, 11, 2, 13, 2, 3, 2, 17, 2, 19, 2] (note: diagram places p at prime indices, whereas preprocess_sieve code keeps 0 at prime indices)."
        }
      ],
      "pitfalls": [
        "Integer overflow in `i * i` inside `for (int j = i * i; ...)` or `i * i <= n` when i > 46340; cast `1LL * i * i`.",
        "Mismatch in SPF array convention: `preprocess_sieve` leaves `sieve[p] == 0` for primes (matching `factorize` loop `while (sieve[k] != 0)`), whereas the 0..20 diagram shows `sieve[p] = p` (which would cause an infinite loop if passed to that `factorize`!).",
        "`sieve_odd_only` in the notes reduces inner-loop iterations (`j += 2*i`) but still allocates `vector<bool>(n+1)` unless odd indices are explicitly compressed to `i/2`.",
        "Note minor numbering typo in PDF: both Sum of Divisors Sieve and Biggest Prime Divisor Sieve are labeled `2.`."
      ],
      "complexity": {
        "time": "O(n log log n) for prime/SPF/LPF sieves; O(n log n) for sum-of-divisors; O(log k) per SPF factorization",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Optimized Sieve Up to sqrt(n)",
        "snippet": "vector<bool> sieve_sqrt(int n) {\n    vector<bool> is_prime(n+1, true);\n    is_prime[0] = is_prime[1] = false;\n    for (int i = 2; i * i <= n; i++) {\n        if (is_prime[i]) {\n            for (int j = i * i; j <= n; j += i) {\n                is_prime[j] = false;\n            }\n        }\n    }\n    return is_prime;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Basic Sieve (Starting at 2*i)",
          "snippet": "vector<bool> sieve(int n) {\n    vector<bool> is_prime(n + 1, true);\n    is_prime[0] = is_prime[1] = false;\n    for (int i = 2; i <= n; i++) {\n        if (is_prime[i]) {\n            for (int j = 2 * i; j <= n; j += i) {\n                is_prime[j] = false;\n            }\n        }\n    }\n    return is_prime;\n}"
        },
        {
          "lang": "cpp",
          "title": "Sieve Starting Multiples from i^2",
          "snippet": "vector<bool> sieve(int n) {\n    vector<bool> is_prime(n + 1, true);\n    is_prime[0] = is_prime[1] = false;\n    for (int i = 2; i <= n; i++) {\n        if (is_prime[i]) {\n            for (int j = i * i; j <= n; j += i) {\n                is_prime[j] = false;\n            }\n        }\n    }\n    return is_prime;\n}"
        },
        {
          "lang": "cpp",
          "title": "Odd-Only Sieve",
          "snippet": "vector<bool> sieve_odd_only(int n) {\n    vector<bool> is_prime(n+1, true);\n    is_prime[0] = is_prime[1] = false;\n\n    // Handle even numbers\n    for (int j = 4; j <= n; j += 2)\n        is_prime[j] = false;\n\n    // Only check odd numbers\n    for (int i = 3; i * i <= n; i += 2) {\n        if (is_prime[i]) {\n            for (int j = i * i; j <= n; j += 2*i) {\n                is_prime[j] = false;\n            }\n        }\n    }\n    return is_prime;\n}"
        },
        {
          "lang": "cpp",
          "title": "SPF Sieve Precomputation & O(log k) Factorization",
          "snippet": "vector<int> preprocess_sieve(int n) {\n    vector<int> sieve(n + 1, 0);\n    for (int x = 2; x <= n; x++) {\n        if (sieve[x] != 0) continue; // Not prime\n        for (int u = 2 * x; u <= n; u += x) {\n            if (sieve[u] == 0) sieve[u] = x; // Mark smallest prime factor\n        }\n    }\n    return sieve;\n}\n\nvector<int> factorize(int k, const vector<int>& sieve) {\n    vector<int> factors;\n    while (sieve[k] != 0) { // While k is composite\n        factors.push_back(sieve[k]);\n        k /= sieve[k];\n    }\n    if (k > 1) factors.push_back(k); // Add remaining prime\n    return factors;\n}"
        },
        {
          "lang": "cpp",
          "title": "Sum of Divisors Sieve O(n log n)",
          "snippet": "vector<int> sum_of_divisors(int n) {\n    vector<int> sumdiv(n + 1, 0);\n    for (int i = 1; i <= n; ++i) {\n        for (int j = i; j <= n; j += i) {\n            sumdiv[j] += i; // Add divisor i to all its multiples\n        }\n    }\n    return sumdiv;\n}"
        },
        {
          "lang": "cpp",
          "title": "Biggest Prime Divisor Sieve O(n log log n)",
          "snippet": "vector<int> largest_prime_factor(int n) {\n    vector<int> big(n + 1, 1);\n    big[0] = big[1] = 1;\n    for (int i = 2; i <= n; ++i) {\n        if (big[i] == 1) { // i is prime\n            for (int j = i; j <= n; j += i) {\n                big[j] = i; // Update largest prime factor\n            }\n        }\n    }\n    return big;\n}"
        }
      ],
      "applications": [
        "Generating all primes up to ~10^7-10^8 and checking primality in O(1)",
        "Fast O(log k) prime factorization across many queries via SPF sieve",
        "Precomputing divisor sums, distinct prime factor counts, and largest prime factors"
      ],
      "cfProblems": [
        {
          "name": "Colliders",
          "code": "154B",
          "note": "Track active prime factors per collider using SPF precomputation for O(log n) toggle checks.",
          "url": "https://codeforces.com/problemset/problem/154/B"
        },
        {
          "name": "Sherlock and his girlfriend",
          "code": "776B",
          "note": "Sieve primes in [2, n+1] to 2-color jewelry (1 for primes, 2 for composites).",
          "url": "https://codeforces.com/problemset/problem/776/B"
        },
        {
          "name": "Noldbach problem",
          "code": "17A",
          "note": "Generate prime list via sieve and check consecutive prime sums p_i + p_{i+1} + 1.",
          "url": "https://codeforces.com/problemset/problem/17/A"
        }
      ]
    },
    {
      "id": "cses-graphs-dinics-algorithm",
      "folder": "cses/graphs",
      "title": "Dinic's Algorithm",
      "sourceFile": "cses/graphs/Dinic's Algorithm.pdf",
      "kind": "concept",
      "platform": null,
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "max-flow",
        "dinic",
        "level-graph",
        "blocking-flow",
        "residual-network"
      ],
      "summary": "Core max-flow algorithm building BFS level graphs and pushing DFS blocking flows with current-arc pruning (it[]), achieving O(V^2 * E) in general graphs and O(sqrt(V) * E) on unit networks.",
      "sections": [
        {
          "heading": "Max-Flow Background & Residual Graph",
          "bullets": [
            "Ford-Fulkerson pushes bottleneck flow along any s -> t augmenting path in the residual network.",
            "Edmonds-Karp picks the shortest augmenting path (in edge count) each time for a polynomial bound.",
            "Residual edges allow both pushing forward (cap > 0) and canceling prior flow along reverse edges (initially cap = 0, increased when forward flow is pushed)."
          ],
          "diagramNote": "6-node residual walkthrough (1..6): pushes 2 on 1->2->3->5->6, then 3 on 1->4->2->3->6, then 1 on 1->2->3->6, then 1 on 1->4->5->3->6 (using backward edge 5->3 of residual 2 to cancel earlier 3->5 flow); final max flow = 7."
        },
        {
          "heading": "Dinic's Two Key Phases",
          "bullets": [
            "Phase 1 (BFS Level Graph): assign level[u] = shortest edge distance from s using only edges with e.cap > 0; keep only edges going from level i to level i + 1. Stop if t is unreachable (level[t] == -1).",
            "Phase 2 (DFS Blocking Flow): push as much flow as possible via DFS along level[e.to] == level[u] + 1 edges until no s -> t path remains in the current level graph (a blocking flow).",
            "Current-arc optimization (int &i = it[u]): skips saturated or dead-end edges within the current phase so failed edges are never retried in the same phase."
          ],
          "diagramNote": "Level graph diagram partitions vertices into vertical layers from s to t, keeping forward edges between adjacent layers."
        }
      ],
      "pitfalls": [
        "Reset it[] to 0 at the start of every BFS level-graph phase.",
        "Capture loop index by reference (int &i = it[u]) in DFS so dead edges stay pruned.",
        "Note Edge::rev stores the index of the reverse edge in g[to] (the PDF comment mistakenly says 'capacity' instead of 'index').",
        "The template below is 0-indexed (reads 1-indexed a, b and decrements --a; --b); adjust to n + 1 if using 1-indexed nodes directly.",
        "Use long long for capacities and flow, with INF = 4e18 exceeding any single path capacity."
      ],
      "complexity": {
        "time": "O(V^2 * E) general; O(sqrt(V) * E) unit networks (BFS O(E) per phase)",
        "space": "O(V + E)"
      },
      "code": {
        "lang": "cpp",
        "title": "0-Indexed Dinic's Max-Flow Template",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Edge {\n    int to;           // target vertex\n    long long cap;    // remaining capacity (residual capacity)\n    int rev;          // index of the reverse edge in g[to]\n    Edge(int _to, long long _cap, int _rev) : to(_to), cap(_cap), rev(_rev) {}\n};\n\nstruct Dinic {\n    int n;\n    vector<vector<Edge>> g;\n    vector<int> level; // distance from source in level graph\n    vector<int> it;    // current edge iterator for each node (to prune)\n\n    Dinic(int n) : n(n), g(n), level(n), it(n) {}\n\n    // Add directed edge u -> v with capacity cap\n    void add_edge(int u, int v, long long cap) {\n        g[u].emplace_back(v, cap, (int)g[v].size());\n        // reverse edge v -> u with 0 capacity initially\n        g[v].emplace_back(u, 0LL, (int)g[u].size() - 1);\n    }\n\n    // Build level graph using BFS. Returns true if sink t is reachable\n    bool bfs(int s, int t) {\n        fill(level.begin(), level.end(), -1);\n\n        queue<int> q;\n        level[s] = 0;\n        q.push(s);\n\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n\n            for (const Edge &e : g[u]) {\n                if (e.cap > 0 && level[e.to] < 0) {\n                    level[e.to] = level[u] + 1;\n                    q.push(e.to);\n                }\n            }\n        }\n\n        return level[t] != -1;\n    }\n\n    // DFS send flow in level graph. Return amount pushed.\n    long long dfs(int u, int t, long long f) {\n        if (u == t) return f;\n\n        for (int &i = it[u]; i < (int)g[u].size(); ++i) {\n            Edge &e = g[u][i];\n\n            if (e.cap <= 0) continue;\n            if (level[e.to] != level[u] + 1) continue;\n\n            long long pushed = dfs(e.to, t, min(f, e.cap));\n\n            if (pushed > 0) {\n                e.cap -= pushed;\n                g[e.to][e.rev].cap += pushed;\n                return pushed;\n            }\n        }\n\n        return 0;\n    }\n\n    // Compute max flow from s to t\n    long long max_flow(int s, int t) {\n        long long flow = 0;\n        const long long INF = (long long)4e18;\n        while (bfs(s, t)) {\n            fill(it.begin(), it.end(), 0);\n            while (true) {\n                long long pushed = dfs(s, t, INF);\n                if (pushed == 0) break;\n                flow += pushed;\n            }\n        }\n        return flow;\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n    Dinic dinic(n);\n\n    for (int i = 0; i < m; ++i) {\n        int a, b;\n        long long c;\n        cin >> a >> b >> c;\n        --a; --b;\n        dinic.add_edge(a, b, c);\n    }\n\n    long long maxFlow = dinic.max_flow(0, n - 1);\n    cout << maxFlow << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Maximum flow (CSES Download Speed)",
        "Minimum cut via max-flow min-cut theorem (CSES Police Chase)",
        "Edge-disjoint path decomposition (CSES Distinct Routes)",
        "Maximum bipartite matching in O(E * sqrt(V)) (CSES School Dance)"
      ],
      "cfProblems": [
        {
          "name": "Soldier and Traveling",
          "code": "546E",
          "note": "Model supply/demand redistribution with adjacency capacities via Dinic max flow",
          "url": "https://codeforces.com/problemset/problem/546/E"
        },
        {
          "name": "Array and Operations",
          "code": "498C",
          "note": "Bipartite parity graph + prime factor multiplicity max-flow",
          "url": "https://codeforces.com/problemset/problem/498/C"
        }
      ]
    },
    {
      "id": "cses-graphs-building-roads",
      "folder": "cses/graphs",
      "title": "Building Roads",
      "sourceFile": "cses/graphs/Building Roads.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "connected-components",
        "dfs",
        "bfs",
        "undirected-graph"
      ],
      "summary": "Find the minimum number of new undirected roads needed to connect all n cities given m existing roads, and output a valid set of k = components - 1 roads linking component representatives.",
      "sections": [
        {
          "heading": "Problem & Constraints",
          "bullets": [
            "Given n cities (1..n) and m bidirectional roads with no self-loops or duplicate edges.",
            "Constraints: 1 <= n <= 10^5, 1 <= m <= 2 * 10^5, 1 <= a, b <= n.",
            "Goal: output minimum k new roads and any k pairs (a, b) making the graph connected."
          ],
          "table": null,
          "diagramNote": "Sample (n=4, m=2 with edges 1-2 and 3-4) has 2 components; adding 1 road (e.g., 2 3) connects them. Another diagram shows 5 nodes with edges 2-5 and 4-5 leaving 3 components ({1}, {3}, {2,4,5})."
        },
        {
          "heading": "Graph Modeling & Connected Components",
          "bullets": [
            "Model cities as vertices and existing roads as undirected edges.",
            "Each already-connected group of cities is a connected component.",
            "Adding one road between two distinct components reduces the component count by 1, so k components require at least k - 1 new roads."
          ],
          "formula": "minRoads = numComponents - 1"
        },
        {
          "heading": "Algorithm Steps",
          "bullets": [
            "Read n, m and build an undirected adjacency list (push both u -> v and v -> u).",
            "Iterate i from 1 to n; whenever !visited[i], record i in representatives and run DFS (or BFS) to mark its component.",
            "Print representatives.size() - 1, then output edges (representatives[0], representatives[i]) for i = 1 .. representatives.size() - 1."
          ]
        }
      ],
      "pitfalls": [
        "Add both directions (graph[u].push_back(v) and graph[v].push_back(u)) since roads are bidirectional.",
        "Cities are 1-indexed (iterate i = 1 .. n, size vectors to n + 1).",
        "Use '\\n' (or #define endl '\\n') with fast I/O to avoid flushing overhead on up to 10^5 output lines."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "DFS Connected Components & Representative Linking",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl '\\n'\n\nint n, m;\nvector<vector<int>> graph;\nvector<bool> visited;\n\nvoid dfs(int node) {\n    visited[node] = true;\n    for (int neighbor : graph[node]) {\n        if (!visited[neighbor]) {\n            dfs(neighbor);\n        }\n    }\n}\n\nvoid solve() {\n    cin >> n >> m;\n    graph.resize(n + 1);\n    visited.assign(n + 1, false);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        graph[v].push_back(u);\n    }\n\n    vector<int> representatives;\n    for (int i = 1; i <= n; ++i) {\n        if (!visited[i]) {\n            representatives.push_back(i);\n            dfs(i);\n        }\n    }\n\n    int numNewRoads = (int)representatives.size() - 1;\n    cout << numNewRoads << endl;\n\n    for (int i = 1; i < (int)representatives.size(); ++i) {\n        cout << representatives[0] << \" \" << representatives[i] << endl;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    solve();\n    return 0;\n}"
      },
      "applications": [
        "Minimum spanning forest / connectivity repair",
        "Disjoint Set Union (DSU) component counting",
        "Network clustering and bridge counting"
      ],
      "cfProblems": [
        {
          "name": "Round Dance",
          "code": "1833E",
          "note": "Count connected components and distinguish cycles vs open paths via DFS",
          "url": "https://codeforces.com/problemset/problem/1833/E"
        }
      ]
    },
    {
      "id": "cses-graphs-building-teams",
      "folder": "cses/graphs",
      "title": "Building Teams",
      "sourceFile": "cses/graphs/Building Teams.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "bipartite",
        "2-coloring",
        "bfs",
        "dfs",
        "odd-cycle"
      ],
      "summary": "Assign n pupils to teams 1 or 2 so no two friends share a team, or report IMPOSSIBLE; equivalent to 2-coloring / bipartiteness testing via BFS or DFS.",
      "sections": [
        {
          "heading": "Problem & Bipartiteness Concept",
          "bullets": [
            "Given n pupils (1 <= n <= 10^5) and m undirected friendships (1 <= m <= 2 * 10^5) with no self-loops or parallel edges.",
            "A graph is bipartite if vertices can be partitioned into two disjoint exhaustive sets (colors 1 and 2) so all edges cross between sets.",
            "Acyclic graphs and even-length cycles are always bipartite; any graph containing an odd-length cycle is never bipartite (IMPOSSIBLE)."
          ],
          "diagramNote": "Shows sample bipartite partition {1, 4} vs {2, 3, 5}, plus cycle rules: acyclic -> bipartite, 4-cycle (even) -> bipartite, 3-cycle (odd) -> not bipartite."
        },
        {
          "heading": "BFS / DFS 2-Coloring Algorithm",
          "bullets": [
            "Initialize team[1..n] = -1 (unvisited).",
            "For every unvisited node i, start BFS (or DFS) setting team[i] = 1.",
            "For each neighbor: if unvisited (-1), assign opposite team via (3 - team[node]) and push/recurse; if team[neighbor] == team[node], conflict detected -> output IMPOSSIBLE."
          ],
          "formula": "oppositeTeam = 3 - currentTeam"
        }
      ],
      "pitfalls": [
        "The friendship graph may be disconnected; you must run BFS/DFS from every node i = 1..n with team[i] == -1.",
        "Initialize team[] to -1 so unvisited nodes are distinct from colors 1 and 2 when using 3 - team[node].",
        "Do not assume single-source BFS from node 1 covers the whole graph."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "BFS Bipartite 2-Coloring",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl '\\n'\n\nint n, m;\nvector<vector<int>> graph;\nvector<int> team;\n\nbool bfs(int start) {\n    queue<int> q;\n    q.push(start);\n    team[start] = 1;\n\n    while (!q.empty()) {\n        int node = q.front();\n        q.pop();\n\n        for (int neighbor : graph[node]) {\n            if (team[neighbor] == -1) {\n                team[neighbor] = 3 - team[node];\n                q.push(neighbor);\n            } else if (team[neighbor] == team[node]) {\n                return false;\n            }\n        }\n    }\n    return true;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m;\n    graph.resize(n + 1);\n    team.assign(n + 1, -1);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        graph[v].push_back(u);\n    }\n\n    for (int i = 1; i <= n; ++i) {\n        if (team[i] == -1) {\n            if (!bfs(i)) {\n                cout << \"IMPOSSIBLE\" << endl;\n                return 0;\n            }\n        }\n    }\n\n    for (int i = 1; i <= n; ++i) {\n        cout << team[i] << \" \";\n    }\n    cout << endl;\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Alternative DFS 2-Coloring Function",
          "snippet": "bool dfs(int node, int currentTeam) {\n    team[node] = currentTeam;\n    for (int neighbor : graph[node]) {\n        if (team[neighbor] == -1) {\n            if (!dfs(neighbor, 3 - currentTeam)) return false;\n        } else if (team[neighbor] == currentTeam) {\n            return false;\n        }\n    }\n    return true;\n}"
        }
      ],
      "applications": [
        "Scheduling and conflict-free partitioning",
        "Bipartite matching preprocessing",
        "Odd-cycle detection and alternating path problems"
      ],
      "cfProblems": [
        {
          "name": "Graph Without Long Directed Paths",
          "code": "1144F",
          "note": "Orient edges without paths of length >= 2 iff graph is bipartite (2-coloring)",
          "url": "https://codeforces.com/problemset/problem/1144/F"
        },
        {
          "name": "Beautiful Graph",
          "code": "1093D",
          "note": "Count vertex weightings with odd edge sums using bipartite component 2-coloring",
          "url": "https://codeforces.com/problemset/problem/1093/D"
        }
      ]
    },
    {
      "id": "cses-graphs-coin-collector",
      "folder": "cses/graphs",
      "title": "Coin Collector",
      "sourceFile": "cses/graphs/Coin Collector.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "scc",
        "kosaraju",
        "condensation-dag",
        "topological-sort",
        "dag-dp"
      ],
      "summary": "Find the maximum coins collectable along any directed walk with freely chosen start and end rooms by compressing Strongly Connected Components into a condensation DAG and running DP in topological order.",
      "sections": [
        {
          "heading": "Problem & Why Naive DAG DP Fails",
          "bullets": [
            "Given n rooms (1 <= n <= 10^5), m one-way tunnels (1 <= m <= 2 * 10^5), and coin counts 1 <= k_i <= 10^9.",
            "Each room's coins can be collected at most once, even if revisited; start and end rooms are arbitrary.",
            "Direct DP on the input graph fails because directed cycles break topological ordering and would double-count or loop."
          ]
        },
        {
          "heading": "SCC Condensation & Topological DP",
          "bullets": [
            "Any two rooms in the same Strongly Connected Component (SCC) can reach each other, so entering an SCC lets you collect all coins inside it.",
            "Run Kosaraju's algorithm (forward DFS for finishStack, reverse DFS on transposed graph) to assign component[u] and sum sccValue[compId].",
            "Build the condensed DAG of edges component[u] -> component[v] whenever component[u] != component[v].",
            "Compute topological order (Kahn's algorithm) on the condensation DAG and push max-DP forward: dp[u] += sccValue[u], then dp[v] = max(dp[v], dp[u])."
          ],
          "formula": "dp[u] += sccValue[u]; dp[v] = max(dp[v], dp[u]) for (u -> v) in SCC-DAG",
          "diagramNote": "Sample graph {1(4) <-> 2(5), 1->3(2), 2->4(7)} plus an illustration condensing cycle (4 <-> 5) -> 9 and (7 <-> 8) -> 15 into a 3-node DAG {9 -> 2, 9 -> 15}."
        }
      ],
      "pitfalls": [
        "Use 64-bit long long for sccValue and dp because total coins can reach 10^5 * 10^9 = 10^14.",
        "Do not double-count coins when revisiting vertices; SCC contraction guarantees each SCC's coin sum is added once.",
        "Do not fix start to node 1 or end to node n; take the maximum over all dp[u] in the condensed DAG."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kosaraju SCC Condensation + Kahn's Topological DAG DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> value, component, topOrder;\nvector<vector<int>> graph, graphRev, sccGraph;\nvector<long long> sccValue;\nvector<bool> visited;\nstack<int> finishStack;\n\nvoid dfsForward(int node) {\n    visited[node] = true;\n    for (int neighbor : graph[node]) {\n        if (!visited[neighbor]) {\n            dfsForward(neighbor);\n        }\n    }\n    finishStack.push(node);\n}\n\nvoid dfsReverse(int node, int compId, long long &sum) {\n    component[node] = compId;\n    sum += value[node];\n    for (int neighbor : graphRev[node]) {\n        if (component[neighbor] == -1) {\n            dfsReverse(neighbor, compId, sum);\n        }\n    }\n}\n\nvoid buildCondensedGraph(int n, int numComponents) {\n    sccGraph.assign(numComponents, vector<int>());\n    for (int u = 1; u <= n; u++) {\n        for (int v : graph[u]) {\n            if (component[u] != component[v]) {\n                sccGraph[component[u]].push_back(component[v]);\n            }\n        }\n    }\n}\n\nvoid computeTopologicalSort(int numComponents) {\n    vector<int> indegree(numComponents, 0);\n    for (int u = 0; u < numComponents; u++) {\n        for (int v : sccGraph[u]) {\n            indegree[v]++;\n        }\n    }\n\n    queue<int> q;\n    for (int u = 0; u < numComponents; u++) {\n        if (indegree[u] == 0) {\n            q.push(u);\n        }\n    }\n\n    while (!q.empty()) {\n        int node = q.front();\n        q.pop();\n        topOrder.push_back(node);\n        for (int neighbor : sccGraph[node]) {\n            indegree[neighbor]--;\n            if (indegree[neighbor] == 0) {\n                q.push(neighbor);\n            }\n        }\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    value.resize(n + 1);\n    for (int i = 1; i <= n; i++) {\n        cin >> value[i];\n    }\n\n    graph.assign(n + 1, vector<int>());\n    graphRev.assign(n + 1, vector<int>());\n\n    for (int i = 0; i < m; i++) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        graphRev[v].push_back(u);\n    }\n\n    visited.assign(n + 1, false);\n    for (int i = 1; i <= n; i++) {\n        if (!visited[i]) {\n            dfsForward(i);\n        }\n    }\n\n    component.assign(n + 1, -1);\n    int numComponents = 0;\n    sccValue.clear();\n\n    while (!finishStack.empty()) {\n        int node = finishStack.top();\n        finishStack.pop();\n        if (component[node] == -1) {\n            long long sum = 0;\n            dfsReverse(node, numComponents++, sum);\n            sccValue.push_back(sum);\n        }\n    }\n\n    buildCondensedGraph(n, numComponents);\n    computeTopologicalSort(numComponents);\n\n    vector<long long> dp(numComponents, 0);\n    for (int u : topOrder) {\n        dp[u] += sccValue[u];\n        for (int v : sccGraph[u]) {\n            dp[v] = max(dp[v], dp[u]);\n        }\n    }\n\n    cout << *max_element(dp.begin(), dp.end()) << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Condensation DAG optimization on cyclic directed graphs",
        "Longest weighted path over SCCs",
        "Dependency clustering with cycles"
      ],
      "cfProblems": [
        {
          "name": "Checkposts",
          "code": "427C",
          "note": "Compress directed graph into SCCs to optimize per-component node selection",
          "url": "https://codeforces.com/problemset/problem/427/C"
        }
      ]
    },
    {
      "id": "cses-graphs-counting-rooms",
      "folder": "cses/graphs",
      "title": "Counting Rooms",
      "sourceFile": "cses/graphs/Counting Rooms.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "grid",
        "flood-fill",
        "connected-components",
        "dfs",
        "bfs"
      ],
      "summary": "Count the number of rooms (4-directionally connected floor components '.') in an n x m building grid using implicit graph traversal (DFS/BFS).",
      "sections": [
        {
          "heading": "Implicit Grid Graph",
          "bullets": [
            "Grid of size n x m (1 <= n, m <= 1000) with '.' (floor) and '#' (wall).",
            "Treat each floor cell (x, y) as a vertex with implicit edges to valid 4-neighbors: (-1,0), (0,-1), (1,0), (0,1).",
            "No explicit adjacency list is needed; bounds and character checks define edges on the fly."
          ],
          "diagramNote": "Sample 5x8 grid has 3 separated floor regions enclosed by '#' walls, corresponding to 3 connected components."
        },
        {
          "heading": "DFS vs BFS Flood Fill",
          "bullets": [
            "Scan every cell (i, j): if grid[i][j] == '.' and !visited[i][j], launch traversal to mark the entire connected component and increment rooms.",
            "DFS uses recursion; simple to write, though worst-case recursion depth can reach n * m (~10^6).",
            "BFS uses an explicit queue, exploring level-by-level and avoiding call-stack overflow on large snake-like grids."
          ]
        }
      ],
      "pitfalls": [
        "Do not forget boundary checks (nextX >= 0 && nextX < n && nextY >= 0 && nextY < m) before indexing grid or visited.",
        "Note in the original PDF snippet solve() called bfs(i, j) while defining dfs(x, y); use matching function names (dfs here, or implement iterative BFS to prevent stack overflow on 10^6 snake paths).",
        "Only traverse floor cells ('.') and never walls ('#')."
      ],
      "complexity": {
        "time": "O(n * m)",
        "space": "O(n * m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Grid Flood-Fill Connected Components (DFS)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl '\\n'\n\nint n, m;\nvector<vector<char>> grid;\nvector<vector<bool>> visited;\n\nconst vector<pair<int, int>> directions = {{-1, 0}, {0, -1}, {1, 0}, {0, 1}};\n\nvoid dfs(int x, int y) {\n    visited[x][y] = true;\n\n    for (auto [dx, dy] : directions) {\n        int nextX = x + dx;\n        int nextY = y + dy;\n\n        if (nextX >= 0 && nextX < n && nextY >= 0 && nextY < m &&\n            grid[nextX][nextY] == '.' && !visited[nextX][nextY]) {\n            dfs(nextX, nextY);\n        }\n    }\n}\n\nvoid solve() {\n    cin >> n >> m;\n    grid.resize(n, vector<char>(m));\n    visited.assign(n, vector<bool>(m, false));\n\n    for (int i = 0; i < n; ++i)\n        for (int j = 0; j < m; ++j)\n            cin >> grid[i][j];\n\n    int rooms = 0;\n    for (int i = 0; i < n; ++i) {\n        for (int j = 0; j < m; ++j) {\n            if (grid[i][j] == '.' && !visited[i][j]) {\n                dfs(i, j);\n                rooms++;\n            }\n        }\n    }\n\n    cout << rooms << endl;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    solve();\n    return 0;\n}"
      },
      "applications": [
        "2D grid island / region counting",
        "Image flood fill and maze reachability",
        "Implicit graph modeling"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-course-schedule",
      "folder": "cses/graphs",
      "title": "Course Schedule",
      "sourceFile": "cses/graphs/Course Schedule.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "topological-sort",
        "kahn",
        "dfs",
        "dag",
        "cycle-detection"
      ],
      "summary": "Find a valid topological ordering of n courses subject to m prerequisite edges a -> b, or output IMPOSSIBLE if a cycle exists, via Kahn's BFS algorithm or reversed DFS post-order.",
      "sections": [
        {
          "heading": "Topological Sort Definition",
          "bullets": [
            "Given n courses (1 <= n <= 10^5) and m directed edges a -> b (1 <= m <= 2 * 10^5), where u -> v means u precedes v.",
            "A topological sort orders vertices of a DAG so that for every edge u -> v, u appears before v.",
            "If the graph has any directed cycle, no valid schedule exists -> print IMPOSSIBLE."
          ],
          "diagramNote": "Example DAG 3 -> 1 -> 2 and 4 -> 5 produces valid order 3 4 1 5 2; second example shows 1 -> 2 -> 3, 2 -> 4 -> 5."
        },
        {
          "heading": "Method 1: Kahn's Algorithm (BFS In-degree)",
          "bullets": [
            "Compute indeg[v] for all nodes 1..n.",
            "Enqueue all nodes with indeg[i] == 0 (no unmet prerequisites).",
            "Pop u, append to res, decrement indeg[v] for neighbors v, and enqueue v if indeg[v] == 0.",
            "Valid iff res.size() == n; otherwise a directed cycle prevented remaining nodes from reaching in-degree 0."
          ]
        },
        {
          "heading": "Method 2: DFS Post-Order",
          "bullets": [
            "Visit neighbors recursively, then push u onto a stack after all descendants finish (post-order).",
            "Popping the stack reverses post-order to give topological order.",
            "Why not pre-order? Pre-order emits u before its dependencies v are resolved.",
            "Note: pure visited-only DFS assumes a DAG; to detect IMPOSSIBLE with DFS, track recursionStack (3-state coloring as in Round Trip II)."
          ]
        }
      ],
      "pitfalls": [
        "Pushing nodes in DFS pre-order instead of post-order gives an invalid topological order.",
        "Using DFS topological sort without a recursion-stack / 3-color cycle check silently prints an invalid order when a cycle exists.",
        "With Kahn's algorithm, checking res.size() == n automatically detects cycles anywhere in the graph."
      ],
      "complexity": {
        "time": "O(V + E)",
        "space": "O(V + E)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kahn's Algorithm (BFS Topological Sort + Cycle Detection)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<int>> graph(n + 1);\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n    }\n\n    vector<int> indeg(n + 1, 0);\n    for (int u = 1; u <= n; ++u) {\n        for (int v : graph[u]) {\n            indeg[v]++;\n        }\n    }\n\n    queue<int> q;\n    for (int i = 1; i <= n; ++i) {\n        if (indeg[i] == 0) {\n            q.push(i);\n        }\n    }\n\n    vector<int> res;\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        res.push_back(u);\n        for (int v : graph[u]) {\n            indeg[v]--;\n            if (indeg[v] == 0) {\n                q.push(v);\n            }\n        }\n    }\n\n    if ((int)res.size() == n) {\n        for (int node : res) {\n            cout << node << \" \";\n        }\n        cout << endl;\n        return 0;\n    }\n\n    cout << \"IMPOSSIBLE\" << endl;\n    return 0;\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "DFS-Based Topological Sort (DAG Only Without Cycle Check)",
          "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> graph;\nvector<bool> visited;\nstack<int> order;\n\nvoid dfs(int u) {\n    visited[u] = true;\n    for (int v : graph[u]) {\n        if (!visited[v]) {\n            dfs(v);\n        }\n    }\n    order.push(u);\n}\n\nvector<int> topologicalSort(int n) {\n    visited.assign(n + 1, false);\n    for (int u = 1; u <= n; ++u) {\n        if (!visited[u]) {\n            dfs(u);\n        }\n    }\n    vector<int> result;\n    while (!order.empty()) {\n        result.push_back(order.top());\n        order.pop();\n    }\n    return result;\n}"
        }
      ],
      "applications": [
        "Task scheduling and build-system dependency resolution",
        "DAG dynamic programming ordering",
        "Cycle detection in directed graphs"
      ],
      "cfProblems": [
        {
          "name": "Fox And Names",
          "code": "510C",
          "note": "Deduce character precedence DAG from sorted strings and run topological sort",
          "url": "https://codeforces.com/problemset/problem/510/C"
        },
        {
          "name": "Directing Edges",
          "code": "1385E",
          "note": "Orient undirected edges along topological order of directed edges",
          "url": "https://codeforces.com/problemset/problem/1385/E"
        }
      ]
    },
    {
      "id": "cses-graphs-cycle-finding",
      "folder": "cses/graphs",
      "title": "Cycle Finding",
      "sourceFile": "cses/graphs/Cycle Finding.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "bellman-ford",
        "negative-cycle",
        "shortest-paths",
        "cycle-reconstruction"
      ],
      "summary": "Detect whether a directed weighted graph contains any negative-weight cycle and reconstruct its vertices using Bellman-Ford with zero-initialized distances and n-step relaxant backtracking.",
      "sections": [
        {
          "heading": "Problem & Disconnected Graph Trick",
          "bullets": [
            "Given directed graph with 1 <= n <= 2500, 1 <= m <= 5000, and edge weights -10^9 <= c <= 10^9 (PDF prints '10^-9' typo).",
            "Starting Bellman-Ford only from node 1 misses negative cycles in components unreachable from 1.",
            "Fix 1: add dummy node 0 with 0-weight edges to 1..n (dist[0]=0, others INF). Fix 2 (equivalent & cleaner): initialize all dist[1..n] = 0 so every node starts as a candidate source."
          ],
          "diagramNote": "Disconnected example shows node 1 isolated from negative cycle 2 -> 3 -> 4 -> 2 (weights 1, -2, -1); dummy node 0 connects to 1..4 with weight 0."
        },
        {
          "heading": "Type 1 vs Type 2 Relaxed Nodes & Backtracking",
          "bullets": [
            "Run n Bellman-Ford relaxation iterations; in each iteration track the last relaxed target node x and parent relaxant[v] = u.",
            "If x == -1 after the n-th iteration, no negative cycle exists -> print NO.",
            "If x != -1, x may either lie directly on the negative cycle (Type 1) or be downstream/reachable from it (Type 2, e.g. node 5 in 1 -6-> 2 -(-1)-> 3 -(-2)-> 4 -1-> 2 and 4 -5-> 5).",
            "Move x backwards n times (x = relaxant[x]) to guarantee landing inside the cycle, then walk relaxant[] until returning to x and reverse() the collected cycle."
          ],
          "formula": "for (i = 0..n-1) x = relaxant[x];  // guarantees x is in the cycle",
          "diagramNote": "Worst-case tail diagram: self-loop (-1) on node 1 leading along 1 -> 2 -> 3 -> 4 -> 5; if node 5 is relaxed last, up to n - 1 steps (n steps safely) walk back into cycle {1}."
        }
      ],
      "pitfalls": [
        "Do not initialize dist[] to INF from node 1 only; disconnected negative cycles will go undetected unless dist[] is all 0 (or a dummy node 0 is used).",
        "Do not trace the cycle directly from the n-th iteration's relaxed node x without backtracking n steps first, because x can be a Type 2 node downstream of the cycle (causing an infinite loop or wrong output).",
        "Must reverse() the cycle vector because relaxant[] stores backward pointers (child -> parent).",
        "DFS/BFS cannot replace Bellman-Ford here because cycle detection depends on edge weight sums, not just topology.",
        "Use long long for dist[] to prevent 32-bit overflow across n * 10^9 path weights."
      ],
      "complexity": {
        "time": "O(n * m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Bellman-Ford Negative Cycle Detection & Reconstruction",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\ntypedef tuple<int, int, int> Edge;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<Edge> edges;\n    for (int i = 0; i < m; ++i) {\n        int u, v, wt;\n        cin >> u >> v >> wt;\n        edges.push_back({u, v, wt});\n    }\n\n    vector<ll> dist(n + 1, 0);\n    vector<int> relaxant(n + 1, -1);\n\n    int x = -1;\n    for (int i = 0; i < n; ++i) {\n        x = -1;\n        for (auto [u, v, w] : edges) {\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                relaxant[v] = u;\n                x = v;\n            }\n        }\n    }\n\n    if (x == -1) {\n        cout << \"NO\\n\";\n        return 0;\n    }\n\n    // Move x back n times to ensure we are inside the cycle\n    for (int i = 0; i < n; ++i) {\n        x = relaxant[x];\n    }\n\n    vector<int> cycle;\n    for (int curr = x;; curr = relaxant[curr]) {\n        cycle.push_back(curr);\n        if (curr == x && cycle.size() > 1) {\n            break;\n        }\n    }\n\n    reverse(cycle.begin(), cycle.end());\n\n    cout << \"YES\\n\";\n    for (int node : cycle) {\n        cout << node << \" \";\n    }\n    cout << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Currency arbitrage detection",
        "Minimum mean cycle / negative cycle finding",
        "Difference constraints infeasibility certificates"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-de-bruijn-sequence",
      "folder": "cses/graphs",
      "title": "De Bruijn Sequence",
      "sourceFile": "cses/graphs/De Bruijn Sequence.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "eulerian-circuit",
        "hierholzer",
        "de-bruijn",
        "strings"
      ],
      "summary": "Construct a minimum-length bit string of length 2^n + n - 1 containing every binary substring of length n by finding an Eulerian circuit in the De Bruijn graph via Hierholzer's algorithm.",
      "sections": [
        {
          "heading": "De Bruijn Graph Formulation",
          "bullets": [
            "Over an alphabet of size k (k = 2 for CSES), there are k^n distinct length-n strings, so the shortest De Bruijn sequence has length k^n + n - 1.",
            "Construct a directed graph with k^(n-1) nodes representing all length-(n-1) strings encoded in base k (0 .. k^(n-1) - 1).",
            "From node u and digit d in 0..k-1, add a directed edge labeled d to node v = (u * k + d) % k^(n-1) (shifts u left and appends d).",
            "Every node has in-degree = k and out-degree = k (balanced and strongly connected), guaranteeing an Eulerian circuit."
          ],
          "formula": "v = (u * k + d) % k^(n-1),   length = k^n + n - 1",
          "diagramNote": "For n=3, k=2: nodes are {00, 01, 10, 11}; e.g. from 01 (node 1), d=0 -> 10 (node 2) and d=1 -> 11 (node 3), while 00 has self-loop 0 and 11 has self-loop 1."
        },
        {
          "heading": "Iterative Hierholzer's Algorithm",
          "bullets": [
            "Special case n == 1: simply output the first k alphabet symbols ('01' for k = 2).",
            "Start at node 0 (representing n - 1 copies of alphabet[0]) with incoming digit sentinel -1.",
            "Track nextEdge[v] in 0..k; advance along unused edges until stuck, then pop and push the incoming digit to circuitDigits.",
            "Reverse circuitDigits and prepend n - 1 copies of alphabet[0] to assemble the final string."
          ]
        }
      ],
      "pitfalls": [
        "Handle n == 1 separately (or k^(n-1) = 1 makes modular shift degenerate without care).",
        "Reverse circuitDigits after backtracking in Hierholzer's algorithm, since digits are recorded in reverse finish order.",
        "Do not forget to prepend the starting node's (n - 1) characters ('0' * (n - 1)) before the k^n edge digits.",
        "Use (long long)v * k + d before modulo to prevent integer overflow for larger k, n."
      ],
      "complexity": {
        "time": "O(k^n)",
        "space": "O(k^n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Iterative Hierholzer De Bruijn Sequence Generator (General k, CSES k=2)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n// Generate a De Bruijn sequence for alphabet size k and substring length n.\n// alphabet supports up to 36 symbols: '0'..'9' then 'A'..'Z'.\nstring de_bruijn(int k, int n) {\n    const string alphabet = \"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ\";\n    if (k <= 0 || n <= 0) return \"\";\n    if (k > (int)alphabet.size()) {\n        cerr << \"k too large. Max supported is \" << alphabet.size() << \"\\n\";\n        return \"\";\n    }\n\n    // Special case n == 1: sequence is simply all alphabet symbols once.\n    if (n == 1) {\n        string s;\n        for (int d = 0; d < k; ++d) s.push_back(alphabet[d]);\n        return s;\n    }\n\n    // number of nodes = k^(n-1)\n    long long numNodes = 1;\n    for (int i = 0; i < n - 1; ++i) numNodes *= k;\n\n    vector<int> nextEdge(numNodes, 0);\n\n    // Stack of pairs (node, digitUsedToEnterThisNode)\n    vector<pair<int, int>> stack;\n    stack.reserve(numNodes * k + 5);\n    stack.push_back({0, -1});\n\n    vector<int> circuitDigits;\n    circuitDigits.reserve((size_t)pow(k, n));\n\n    while (!stack.empty()) {\n        int v = stack.back().first;\n        if (nextEdge[v] < k) {\n            int d = nextEdge[v]++;\n            long long u = ((long long)v * k + d) % numNodes;\n            stack.push_back({(int)u, d});\n        } else {\n            auto p = stack.back();\n            stack.pop_back();\n            if (p.second != -1) {\n                circuitDigits.push_back(p.second);\n            }\n        }\n    }\n\n    reverse(circuitDigits.begin(), circuitDigits.end());\n\n    string result;\n    result.reserve(circuitDigits.size() + (n - 1));\n    for (int i = 0; i < n - 1; ++i) result.push_back(alphabet[0]);\n    for (int d : circuitDigits) result.push_back(alphabet[d]);\n\n    return result;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int k, n;\n    cin >> n;\n    k = 2;\n\n    string s = de_bruijn(k, n);\n    cout << s << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Brute-force passcode / combination lock cracking in minimum keystrokes",
        "Genome / k-mer assembly via Eulerian trails on De Bruijn graphs",
        "Pseudorandom sequence and test-pattern generation"
      ],
      "cfProblems": [
        {
          "name": "Tanya and Password",
          "code": "508D",
          "note": "Reconstruct string from 3-char substrings via Eulerian path on 2-char prefix/suffix De Bruijn graph",
          "url": "https://codeforces.com/problemset/problem/508/D"
        }
      ]
    },
    {
      "id": "cses-graphs-distinct-routes",
      "folder": "cses/graphs",
      "title": "Distinct Routes",
      "sourceFile": "cses/graphs/Distinct Routes.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "max-flow",
        "dinic",
        "edge-disjoint-paths",
        "flow-decomposition"
      ],
      "summary": "Find the maximum number of edge-disjoint directed paths from room 1 to room n and reconstruct each path by assigning unit capacities (cap = 1), running Dinic's max flow, and greedily walking edges with flow > 0.",
      "sections": [
        {
          "heading": "Reduction to Unit-Capacity Max Flow",
          "bullets": [
            "Given 2 <= n <= 500 rooms and 1 <= m <= 1000 directed teleporters; each teleporter may be used at most once across all days.",
            "Maximum number of days equals the maximum number of edge-disjoint 1 -> n paths.",
            "Model each teleporter a -> b as an edge with capacity 1, source = 1, sink = n; each unit of flow corresponds to one distinct edge-disjoint path."
          ],
          "diagramNote": "6-node graph (sample input) yields 2 edge-disjoint paths: e.g. 1->2->6 and 1->3->4->6 (or in diagram example 1->2->4->3->6 and 1->4->5->6)."
        },
        {
          "heading": "Greedy Path Reconstruction",
          "bullets": [
            "After Dinic returns maxPaths, extract maxPaths paths from cur = 1 to n.",
            "At cur, scan edges in adj[cur] for a forward edge with e.flow > 0 (since reverse edges hold negative flow).",
            "Set e.flow = 0 to mark the edge consumed, advance cur = e.to, and append cur to the current route."
          ]
        }
      ],
      "pitfalls": [
        "Only traverse forward edges where e.flow > 0 during reconstruction; reverse edges have e.flow < 0 (here -1) and must be ignored.",
        "Immediately clear e.flow = 0 when taking an edge so no subsequent route reuses it or cycles.",
        "Every teleporter has capacity 1 overall (not per day)."
      ],
      "complexity": {
        "time": "O(E * sqrt(V)) unit-capacity Dinic + O(k * V) path reconstruction",
        "space": "O(V + E)"
      },
      "code": {
        "lang": "cpp",
        "title": "Unit-Capacity Dinic + Edge-Disjoint Path Extraction",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Edge {\n    int to, rev;\n    int cap, flow;\n};\n\nstruct Dinic {\n    int n;\n    vector<vector<Edge>> adj;\n    vector<int> level, it;\n\n    Dinic(int n) : n(n), adj(n), level(n), it(n) {}\n\n    void add_edge(int u, int v, int cap) {\n        Edge a = {v, (int)adj[v].size(), cap, 0};\n        Edge b = {u, (int)adj[u].size(), 0, 0};\n        adj[u].push_back(a);\n        adj[v].push_back(b);\n    }\n\n    bool bfs(int s, int t) {\n        fill(level.begin(), level.end(), -1);\n        queue<int> q;\n        q.push(s);\n        level[s] = 0;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            for (auto &e : adj[u]) {\n                if (e.cap - e.flow > 0 && level[e.to] == -1) {\n                    level[e.to] = level[u] + 1;\n                    q.push(e.to);\n                }\n            }\n        }\n        return level[t] != -1;\n    }\n\n    int dfs(int u, int t, int f) {\n        if (u == t) return f;\n        for (int &i = it[u]; i < (int)adj[u].size(); i++) {\n            Edge &e = adj[u][i];\n            if (e.cap - e.flow > 0 && level[e.to] == level[u] + 1) {\n                int pushed = dfs(e.to, t, min(f, e.cap - e.flow));\n                if (pushed > 0) {\n                    e.flow += pushed;\n                    adj[e.to][e.rev].flow -= pushed;\n                    return pushed;\n                }\n            }\n        }\n        return 0;\n    }\n\n    int maxflow(int s, int t) {\n        int flow = 0;\n        while (bfs(s, t)) {\n            fill(it.begin(), it.end(), 0);\n            while (int pushed = dfs(s, t, 1e9))\n                flow += pushed;\n        }\n        return flow;\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n    Dinic dinic(n + 1);\n\n    for (int i = 0; i < m; i++) {\n        int a, b;\n        cin >> a >> b;\n        dinic.add_edge(a, b, 1);\n    }\n\n    int maxPaths = dinic.maxflow(1, n);\n    cout << maxPaths << \"\\n\";\n\n    // Extract paths using DFS on residual network\n    vector<vector<int>> routes;\n    for (int i = 0; i < maxPaths; i++) {\n        vector<int> path;\n        int cur = 1;\n        path.push_back(cur);\n        while (cur != n) {\n            bool found = false;\n            for (auto &e : dinic.adj[cur]) {\n                // If there's flow in forward direction, use it\n                if (e.flow > 0 && e.to >= 1 && e.to <= n) {\n                    e.flow = 0; // Mark this edge as used\n                    cur = e.to;\n                    path.push_back(cur);\n                    found = true;\n                    break;\n                }\n            }\n            if (!found) break; // Shouldn't happen if flow is valid\n        }\n        routes.push_back(path);\n    }\n\n    for (auto &path : routes) {\n        cout << path.size() << \"\\n\";\n        for (int x : path) cout << x << \" \";\n        cout << \"\\n\";\n    }\n    return 0;\n}"
      },
      "applications": [
        "Edge-disjoint routing and network fault tolerance",
        "Flow decomposition into explicit paths",
        "Vertex-disjoint paths (via node splitting)"
      ],
      "cfProblems": [
        {
          "name": "Soldier and Traveling",
          "code": "546E",
          "note": "Read edge flows from residual network after running Dinic max flow",
          "url": "https://codeforces.com/problemset/problem/546/E"
        }
      ]
    },
    {
      "id": "cses-graphs-download-speed",
      "folder": "cses/graphs",
      "title": "Download Speed",
      "sourceFile": "cses/graphs/Download Speed.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "max-flow",
        "flow-network",
        "residual-network",
        "dinic"
      ],
      "summary": "Compute the maximum download speed (maximum flow) from server 1 to computer n over m directed connections; establishes formal flow network rules, valid/invalid flow examples, and the residual network (pair with Dinic's Algorithm for implementation).",
      "sections": [
        {
          "heading": "Flow Network & Validity Rules",
          "bullets": [
            "Given 1 <= n <= 500 computers, 1 <= m <= 1000 directed connections with capacity 1 <= c <= 10^9; source = 1, sink = n.",
            "Edge rule: for every edge e, 0 <= f(e) <= c(e).",
            "Vertex rule (flow conservation): for every vertex v other than s and t, sum of incoming flows equals sum of outgoing flows.",
            "Value of a flow: val(f) = outflow(s) - inflow(s) (equals inflow(t) - outflow(t)); can mathematically be negative if flow returns from t to s.",
            "Circular flows inside the network and flow entering s or leaving t can still be completely valid flows."
          ],
          "formula": "0 <= f(e) <= c(e);   val(f) = outflow(s) - inflow(s)",
          "diagramNote": "Includes diagrams of valid flows (including circular internal loop and max flow = 7 on 6-node graph) and invalid flows (one breaking vertex conservation 1 in vs 2+1 out; another breaking edge rules with -1/4 and 4/2)."
        },
        {
          "heading": "Why Naive Greedy Fails & Residual Network",
          "bullets": [
            "Greedily saturating paths without undo fails: taking diagonal 1 -> 2 -> 5 -> 6 (flow 1) blocks 1 -> 2 -> 3 -> 6 and 1 -> 4 -> 5 -> 6 (optimal max flow = 2).",
            "For every original edge (u -> v) with capacity c(u, v) and flow f(u, v), the residual network adds:",
            "1. Forward edge (u -> v) with remaining capacity c(u, v) - f(u, v) (how much more can be pushed).",
            "2. Backward edge (v -> u) with remaining capacity f(u, v) (how much flow can be pulled back / rerouted).",
            "Repeatedly augment along s -> t paths in the residual graph (using Dinic's or Edmonds-Karp) until no augmenting path remains."
          ],
          "formula": "res(u -> v) = c(u, v) - f(u, v),   res(v -> u) = f(u, v)"
        }
      ],
      "pitfalls": [
        "Edge capacities reach 10^9, so total max flow can exceed 32-bit int; use 64-bit long long for capacities and flow.",
        "Do not augment without backward residual edges — early greedy path choices will block optimal routing.",
        "The PDF itself focuses on flow theory and residual network construction; see the Dinic's Algorithm note for the C++ max-flow solver."
      ],
      "complexity": {
        "time": "O(V^2 * E) with Dinic's (or O(V * E^2) with Edmonds-Karp)",
        "space": "O(V + E)"
      },
      "code": null,
      "applications": [
        "Bandwidth / throughput maximization",
        "Bipartite matching and circulation problems",
        "Min-cut partitioning"
      ],
      "cfProblems": [
        {
          "name": "Soldier and Traveling",
          "code": "546E",
          "note": "Direct max-flow feasibility on directed network",
          "url": "https://codeforces.com/problemset/problem/546/E"
        },
        {
          "name": "Array and Operations",
          "code": "498C",
          "note": "Classic Dinic max-flow application",
          "url": "https://codeforces.com/problemset/problem/498/C"
        }
      ]
    },
    {
      "id": "cses-graphs-flight-discount",
      "folder": "cses/graphs",
      "title": "Flight Discount",
      "sourceFile": "cses/graphs/Flight Discount.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "dijkstra",
        "state-space-graph",
        "shortest-paths"
      ],
      "summary": "Find the cheapest flight route from city 1 to city n when a single flight price x can be halved to floor(x / 2), solved via Dijkstra over a 2-state graph dist[node][used].",
      "sections": [
        {
          "heading": "State-Space Modeling",
          "bullets": [
            "Given 2 <= n <= 10^5 cities, 1 <= m <= 2 * 10^5 directed flights, positive costs 1 <= c <= 10^9; always reachable from 1 to n.",
            "Track two states per vertex u: state 0 (coupon not used yet) and state 1 (coupon already used).",
            "dist[u][0] = min cost to reach u without using discount; dist[u][1] = min cost to reach u having used the discount."
          ],
          "diagramNote": "2-layer transition grid (Full / Half) from u to v: Full->Full (+w), Full->Half (+w/2), Half->Half (+w)."
        },
        {
          "heading": "State Transitions & Dijkstra",
          "bullets": [
            "From (u, 0) along edge (u -> v, w): transition to (v, 0) with cost + w, or use coupon to transition to (v, 1) with cost + w / 2.",
            "From (u, 1) along edge (u -> v, w): cannot reuse coupon, only transition to (v, 1) with cost + w.",
            "Min-heap stores {currDist, node, used}; skip stale entries with currDist > dist[node][used]. Answer is dist[n][1] (or min(dist[n][0], dist[n][1]))."
          ],
          "formula": "dist[v][0] = min(..., dist[u][0] + w);  dist[v][1] = min(..., dist[u][0] + w/2, dist[u][1] + w)"
        }
      ],
      "pitfalls": [
        "Use integer division w / 2 (or w / 2LL), never floating-point w * 0.5, to avoid precision loss on large prices.",
        "Use long long (INF = 1e18) since total path costs can exceed 32-bit int.",
        "Always check if (currDist > dist[node][used]) continue; so stale priority-queue tuples do not re-expand.",
        "Generalizes to up to k coupons by expanding dist[node][0..k]."
      ],
      "complexity": {
        "time": "O((n + m) * log n)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "2-State Dijkstra with Discount Coupon",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define ll long long\nconst ll INF = 1e18;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<pair<int, int>>> graph(n + 1);\n    for (int i = 0; i < m; i++) {\n        int a, b, c;\n        cin >> a >> b >> c;\n        graph[a].push_back({b, c});\n    }\n\n    vector<vector<ll>> dist(n + 1, vector<ll>(2, INF));\n    dist[1][0] = 0;\n\n    // cost, node, state (0 = not used discount, 1 = used)\n    priority_queue<tuple<ll, int, int>, vector<tuple<ll, int, int>>, greater<>> pq;\n    pq.push({0, 1, 0});\n\n    while (!pq.empty()) {\n        auto [currDist, node, used] = pq.top();\n        pq.pop();\n\n        if (currDist > dist[node][used]) continue;\n\n        for (auto [nbr, w] : graph[node]) {\n            if (used == 0) {\n                // Go to nbr without using discount\n                if (currDist + w < dist[nbr][0]) {\n                    dist[nbr][0] = currDist + w;\n                    pq.push({dist[nbr][0], nbr, 0});\n                }\n                // Use discount now\n                if (currDist + w / 2 < dist[nbr][1]) {\n                    dist[nbr][1] = currDist + w / 2;\n                    pq.push({dist[nbr][1], nbr, 1});\n                }\n            } else {\n                // Already used discount, must pay full price\n                if (currDist + w < dist[nbr][1]) {\n                    dist[nbr][1] = currDist + w;\n                    pq.push({dist[nbr][1], nbr, 1});\n                }\n            }\n        }\n    }\n\n    cout << dist[n][1] << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Shortest paths with k discounts / edge skips / free passes",
        "Layered graph / product-graph Dijkstra",
        "Resource-constrained shortest path"
      ],
      "cfProblems": [
        {
          "name": "Minimum Path",
          "code": "1473E",
          "note": "4-state Dijkstra tracking whether max-subtract and min-add edge modifiers have been used",
          "url": "https://codeforces.com/problemset/problem/1473/E"
        }
      ]
    },
    {
      "id": "cses-graphs-flight-routes-check",
      "folder": "cses/graphs",
      "title": "Flight Routes Check",
      "sourceFile": "cses/graphs/Flight Routes Check.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "strongly-connected",
        "dfs",
        "reverse-graph",
        "reachability"
      ],
      "summary": "Check whether a directed graph is strongly connected by running DFS from node 1 on the original graph and on the reversed graph; any unvisited node i yields an unreachable pair (1, i) or (i, 1).",
      "sections": [
        {
          "heading": "Core Theorem & Simplification",
          "bullets": [
            "Given 1 <= n <= 10^5 cities and 1 <= m <= 2 * 10^5 one-way flights.",
            "A directed graph is strongly connected iff every node u can reach every node v.",
            "Equivalently, fix node 1: the graph is strongly connected iff (1) node 1 can reach every node, AND (2) every node can reach node 1."
          ],
          "diagramNote": "Sample 4-node graph has 1->2->3->1 plus 1->4 and 3->4; reversing edges flips u->v into v->u so node 4 has no incoming edges from {1,2,3}, proving 4 cannot reach 2 (or 1)."
        },
        {
          "heading": "Two-DFS Verification",
          "bullets": [
            "Step 1: DFS from 1 on original graph. If any node i is unvisited, 1 cannot reach i -> print NO and '1 i'.",
            "Step 2: Reset visited[], then DFS from 1 on reversed_graph (edge u -> v becomes v -> u).",
            "If any node i is unvisited in reversed_graph, i cannot reach 1 in original graph -> print NO and 'i 1'.",
            "Otherwise every u can route via u -> 1 -> v, so print YES."
          ]
        }
      ],
      "pitfalls": [
        "Check the output pair order carefully: print '1 i' when i is unreachable in the forward graph, and 'i 1' (NOT '1 i') when i is unreachable in the reversed graph.",
        "Reset visited[] to false between the forward DFS and the reverse DFS.",
        "Do not confuse weakly connected (ignoring edge directions) with strongly connected."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Two-DFS Strong Connectivity Check via Reversed Graph",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid dfs(int node, vector<vector<int>>& graph, vector<bool>& visited) {\n    if (visited[node]) return;\n    visited[node] = true;\n\n    for (int neighbor : graph[node]) {\n        if (!visited[neighbor]) {\n            dfs(neighbor, graph, visited);\n        }\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<int>> graph(n + 1);\n    vector<vector<int>> reversed_graph(n + 1);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        reversed_graph[v].push_back(u);\n    }\n\n    vector<bool> visited(n + 1, false);\n    dfs(1, graph, visited);\n\n    for (int i = 1; i <= n; ++i) {\n        if (!visited[i]) {\n            cout << \"NO\\n\";\n            cout << \"1 \" << i << \"\\n\";\n            return 0;\n        }\n    }\n\n    fill(visited.begin(), visited.end(), false);\n    dfs(1, reversed_graph, visited);\n\n    for (int i = 1; i <= n; ++i) {\n        if (!visited[i]) {\n            cout << \"NO\\n\";\n            cout << i << \" 1\\n\";\n            return 0;\n        }\n    }\n\n    cout << \"YES\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Single-SCC verification (Kosaraju base check)",
        "Reachability-to-root testing in directed networks",
        "Dead-end / sink-component detection"
      ],
      "cfProblems": [
        {
          "name": "Checkposts",
          "code": "427C",
          "note": "Uses reversed-graph DFS / Kosaraju SCC structure",
          "url": "https://codeforces.com/problemset/problem/427/C"
        }
      ]
    },
    {
      "id": "cses-graphs-flight-routes",
      "folder": "cses/graphs",
      "title": "Flight Routes",
      "sourceFile": "cses/graphs/Flight Routes.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "dijkstra",
        "k-shortest-paths",
        "priority-queue"
      ],
      "summary": "Find the k shortest flight walks (allowing revisited cities and duplicate path costs) from city 1 to city n using modified Dijkstra that stores up to k popped distances per node.",
      "sections": [
        {
          "heading": "Why Standard Dijkstra Needs Modification",
          "bullets": [
            "Given 2 <= n <= 10^5, 1 <= m <= 2 * 10^5, positive weights 1 <= c <= 10^9, and 1 <= k <= 10; at least k routes exist.",
            "Routes may revisit cities and ties with equal price must each be counted.",
            "Standard Dijkstra discards a node after 1 visit; here each node can be expanded up to k times."
          ]
        },
        {
          "heading": "K-Visits Modified Dijkstra",
          "bullets": [
            "Maintain dist[u] as a list of the k smallest distances popped for u so far.",
            "Pop {d, u} from min-heap pq: if dist[u].size() >= k, continue (already settled k best paths to u).",
            "Otherwise append d to dist[u] and push {d + w, v} for every outgoing edge (u -> v, w).",
            "Since pq pops in non-decreasing order of d, dist[n][0..k-1] are automatically sorted."
          ]
        }
      ],
      "pitfalls": [
        "Do not maintain a boolean visited[u] array; a city may appear on multiple of the k shortest walks or be revisited along a single walk.",
        "Always enforce dist[u].size() >= k before expanding neighbors so cycles cannot loop forever.",
        "Use long long for distances (max path cost can reach 10^14).",
        "Optional optimization: terminate early once dist[n].size() == k, or maintain a size-k max-heap per node to prune worse distances before pushing into pq."
      ],
      "complexity": {
        "time": "O(n + k * m * log(k * m))",
        "space": "O(k * n)"
      },
      "code": {
        "lang": "cpp",
        "title": "Modified Dijkstra for K Shortest Walks",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define ll long long\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n\n    vector<vector<pair<int, ll>>> graph(n + 1);\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        ll w;\n        cin >> u >> v >> w;\n        graph[u].push_back({v, w});\n    }\n\n    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;\n    vector<vector<ll>> dist(n + 1);\n    pq.push({0, 1});\n\n    while (!pq.empty()) {\n        auto [d, u] = pq.top();\n        pq.pop();\n\n        if ((int)dist[u].size() >= k) continue;\n        dist[u].push_back(d);\n\n        for (auto [v, w] : graph[u]) {\n            ll new_dist = d + w;\n            pq.push({new_dist, v});\n        }\n    }\n\n    for (int i = 0; i < k; ++i) {\n        cout << dist[n][i] << \" \";\n    }\n    cout << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "K-shortest paths / alternative route recommendation",
        "Bounded-revisit priority-queue search"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-game-routes",
      "folder": "cses/graphs",
      "title": "Game Routes",
      "sourceFile": "cses/graphs/Game Routes.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "dag",
        "topological-sort",
        "kahn",
        "dp-on-dag"
      ],
      "summary": "Count the number of distinct paths from level 1 to level n modulo 10^9 + 7 in a DAG by computing a topological order via Kahn's algorithm and accumulating dp[v] = (dp[v] + dp[u]) % MOD.",
      "sections": [
        {
          "heading": "Why Topological Sort + DP",
          "bullets": [
            "Given a DAG with 1 <= n <= 10^5 levels and 1 <= m <= 2 * 10^5 directed teleporters.",
            "State: dp[v] = number of distinct paths from node 1 to node v.",
            "Plain DFS or BFS from node 1 can reach a vertex v before all of its predecessors u have finalized dp[u], producing wrong counts.",
            "Topological sorting guarantees every predecessor u of v is processed before v."
          ],
          "diagramNote": "Shows multiple predecessors with path counts x1, x2, x3 converging into a node whose total count becomes x1 + x2 + x3."
        },
        {
          "heading": "Algorithm Steps",
          "bullets": [
            "Run Kahn's algorithm (compute indeg[], seed queue with all indeg[i] == 0, build topological order).",
            "Initialize dp[1] = 1, dp[others] = 0.",
            "For each u in order, for each neighbor v in graph[u]: dp[v] = (dp[v] + dp[u]) % MOD (MOD = 1e9 + 7).",
            "Print dp[n]."
          ],
          "formula": "dp[1] = 1;  dp[v] = (dp[v] + dp[u]) % (10^9 + 7)"
        }
      ],
      "pitfalls": [
        "In Kahn's algorithm, enqueue ALL nodes with indeg[i] == 0 (1..n), not just node 1; otherwise nodes reachable from both 1 and an unqueued 0-indegree node never get indeg reduced to 0.",
        "Do not accumulate counts during raw BFS/DFS traversal before a vertex's dependencies finish.",
        "Take modulo 10^9 + 7 at every addition step."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kahn's Topological Sort + Path Counting DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<int>> graph(n + 1);\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n    }\n\n    // Topological Sort using Kahn's Algorithm\n    vector<int> indeg(n + 1, 0);\n    for (int u = 1; u <= n; ++u) {\n        for (int v : graph[u]) {\n            indeg[v]++;\n        }\n    }\n\n    queue<int> q;\n    vector<int> order;\n    for (int i = 1; i <= n; ++i) {\n        if (indeg[i] == 0) {\n            q.push(i);\n        }\n    }\n\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        order.push_back(u);\n        for (int v : graph[u]) {\n            indeg[v]--;\n            if (indeg[v] == 0) {\n                q.push(v);\n            }\n        }\n    }\n\n    const int MOD = 1e9 + 7;\n    vector<int> dp(n + 1, 0);\n    dp[1] = 1;\n\n    for (int u : order) {\n        for (int v : graph[u]) {\n            dp[v] = (dp[v] + dp[u]) % MOD;\n        }\n    }\n\n    cout << dp[n] << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Counting paths and combinatorics on DAGs",
        "Critical path / longest path DP on DAGs",
        "State-transition counting in acyclic dependency graphs"
      ],
      "cfProblems": [
        {
          "name": "Substring",
          "code": "919D",
          "note": "Kahn's topological sort + DP over DAG transitions",
          "url": "https://codeforces.com/problemset/problem/919/D"
        }
      ]
    },
    {
      "id": "cses-graphs-giant-pizza",
      "folder": "cses/graphs",
      "title": "Giant Pizza",
      "sourceFile": "cses/graphs/Giant Pizza.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "2-sat",
        "scc",
        "kosaraju",
        "implication-graph"
      ],
      "summary": "Solve 2-SAT over m pizza toppings and n two-literal wishes by encoding each clause (x v y) as (~x -> y) and (~y -> x) in a 2-variable implication graph, finding SCCs via Kosaraju's algorithm, and assigning x = true when comp[x] > comp[~x].",
      "sections": [
        {
          "heading": "2-SAT Formulation & Implication Graph",
          "bullets": [
            "Statement input gives n wishes (clauses) and m toppings (variables), 1 <= n, m <= 10^5.",
            "Each wish (x v y) is logically equivalent to two directed implications: (~x -> y) and (~y -> x).",
            "Encode n variables into 2n nodes (0-indexed): node i represents +i (include topping i+1), and node i + n represents -i (exclude topping i+1).",
            "negateVar(x) maps x -> x + n (if x < n) or x - n (if x >= n)."
          ],
          "formula": "(x v y)  <=>  (~x -> y) AND (~y -> x)",
          "diagramNote": "Walkthrough for (a v ~b) ^ (~a v b) ^ (~a v ~b) ^ (a v ~c): builds implications c -> a, a <-> b, a -> ~b, b -> ~a, ~a <-> ~b, ~a -> ~c; SCCs are {c}, {a,b}, {~b,~a}, {~c} in topological order (since no x and ~x share an SCC, it is satisfiable)."
        },
        {
          "heading": "Kosaraju SCCs & Truth Assignment",
          "bullets": [
            "Run dfs1 on adj (implication graph) to push all 2n literal nodes onto st in post-order.",
            "Pop st and run dfs2 on adjRev (transposed graph) to assign topological SCC IDs component[u] starting from 0.",
            "If component[i] == component[negateVar(i)] for any variable i, x ->* ~x and ~x ->* x -> contradiction -> print IMPOSSIBLE.",
            "Otherwise set assignment[i] = (component[i] > component[negateVar(i)]) so true literals appear later in topological condensation order (cannot imply false)."
          ],
          "formula": "Unsatisfiable iff comp[x] == comp[~x];  else x = (comp[x] > comp[~x])"
        }
      ],
      "pitfalls": [
        "Watch the variable naming in the code: it reads cin >> m >> n (m = clauses/friends, n = toppings/variables), which is swapped relative to the CSES problem statement's n and m.",
        "Do not forget to add reverse edges to adjRev in addClause for Kosaraju's second DFS.",
        "Ensure 2n nodes are all initialized and traversed in both dfs1 (0 .. 2n - 1) and dfs2.",
        "Output '+' or '-' separated by spaces for each of the toppings."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "2-SAT via Implication Graph & Kosaraju's SCCs",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> adj, adjRev;\nvector<int> component;\nvector<bool> assignment, vis;\nstack<int> st;\nint n, m;\n\nint negateVar(int x) {\n    return x < n ? x + n : x - n;\n}\n\nvoid addClause(int x, int y) {\n    adj[negateVar(x)].push_back(y);\n    adj[negateVar(y)].push_back(x);\n    adjRev[y].push_back(negateVar(x));\n    adjRev[x].push_back(negateVar(y));\n}\n\nvoid dfs1(int u) {\n    vis[u] = true;\n    for (int v : adj[u]) {\n        if (!vis[v]) {\n            dfs1(v);\n        }\n    }\n    st.push(u);\n}\n\nvoid dfs2(int u, int comp) {\n    component[u] = comp;\n    for (int v : adjRev[u]) {\n        if (component[v] == -1) {\n            dfs2(v, comp);\n        }\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> m >> n; // m = number of friends (clauses), n = number of toppings\n\n    adj.resize(2 * n);\n    adjRev.resize(2 * n);\n    for (int i = 0; i < m; i++) {\n        string sign1, sign2;\n        int x, y;\n        cin >> sign1 >> x >> sign2 >> y;\n\n        // Convert 1-based to 0-based\n        x--; y--;\n\n        if (sign1 == \"-\") x = negateVar(x);\n        if (sign2 == \"-\") y = negateVar(y);\n\n        addClause(x, y);\n    }\n\n    vis.resize(2 * n, false);\n    for (int i = 0; i < 2 * n; i++) {\n        if (!vis[i]) {\n            dfs1(i);\n        }\n    }\n\n    component.resize(2 * n, -1);\n    int comp = 0;\n    while (!st.empty()) {\n        int u = st.top();\n        st.pop();\n        if (component[u] == -1) {\n            dfs2(u, comp++);\n        }\n    }\n\n    assignment.resize(n);\n    for (int i = 0; i < n; i++) {\n        if (component[i] == component[negateVar(i)]) {\n            cout << \"IMPOSSIBLE\" << endl;\n            return 0;\n        }\n        assignment[i] = component[i] > component[negateVar(i)];\n    }\n\n    for (int i = 0; i < n; i++) {\n        cout << (assignment[i] ? \"+ \" : \"- \");\n    }\n    cout << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "Boolean 2-SAT constraint solving in linear time",
        "Pairwise binary decision / conflict resolution",
        "Implication graph feasibility checking"
      ],
      "cfProblems": [
        {
          "name": "The Door Problem",
          "code": "776D",
          "note": "Model 2-switch-per-door open/closed constraints as a 2-SAT implication graph",
          "url": "https://codeforces.com/problemset/problem/776/D"
        }
      ]
    },
    {
      "id": "cses-graphs-high-score",
      "folder": "cses/graphs",
      "title": "High Score",
      "sourceFile": "cses/graphs/High Score.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "bellman-ford",
        "longest-path",
        "positive-cycle",
        "bfs"
      ],
      "summary": "Find the maximum walk score from room 1 to room n with positive/negative tunnel weights using reversed-sign Bellman-Ford (maximizing dist), then check via two BFS traversals whether any positive cycle lies on a 1 -> n walk (output -1).",
      "sections": [
        {
          "heading": "Bellman-Ford Recap & Why Dijkstra Fails",
          "bullets": [
            "Given 1 <= n <= 2500 rooms, 1 <= m <= 5000 tunnels, and weights -10^9 <= x <= 10^9 (PDF prints '10^-9' typo); always possible to reach n from 1.",
            "Dijkstra assumes visited nodes are finalized and fails with negative weights and cycles.",
            "In a V-node graph, any simple path has at most V - 1 edges; the i-th Bellman-Ford iteration finds optimal walks of <= i edges, so V - 1 iterations suffice without cycles, and the V-th detects cycles."
          ]
        },
        {
          "heading": "Longest Path Modification & Positive-Cycle Reachability",
          "bullets": [
            "Flip relaxation to maximize: initialize dist[1..n] = LLONG_MIN, dist[1] = 0, and relax if dist[u] != LLONG_MIN && dist[u] + wt > dist[v].",
            "After n - 1 iterations, run one more pass over all edges to collect any node v that still improves into cycle_nodes.",
            "A positive cycle only gives infinite score (-1) if it is reachable from 1 AND can reach n.",
            "BFS 1 starts at 1 to filter reachable cycle_nodes into cycle_q; BFS 2 multi-sources from cycle_q to test if n is reachable."
          ],
          "formula": "if (dist[u] != LLONG_MIN && dist[u] + wt > dist[v]) dist[v] = dist[u] + wt",
          "diagramNote": "Sample 4-node graph {1->2(3), 2->4(-1), 1->3(-2), 3->4(7), 1->4(4)} yields best score 5 via 1->3->4; notes also trace standard Bellman-Ford on {1->2(3), 1->3(-2), 2->4(-1), 3->4(7), 4->1(4)}."
        }
      ],
      "pitfalls": [
        "Always guard dist[u] != LLONG_MIN before computing dist[u] + wt; otherwise LLONG_MIN + negative_wt triggers signed integer underflow UB.",
        "Do not return -1 just because a positive cycle exists anywhere; it must be reachable from 1 AND able to reach n.",
        "Use 64-bit long long for dist[] because scores can reach 2500 * 10^9."
      ],
      "complexity": {
        "time": "O(n * m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Max-Relaxation Bellman-Ford + Two-BFS Cycle Reachability",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\ntypedef pair<int, pair<int, int>> Edge;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<Edge> edges(m);\n    vector<vector<int>> graph(n + 1);\n    for (int i = 0; i < m; ++i) {\n        int u, v, wt;\n        cin >> u >> v >> wt;\n        edges[i] = {u, {v, wt}};\n        graph[u].push_back(v);\n    }\n\n    vector<ll> dist(n + 1, LLONG_MIN);\n    dist[1] = 0;\n\n    // Bellman-Ford to find longest path\n    for (int i = 0; i < n - 1; ++i) {\n        for (auto [u, vw] : edges) {\n            int v = vw.first, wt = vw.second;\n            if (dist[u] != LLONG_MIN && dist[u] + wt > dist[v]) {\n                dist[v] = dist[u] + wt;\n            }\n        }\n    }\n\n    // Detect positive cycles\n    set<int> cycle_nodes;\n    for (auto [u, vw] : edges) {\n        int v = vw.first, wt = vw.second;\n        if (dist[u] != LLONG_MIN && dist[u] + wt > dist[v]) {\n            cycle_nodes.insert(v);\n        }\n    }\n\n    // BFS from node 1 to find reachable cycle nodes\n    vector<bool> visited(n + 1, false);\n    queue<int> q;\n    q.push(1);\n\n    queue<int> cycle_q;\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        if (visited[u]) continue;\n        visited[u] = true;\n\n        if (cycle_nodes.count(u)) {\n            cycle_q.push(u);\n        }\n\n        for (int v : graph[u]) {\n            if (!visited[v]) {\n                q.push(v);\n            }\n        }\n    }\n\n    // Check if any cycle node can reach node n\n    visited.assign(n + 1, false);\n    bool can_reach_n = false;\n    while (!cycle_q.empty()) {\n        int u = cycle_q.front();\n        cycle_q.pop();\n        if (visited[u]) continue;\n        visited[u] = true;\n\n        if (u == n) {\n            can_reach_n = true;\n            break;\n        }\n        for (int v : graph[u]) {\n            if (!visited[v]) {\n                cycle_q.push(v);\n            }\n        }\n    }\n\n    if (can_reach_n)\n        cout << \"-1\\n\";\n    else\n        cout << dist[n] << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Maximum-score walks with positive cycle detection",
        "Reachability-filtered Bellman-Ford",
        "Shortest-path / longest-path feasibility with negative weights"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-investigation",
      "folder": "cses/graphs",
      "title": "Investigation",
      "sourceFile": "cses/graphs/Investigation.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": null,
      "rating": null,
      "tags": [
        "graphs",
        "dijkstra",
        "shortest-paths",
        "dp",
        "counting"
      ],
      "summary": "Compute four shortest-path statistics from 1 to n (min cost, count mod 10^9 + 7, min edges, max edges) simultaneously inside a modified Dijkstra over positive edge weights.",
      "sections": [
        {
          "heading": "4-Tuple DP State Table",
          "bullets": [
            "Given 1 <= n <= 10^5, 1 <= m <= 2 * 10^5, positive weights 1 <= c <= 10^9; route from 1 to n is guaranteed.",
            "Maintain dp[n + 1][4] per vertex i: [0] min cost, [1] number of min-cost routes, [2] min flights, [3] max flights.",
            "Base case: dp[1] = {0, 1, 0, 0}; all other entries start as {INF, 0, INF, 0} (code fills INF and overwrites all 4 fields on first strictly-better visit)."
          ],
          "table": {
            "headers": [
              "Index",
              "Meaning",
              "Init at node 1",
              "On better cost (<)",
              "On tied cost (==)"
            ],
            "rows": [
              [
                "dp[v][0]",
                "Min price",
                "0",
                "newDist",
                "unchanged"
              ],
              [
                "dp[v][1]",
                "Route count mod 1e9+7",
                "1",
                "dp[u][1]",
                "(dp[v][1] + dp[u][1]) % MOD"
              ],
              [
                "dp[v][2]",
                "Min flights",
                "0",
                "dp[u][2] + 1",
                "min(dp[v][2], dp[u][2] + 1)"
              ],
              [
                "dp[v][3]",
                "Max flights",
                "0",
                "dp[u][3] + 1",
                "max(dp[v][3], dp[u][3] + 1)"
              ]
            ]
          },
          "diagramNote": "Sample 4-node graph: 1->4(5), 1->2(4)->4(5), 1->3(2)->4(3) has two min-price routes of cost 5 (1->4 and 1->3->4), giving output 5 2 1 2."
        },
        {
          "heading": "Why Single-Pass Dijkstra Works",
          "bullets": [
            "Because all edge weights are strictly positive (c >= 1), shortest-path transitions strictly increase distance.",
            "When node u is popped with currDist == dp[u][0], every shorter/equal path to u has already updated dp[u][1..3], so u's statistics are completely finalized before relaxing neighbors.",
            "Crucially, push {newDist, nbr} into pq ONLY on strict improvement (newDist < dp[nbr][0]), never on tie (newDist == dp[nbr][0])."
          ]
        }
      ],
      "pitfalls": [
        "Do NOT push {newDist, nbr} to the priority queue on ties (newDist == dp[nbr][0]); nbr is already queued with that exact distance, and re-pushing causes exponential blowup / TLE.",
        "Always skip stale PQ entries via if (currDist > dp[node][0]) continue; so dp[node][1..3] are propagated only once from the settled state.",
        "Take modulo 10^9 + 7 on dp[nbr][1], and use long long for costs (INF = 1e18)."
      ],
      "complexity": {
        "time": "O((n + m) * log n)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Modified Dijkstra with 4-Metric Shortest-Path DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\ntypedef long long ll;\nconst ll INF = 1e18;\nconst int MOD = 1e9 + 7;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<pair<int, int>>> graph(n + 1);\n    for (int i = 0; i < m; ++i) {\n        int u, v, wt;\n        cin >> u >> v >> wt;\n        graph[u].push_back({v, wt});\n    }\n\n    vector<vector<ll>> dp(n + 1, vector<ll>(4, INF));\n    dp[1][0] = 0;\n    dp[1][1] = 1;\n    dp[1][2] = 0;\n    dp[1][3] = 0;\n\n    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<>> pq;\n    pq.push({0, 1});\n\n    while (!pq.empty()) {\n        auto [currDist, node] = pq.top();\n        pq.pop();\n\n        if (currDist > dp[node][0]) continue;\n\n        for (auto [nbr, weight] : graph[node]) {\n            ll newDist = currDist + weight;\n            if (newDist < dp[nbr][0]) {\n                dp[nbr][0] = newDist;\n                dp[nbr][1] = dp[node][1]; // copy number of ways\n                dp[nbr][2] = dp[node][2] + 1;\n                dp[nbr][3] = dp[node][3] + 1;\n                pq.push({newDist, nbr});\n            } else if (newDist == dp[nbr][0]) {\n                dp[nbr][1] = (dp[nbr][1] + dp[node][1]) % MOD;\n                dp[nbr][2] = min(dp[nbr][2], dp[node][2] + 1);\n                dp[nbr][3] = max(dp[nbr][3], dp[node][3] + 1);\n            }\n        }\n    }\n\n    cout << dp[n][0] << \" \" << dp[n][1] << \" \" << dp[n][2] << \" \" << dp[n][3] << \"\\n\";\n    return 0;\n}"
      },
      "applications": [
        "Shortest-path DAG DP without explicit DAG construction",
        "Counting shortest paths and computing min/max hop lengths",
        "Lexicographic or multi-criteria shortest-path optimization"
      ],
      "cfProblems": [
        {
          "name": "Dijkstra?",
          "code": "20C",
          "note": "Classic priority-queue Dijkstra with auxiliary path-tracking state",
          "url": "https://codeforces.com/problemset/problem/20/C"
        }
      ]
    },
    {
      "id": "cses-graphs-labyrinth",
      "folder": "cses/graphs",
      "title": "Labyrinth",
      "sourceFile": "cses/graphs/Labyrinth.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1193",
      "rating": null,
      "tags": [
        "graphs",
        "bfs",
        "grid",
        "shortest-path",
        "path-reconstruction"
      ],
      "summary": "Find the shortest path from start 'A' to destination 'B' in an n x m grid with walls '#' using 4-directional BFS and a direction matrix to backtrack the U/D/L/R move sequence.",
      "sections": [
        {
          "heading": "Problem & Implicit Grid Graph Modeling",
          "bullets": [
            "Given an n x m grid (1 <= n, m <= 1000) containing '.' (floor), '#' (wall), one 'A' (start), and one 'B' (end).",
            "Output 'YES', the shortest path length, and a string of 'L', 'R', 'U', 'D' moves; or 'NO' if unreachable.",
            "Implicit graph construction: each walkable cell (r, c) is a node and each valid 4-neighbor move is a unit-weight edge, eliminating the need to store an explicit adjacency list."
          ],
          "diagramNote": "Sample 5x8 grid shows A reaching B via path length 9 (LDDRRRRRU) around '#' walls; unweighted BFS layer diagram illustrates expanding layer-by-layer from A until B is reached in minimum steps."
        },
        {
          "heading": "BFS & Direction Backtracking",
          "bullets": [
            "Run BFS from 'A', marking visited[nr][nc] = true upon enqueueing and storing previousDirection[nr][nc] = DIRECTIONS[d] ('U','R','D','L').",
            "Stop early as soon as 'B' is reached.",
            "If B was visited, backtrack from end to start by subtracting dRow[idx] and dCol[idx] for the stored direction, then reverse the collected characters."
          ],
          "formula": "prev(r, c) = (r - dRow[d], c - dCol[d]) where d is the index of previousDirection[r][c]"
        }
      ],
      "pitfalls": [
        "Mark cells visited when pushing onto the queue rather than when popping; otherwise the same cell can be enqueued multiple times, causing TLE/MLE.",
        "Store only the entering direction char (1 byte) per cell instead of full path strings to keep memory O(N * M).",
        "Do not forget to reverse the backtracked direction string so it goes from A to B instead of B to A."
      ],
      "complexity": {
        "time": "O(N * M)",
        "space": "O(N * M)"
      },
      "code": {
        "lang": "cpp",
        "title": "4-Directional Grid BFS with Direction Backtracking",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nusing pii = pair<int, int>;\n\nconst vector<char> DIRECTIONS = {'U', 'R', 'D', 'L'};\nconst vector<int> dRow = {-1, 0, 1, 0}; // U, R, D, L\nconst vector<int> dCol = {0, 1, 0, -1}; // U, R, D, L\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<string> grid(n);\n    for (int i = 0; i < n; ++i)\n        cin >> grid[i];\n\n    vector<vector<bool>> visited(n, vector<bool>(m, false));\n    vector<vector<char>> previousDirection(n, vector<char>(m, 0));\n\n    pii start, end;\n    for (int row = 0; row < n; ++row) {\n        for (int col = 0; col < m; ++col) {\n            if (grid[row][col] == 'A')\n                start = {row, col};\n            else if (grid[row][col] == 'B')\n                end = {row, col};\n        }\n    }\n\n    queue<pii> q;\n    visited[start.first][start.second] = true;\n    q.push(start);\n\n    bool found = false;\n\n    while (!q.empty() && !found) {\n        auto [row, col] = q.front(); q.pop();\n\n        for (int d = 0; d < 4; ++d) {\n            int newRow = row + dRow[d];\n            int newCol = col + dCol[d];\n\n            if (newRow >= 0 && newRow < n && newCol >= 0 && newCol < m &&\n                !visited[newRow][newCol] && grid[newRow][newCol] != '#') {\n\n                visited[newRow][newCol] = true;\n                previousDirection[newRow][newCol] = DIRECTIONS[d];\n                q.push({newRow, newCol});\n\n                if (make_pair(newRow, newCol) == end) {\n                    found = true;\n                    break;\n                }\n            }\n        }\n    }\n\n    if (!visited[end.first][end.second]) {\n        cout << \"NO\\n\";\n        return 0;\n    }\n\n    // Reconstruct the path\n    string path;\n    pii current = end;\n\n    while (current != start) {\n        char dir = previousDirection[current.first][current.second];\n        path.push_back(dir);\n\n        int index = find(DIRECTIONS.begin(), DIRECTIONS.end(), dir) - DIRECTIONS.begin();\n        current.first -= dRow[index];\n        current.second -= dCol[index];\n    }\n\n    reverse(path.begin(), path.end());\n\n    cout << \"YES\\n\";\n    cout << path.size() << '\\n';\n    cout << path << '\\n';\n\n    return 0;\n}"
      },
      "applications": [
        "Shortest path in 2D mazes and occupancy grids",
        "Robotics / game pathfinding on uniform-cost grids",
        "Template for multi-source grid BFS variants like CSES Monsters"
      ],
      "cfProblems": [
        {
          "name": "Solve The Maze",
          "code": "1365D",
          "note": "Block bad cells with walls then verify reachability to exit on an n x m grid via BFS",
          "url": "https://codeforces.com/problemset/problem/1365/D"
        }
      ]
    },
    {
      "id": "cses-graphs-longest-flight-route",
      "folder": "cses/graphs",
      "title": "Longest Flight Route",
      "sourceFile": "cses/graphs/Longest Flight Route.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1680",
      "rating": null,
      "tags": [
        "graphs",
        "dag",
        "topological-sort",
        "dp",
        "longest-path"
      ],
      "summary": "Find the longest route (maximum number of cities) from city 1 to city n in a directed acyclic graph (DAG) by computing topological order with Kahn's algorithm followed by longest-path DP and parent backtracking.",
      "sections": [
        {
          "heading": "Problem & Why Plain DFS/BFS Fails",
          "bullets": [
            "Given n cities (2 <= n <= 10^5) and m one-way flights (1 <= m <= 2 * 10^5) forming a DAG; maximize cities visited from 1 to n or output 'IMPOSSIBLE'.",
            "Plain DFS or BFS from node 1 can finalize dp[v] before all incoming edges u -> v have had their dp[u] finalized, yielding suboptimal path lengths.",
            "Topological sorting guarantees that for every directed edge u -> v, u is processed strictly before v."
          ],
          "diagramNote": "Shows sample DAG (1->2->5 vs 1->3->4->5, longest route 1 3 4 5 of 4 cities) and multi-incoming-edge relaxation max(x1, x2, x3) into destination."
        },
        {
          "heading": "Topological Sort + Longest Path DP",
          "bullets": [
            "Step 1 (Kahn's Algorithm): compute in-degrees indeg[1..n], enqueue all nodes with indeg[i] == 0, and repeatedly pop u, append to order, and decrement indeg[v] for neighbors.",
            "Step 2 (DAG DP): initialize dp[1..n] = INT_MIN and dp[1] = 0 (counting edges from 1), parent[1..n] = -1.",
            "For each u in topological order: skip if dp[u] == INT_MIN (unreachable from 1); otherwise relax dp[v] = dp[u] + 1 and parent[v] = u whenever dp[u] + 1 > dp[v].",
            "Step 3-4: if dp[n] == INT_MIN print 'IMPOSSIBLE'; else backtrack from n via parent[], reverse, and print path.size() and the path."
          ],
          "formula": "dp[v] = \\max_{(u \\to v)} (dp[u] + 1), \\quad dp[1] = 0 \\text{ (edge count)}"
        }
      ],
      "pitfalls": [
        "Must guard transitions with `if (dp[u] == INT_MIN) continue;`: nodes unreachable from 1 (such as 0-indegree nodes other than 1) must not relax neighbors or overflow INT_MIN + 1.",
        "Note the implementation tracks edge count (dp[1] = 0) and prints path.size() for the city count, whereas the overview slide illustrates city count (dp[1] = 1); keep both consistent if outputting dp[n] directly.",
        "Remember to enqueue ALL nodes with indeg == 0 in Kahn's algorithm, not just node 1, so unreachable upstream nodes do not block downstream nodes reachable from 1."
      ],
      "complexity": {
        "time": "O(n + m) (Topological Sort O(n + m) + Relaxation O(m) + Reconstruction O(n))",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kahn's Topological Sort + DAG Longest Path DP",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<int>> graph(n + 1);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n    }\n\n    // Step 1: Topological Sort using Kahn's Algorithm\n    vector<int> indeg(n + 1, 0);\n    for (int u = 1; u <= n; ++u) {\n        for (int v : graph[u]) {\n            indeg[v]++;\n        }\n    }\n\n    queue<int> q;\n    vector<int> order;\n\n    for (int i = 1; i <= n; ++i) {\n        if (indeg[i] == 0) {\n            q.push(i);\n        }\n    }\n\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        order.push_back(u);\n        for (int v : graph[u]) {\n            indeg[v]--;\n            if (indeg[v] == 0) {\n                q.push(v);\n            }\n        }\n    }\n\n    // Step 2: Longest path DP on topological order\n    vector<int> dp(n + 1, INT_MIN); // distance\n    vector<int> parent(n + 1, -1);\n    dp[1] = 0;\n\n    for (int u : order) {\n        if (dp[u] == INT_MIN) continue;\n        for (int v : graph[u]) {\n            if (dp[v] < dp[u] + 1) {\n                dp[v] = dp[u] + 1;\n                parent[v] = u;\n            }\n        }\n    }\n\n    // Step 3: Check if path exists\n    if (dp[n] == INT_MIN) {\n        cout << \"IMPOSSIBLE\\n\";\n        return 0;\n    }\n\n    // Step 4: Reconstruct the path\n    vector<int> path;\n    int curr = n;\n    while (curr != -1) {\n        path.push_back(curr);\n        curr = parent[curr];\n    }\n    reverse(path.begin(), path.end());\n\n    cout << path.size() << '\\n';\n    for (int node : path) {\n        cout << node << ' ';\n    }\n    cout << '\\n';\n\n    return 0;\n}"
      },
      "applications": [
        "Critical path analysis (PERT/CPM) in project scheduling",
        "Longest dependency chain in build systems and course prerequisites",
        "Generalized DP over DAGs after SCC condensation"
      ],
      "cfProblems": [
        {
          "name": "Fox And Names",
          "code": "510C",
          "note": "Build precedence DAG from lexicographically sorted strings and verify topological ordering",
          "url": "https://codeforces.com/problemset/problem/510/C"
        }
      ]
    },
    {
      "id": "cses-graphs-mail-delivery",
      "folder": "cses/graphs",
      "title": "Mail Delivery",
      "sourceFile": "cses/graphs/Mail Delivery.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1691",
      "rating": null,
      "tags": [
        "graphs",
        "eulerian-circuit",
        "hierholzer",
        "dfs",
        "undirected-graph"
      ],
      "summary": "Find an Eulerian circuit starting and ending at crossing 1 that traverses every undirected street exactly once using degree-parity checks, edge-ID deletion in Hierholzer's DFS, and a post-traversal connectivity check.",
      "sections": [
        {
          "heading": "Eulerian Path & Circuit Existence Rules",
          "bullets": [
            "Eulerian Path: a walk visiting every edge exactly once (vertices may repeat; endpoints may differ).",
            "Eulerian Circuit (Cycle): an Eulerian Path starting and ending at the same vertex.",
            "Isolated vertices (degree 0) can be ignored for connectivity when checking existence, except that all edges must lie in the component containing the start vertex (crossing 1 here)."
          ],
          "table": {
            "headers": [
              "Graph Type",
              "Eulerian Circuit Exists Iff",
              "Eulerian Path Exists Iff"
            ],
            "rows": [
              [
                "Undirected",
                "Connected (ignoring isolated vertices) AND every vertex has even degree",
                "Connected (ignoring isolated vertices) AND 0 or 2 vertices have odd degree (2 -> start/end at odd vertices)"
              ],
              [
                "Directed",
                "Strongly connected (on non-isolated vertices) AND indeg == outdeg for every vertex",
                "Weakly connected (on non-isolated vertices) AND one vertex has outdeg - indeg == 1 (start), one has indeg - outdeg == 1 (end), rest have indeg == outdeg"
              ]
            ]
          },
          "diagramNote": "Illustrates a 6-node, 8-edge undirected graph with Eulerian circuit 1 -> 2 -> 6 -> 3 -> 2 -> 4 -> 5 -> 3 -> 1."
        },
        {
          "heading": "Hierholzer's Algorithm via Modified DFS",
          "bullets": [
            "Assign each undirected edge an ID i in [0, m-1] and push {v, i} into graph[u] and {u, i} into graph[v], incrementing deg[u] and deg[v].",
            "First check if any vertex i in 1..n has deg[i] % 2 != 0; if so, print 'IMPOSSIBLE'.",
            "Run dfs(1): while graph[node] is non-empty, pop the back edge, skip if seen[edge.second] is true, mark seen[edge.second] = true, and recurse on edge.first; push node to path on backtrack.",
            "Verify path.size() == m + 1 (ensuring all m edges were connected to node 1); otherwise print 'IMPOSSIBLE'. Print path in reverse."
          ]
        }
      ],
      "pitfalls": [
        "Checking only even degrees is insufficient: if edges exist in a component disconnected from crossing 1, dfs(1) misses them, so verifying path.size() == m + 1 is mandatory.",
        "Always pop the edge from graph[node] before checking `if (seen[edge.second]) continue;` so each adjacency entry is examined once in O(N + M) rather than rescanning skipped edges in O(M^2).",
        "Isolated vertices (degree 0) other than 1 are valid as long as all m edges are in node 1's component (path.size() == m + 1 handles this automatically)."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Hierholzer's Algorithm for Undirected Eulerian Circuit",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<pair<int, int>>> graph;\nvector<int> deg;\nvector<bool> seen;\nvector<int> path;\n\nvoid dfs(int node) {\n    while(!graph[node].empty()) {\n        auto edge = graph[node].back();\n        graph[node].pop_back();\n        if(seen[edge.second]) continue;\n        seen[edge.second] = true;\n        dfs(edge.first);\n    }\n    path.push_back(node);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    graph.resize(n+1);\n    deg.resize(n+1, 0);\n\n    for(int i=0; i<m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back({v, i});\n        graph[v].push_back({u, i});\n        deg[u]++;\n        deg[v]++;\n    }\n\n    for(int i=1; i<=n; ++i) {\n        if(deg[i] % 2 != 0) {\n            cout << \"IMPOSSIBLE\" << endl;\n            return 0;\n        }\n    }\n\n    seen.resize(m, false);\n    path.clear();\n\n    dfs(1);\n\n    if(path.size() != m + 1) {\n        cout << \"IMPOSSIBLE\" << endl;\n    } else {\n        for(int i=path.size() - 1; i >= 0; --i) {\n            cout << path[i] << \" \";\n        }\n        cout << endl;\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Route inspection / Chinese Postman tour traversal",
        "De Bruijn sequence construction and genome assembly",
        "Circuit board drilling and single-stroke drawing puzzles"
      ],
      "cfProblems": [
        {
          "name": "Tanya and Password",
          "code": "508D",
          "note": "Directed Eulerian path over 2-character prefix/suffix nodes to reconstruct string from 3-grams",
          "url": "https://codeforces.com/problemset/problem/508/D"
        }
      ]
    },
    {
      "id": "cses-graphs-message-route",
      "folder": "cses/graphs",
      "title": "Message Route",
      "sourceFile": "cses/graphs/Message Route.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1667",
      "rating": null,
      "tags": [
        "graphs",
        "bfs",
        "shortest-path",
        "undirected-graph",
        "path-reconstruction"
      ],
      "summary": "Find the minimum number of computers on a path from computer 1 to computer n in an unweighted undirected network and reconstruct the route using BFS with a parent array.",
      "sections": [
        {
          "heading": "Problem & Unweighted BFS Intuition",
          "bullets": [
            "Given n computers (2 <= n <= 10^5) and m bidirectional connections (1 <= m <= 2 * 10^5), find the shortest path from computer 1 to computer n or output 'IMPOSSIBLE'.",
            "Because every cable has unit cost, Breadth-First Search (BFS) explores nodes layer by layer and guarantees the first visit to n uses the minimum number of edges/computers.",
            "Sample (5 nodes, 5 edges): shortest route 1 -> 4 -> 5 visits 3 computers."
          ],
          "diagramNote": "Shows 5-node undirected sample graph (1-2, 1-3, 1-4, 2-3, 5-4) and layered BFS expansion from node 1 to N."
        },
        {
          "heading": "Parent-Array Path Reconstruction",
          "bullets": [
            "Store only parent[v] = u (not full paths) when discovering an unvisited neighbor v during BFS.",
            "Stop early as soon as v == n.",
            "If !found output 'IMPOSSIBLE'; otherwise walk curr = n via curr = parent[curr] until -1, reverse path, and print path.size() followed by the vertices."
          ]
        }
      ],
      "pitfalls": [
        "Output k is the number of computers (vertices = edges + 1), which equals path.size(), not the edge count.",
        "Initialize parent[] to -1 so the loop `while (curr != -1)` terminates cleanly right after pushing node 1.",
        "Mark visited[v] = true before pushing v into the queue to avoid duplicate visits."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Unweighted Graph BFS with Parent Tracking",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl \"\\n\"\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    vector<vector<int>> graph;\n    vector<bool> visited;\n    vector<int> parent;\n\n    int n, m;\n    cin >> n >> m;\n\n    graph.resize(n+1);\n    visited.assign(n+1, false);\n    parent.assign(n+1, -1);\n\n    for(int i=0; i<m; i++) {\n        int u, v;\n        cin >> u >> v;\n\n        graph[u].push_back(v);\n        graph[v].push_back(u);\n    }\n\n    queue<int> q;\n    q.push(1);\n    visited[1] = true;\n    bool found = false;\n\n    while(!q.empty() && !found) {\n        int u = q.front();\n        q.pop();\n\n        for(int v : graph[u]) {\n            if(!visited[v]) {\n                visited[v] = true;\n                parent[v] = u;\n                q.push(v);\n\n                if(v == n) {\n                    found = true;\n                    break;\n                }\n            }\n        }\n    }\n\n    if(!found) {\n        cout << \"IMPOSSIBLE\" << endl;\n        return 0;\n    }\n\n    vector<int> path;\n    int curr = n;\n    while(curr != -1) {\n        path.push_back(curr);\n        curr = parent[curr];\n    }\n\n    reverse(path.begin(), path.end());\n    cout << path.size() << endl;\n    for (int node : path) {\n        cout << node << \" \";\n    }\n    cout << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "Minimum-hop routing in communication and social networks",
        "Unweighted shortest-path template with parent backtracking"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-monsters",
      "folder": "cses/graphs",
      "title": "Monsters",
      "sourceFile": "cses/graphs/Monsters.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1194",
      "rating": null,
      "tags": [
        "graphs",
        "multi-source-bfs",
        "bfs",
        "grid",
        "shortest-path"
      ],
      "summary": "Escape from start 'A' to any boundary cell of an n x m grid while avoiding simultaneously moving monsters 'M' by running a multi-source BFS for monster arrival times followed by a strictly-earlier player BFS.",
      "sections": [
        {
          "heading": "Two-Phase BFS Strategy",
          "bullets": [
            "Grid dimensions 1 <= n, m <= 1000; cells are '.', '#', 'A' (unique start), or 'M' (zero or more monsters).",
            "Naive per-monster BFS would repeat up to O(n * m) traversals; instead, push all 'M' cells into one queue at t = 0 (multi-source BFS) to compute monster_time[r][c] = earliest step any monster reaches (r, c) in a single O(N * M) pass.",
            "Run a second BFS from 'A' tracking dist[r][c]: step into neighbor (nx, ny) only if walkable, unvisited, and dist[x][y] + 1 < monster_time[nx][ny].",
            "As soon as a boundary cell (x == 0 || x == n - 1 || y == 0 || y == m - 1) is reached, reconstruct the path using parent[r][c] directions ('U','D','R','L')."
          ],
          "formula": "\\text{Valid move } (x, y) \\to (nx, ny):\\quad \\text{dist}[x][y] + 1 < \\text{monster\\_time}[nx][ny]",
          "diagramNote": "Sample 5x8 grid shows player escaping right-right-down-down-right (RRDDR, length 5) to boundary cell (4, 6) before monsters intercept."
        },
        {
          "heading": "Common Questions & Practice Analogs",
          "bullets": [
            "Why strictly less (<) than monster_time? Because monsters move simultaneously; arriving at the same minute means you share a square and get caught.",
            "What if 'A' starts already on a boundary cell? Checking boundary on pop handles dist = 0 immediately, returning YES and length 0.",
            "Related grid-BFS / fire-spreading problems noted in slides: CSES Labyrinth, LeetCode Shortest Path in Binary Matrix, GFG Escape the Fire, CSES Message Route."
          ]
        }
      ],
      "pitfalls": [
        "Use strictly `<` (`dist[x][y] + 1 < monster_time[nx][ny]`), NOT `<=`, because tying a monster on a square counts as being caught.",
        "Initialize monster_time to INT_MAX (not -1) so cells unreachable by any monster always allow safe player passage, and ensure `dist[x][y] + 1` doesn't overflow (dist <= n * m <= 10^6 << INT_MAX).",
        "Reuse or re-clear queue `q` cleanly after Phase 1 (it is empty after the while loop), and check boundary upon popping 'A' in case 'A' begins on the border."
      ],
      "complexity": {
        "time": "O(N * M)",
        "space": "O(N * M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Multi-Source Monster BFS + Constraint-Filtered Player BFS",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl '\\n'\nusing pii = pair<int, int>;\n\nconst vector<char> DIR = {'U', 'D', 'R', 'L'};\nconst vector<int> DX = {-1, 1, 0, 0}; // U D R L\nconst vector<int> DY = {0, 0, 1, -1};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<string> grid(n);\n    for (int i = 0; i < n; i++)\n        cin >> grid[i];\n\n    vector<vector<int>> monster_time(n, vector<int>(m, INT_MAX));\n    vector<vector<bool>> visited(n, vector<bool>(m, false));\n    vector<vector<char>> parent(n, vector<char>(m));\n\n    queue<pii> q;\n\n    // Step 1: Multi-source BFS for all Monsters\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < m; j++) {\n            if (grid[i][j] == 'M') {\n                q.push({i, j});\n                monster_time[i][j] = 0;\n            }\n        }\n    }\n\n    while (!q.empty()) {\n        auto [x, y] = q.front(); q.pop();\n\n        for (int d = 0; d < 4; d++) {\n            int nx = x + DX[d];\n            int ny = y + DY[d];\n\n            if (nx >= 0 && nx < n && ny >= 0 && ny < m &&\n                grid[nx][ny] != '#' &&\n                monster_time[nx][ny] > monster_time[x][y] + 1) {\n\n                monster_time[nx][ny] = monster_time[x][y] + 1;\n                q.push({nx, ny});\n            }\n        }\n    }\n\n    // Step 2: BFS from 'A' while avoiding monster reach\n    pii start, exit_point = {-1, -1};\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            if (grid[i][j] == 'A')\n                start = {i, j};\n\n    q.push(start);\n    visited[start.first][start.second] = true;\n    vector<vector<int>> dist(n, vector<int>(m, 0));\n\n    bool escaped = false;\n\n    while (!q.empty() && !escaped) {\n        auto [x, y] = q.front(); q.pop();\n\n        // Check if on boundary\n        if (x == 0 || x == n - 1 || y == 0 || y == m - 1) {\n            exit_point = {x, y};\n            escaped = true;\n            break;\n        }\n\n        for (int d = 0; d < 4; d++) {\n            int nx = x + DX[d];\n            int ny = y + DY[d];\n\n            if (nx >= 0 && nx < n && ny >= 0 && ny < m &&\n                grid[nx][ny] != '#' && !visited[nx][ny] &&\n                dist[x][y] + 1 < monster_time[nx][ny]) {\n\n                visited[nx][ny] = true;\n                dist[nx][ny] = dist[x][y] + 1;\n                parent[nx][ny] = DIR[d];\n                q.push({nx, ny});\n            }\n        }\n    }\n\n    if (!escaped) {\n        cout << \"NO\" << endl;\n        return 0;\n    }\n\n    // Step 3: Reconstruct path\n    string path;\n    pii curr = exit_point;\n    while (curr != start) {\n        char dir = parent[curr.first][curr.second];\n        path.push_back(dir);\n\n        int idx = find(DIR.begin(), DIR.end(), dir) - DIR.begin();\n        curr.first -= DX[idx];\n        curr.second -= DY[idx];\n    }\n\n    reverse(path.begin(), path.end());\n\n    cout << \"YES\" << endl;\n    cout << path.size() << endl;\n    cout << path << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "Fire / hazard spreading evasion in grids",
        "Multi-source distance maps combined with constrained single-source search",
        "Time-dependent shortest path reachability"
      ],
      "cfProblems": [
        {
          "name": "Solve The Maze",
          "code": "1365D",
          "note": "Grid reachability and blocking bad agents before BFS validation",
          "url": "https://codeforces.com/problemset/problem/1365/D"
        }
      ]
    },
    {
      "id": "cses-graphs-planets-and-kingdoms",
      "folder": "cses/graphs",
      "title": "Planets and Kingdoms",
      "sourceFile": "cses/graphs/Planets and Kingdoms.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1683",
      "rating": null,
      "tags": [
        "graphs",
        "scc",
        "kosaraju",
        "dfs",
        "directed-graph"
      ],
      "summary": "Partition n planets into k kingdoms where two planets share a kingdom iff they are mutually reachable (Strongly Connected Components) in O(n + m) using Kosaraju's two-pass DFS algorithm.",
      "sections": [
        {
          "heading": "Strongly Connected Components (SCCs)",
          "bullets": [
            "Given n <= 10^5 planets and m <= 2*10^5 directed teleporters; two planets a and b belong to the same kingdom iff a ->* b and b ->* a.",
            "An SCC is a maximal subset of nodes in a directed graph where every node can reach every other node.",
            "Condensing each SCC into a supernode collapses any directed graph into a DAG."
          ],
          "diagramNote": "Shows 5-node sample graph with SCCs {1, 2, 3} and {4, 5} (with edge 3 -> 4), and its reversed graph where edges flip direction."
        },
        {
          "heading": "Kosaraju's 3-Step Algorithm",
          "bullets": [
            "Step 1 (Finish Order): run DFS across all unvisited vertices on the original graph, pushing each vertex u onto stack `finishOrder` upon finishing.",
            "Step 2 (Transpose / Reverse Graph): construct `reversedGraph` containing edge v -> u for every original edge u -> v.",
            "Step 3 (Extract SCCs): reset `visited`, pop vertices u from `finishOrder`, and for each unvisited u run `dfsReversed(u)` to discover one complete SCC and assign it `currentLabel`."
          ]
        }
      ],
      "pitfalls": [
        "Always reset `visited.assign(n + 1, false)` between Step 1 (original graph) and Step 3 (reversed graph).",
        "Do not confuse finish order with discovery order: push u to `finishOrder` AFTER all outgoing neighbors have finished, and pop from the top of the stack in Step 3.",
        "Print `currentLabel - 1` (since `currentLabel` starts at 1 and increments after each SCC)."
      ],
      "complexity": {
        "time": "O(n + m)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Kosaraju's Two-Pass DFS for SCC Labeling",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> graph, reversedGraph;\nstack<int> finishOrder;\nvector<bool> visited;\n\nvoid dfsOriginal(int u) {\n    visited[u] = true;\n    for (int v : graph[u]) {\n        if (!visited[v])\n            dfsOriginal(v);\n    }\n    finishOrder.push(u);\n}\n\nvoid dfsReversed(int u, vector<int>& component) {\n    visited[u] = true;\n    component.push_back(u);\n    for (int v : reversedGraph[u]) {\n        if (!visited[v])\n            dfsReversed(v, component);\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    graph.resize(n + 1);\n    reversedGraph.resize(n + 1);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        reversedGraph[v].push_back(u);\n    }\n\n    visited.assign(n + 1, false);\n    for (int i = 1; i <= n; ++i) {\n        if (!visited[i])\n            dfsOriginal(i);\n    }\n\n    visited.assign(n + 1, false);\n    vector<int> kingdom(n + 1, 0);\n    int currentLabel = 1;\n\n    while (!finishOrder.empty()) {\n        int u = finishOrder.top();\n        finishOrder.pop();\n\n        if (!visited[u]) {\n            vector<int> component;\n            dfsReversed(u, component);\n            for (int node : component) {\n                kingdom[node] = currentLabel;\n            }\n            currentLabel++;\n        }\n    }\n\n    cout << currentLabel - 1 << '\\n';\n    for (int i = 1; i <= n; ++i) {\n        cout << kingdom[i] << ' ';\n    }\n    cout << '\\n';\n\n    return 0;\n}"
      },
      "applications": [
        "2-SAT satisfiability solvers (CSES Giant Pizza)",
        "Condensation DAG construction for DP over cyclic directed graphs (CSES Coin Collector)",
        "Deadlock detection and call-graph cycle grouping"
      ],
      "cfProblems": [
        {
          "name": "Checkposts",
          "code": "427C",
          "note": "Find SCCs via Kosaraju/Tarjan and compute min cost + count of min-cost nodes per SCC",
          "url": "https://codeforces.com/problemset/problem/427/C"
        }
      ]
    },
    {
      "id": "cses-graphs-planets-cycles",
      "folder": "cses/graphs",
      "title": "Planets Cycles",
      "sourceFile": "cses/graphs/Planets Cycles.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1751",
      "rating": null,
      "tags": [
        "graphs",
        "functional-graph",
        "cycle-detection",
        "dfs",
        "dp"
      ],
      "summary": "In a functional graph (each planet has out-degree 1), compute for every planet i the number of steps before revisiting a planet—equal to (distance to cycle) + (cycle length)—in linear time via DFS cycle detection.",
      "sections": [
        {
          "heading": "Functional Graph Structure & Problem Meaning",
          "bullets": [
            "Given n <= 2 * 10^5 planets and teleporter targets t_i (self-loops t_i = i allowed), each vertex has out-degree exactly 1.",
            "Every connected component of a functional graph consists of a directed cycle with directed trees (tails) flowing into it.",
            "Starting at u, you stop on the first repeat precisely after traversing the tail into the cycle plus one full lap around the cycle."
          ],
          "formula": "\\text{ans}[u] = \\text{dist\\_to\\_cycle}(u) + \\text{cycle\\_len}(u)",
          "diagramNote": "Sample [2, 4, 3, 1, 4] forms cycle 1->2->4->1 (length 3), self-loop 3->3 (length 1), and tail 5->4 (1 + 3 = 4), yielding output [3, 3, 1, 3, 4]."
        },
        {
          "heading": "Single-Pass DFS with Active-Stack Cycle Detection",
          "bullets": [
            "Track visited[u], dist[u] (depth from current DFS start), and dp[u] (initialized to 0).",
            "When advancing u -> v = arr[u]: if v is unvisited, recurse dfs(v, current_dist + 1).",
            "If v is already visited: if dp[v] == 0, v is on the current active recursion stack, so we found a new cycle of length dist[u] - dist[v] + 1 with cycle_start = v; if dp[v] != 0, we entered a previously solved component (cycle_start stays -1).",
            "On DFS unwind: while cycle_start != -1, set dp[u] = cycle_len (and reset cycle_start = -1 once u == cycle_start); for tail nodes outside the cycle, set dp[u] = dp[v] + 1."
          ]
        }
      ],
      "pitfalls": [
        "Distinguishing a new cycle (visited[v] && dp[v] == 0) from merging into an already-solved component (visited[v] && dp[v] != 0) is essential so tail merges do not overwrite dp with a bogus cycle_len.",
        "Deep functional chains up to n = 2 * 10^5 can approach OS recursion stack limits on Windows/local environments (CSES gives sufficient stack, or use iterative path-stack simulation).",
        "Self-loops (arr[u] == u) trigger the `else` branch immediately since visited[u] was set before checking v = arr[u], giving dist[u] - dist[u] + 1 = 1."
      ],
      "complexity": {
        "time": "O(n)",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "DFS Functional Graph Cycle Length + Tail Distance",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n// Data structures to store graph and computation results\nvector<int> arr;     // arr[u] = the planet teleportation target from planet u\nvector<int> dp;      // dp[u] = cycle length if u is in cycle, else distance to cycle + cycle length\nvector<int> visited; // Tracks visited nodes during DFS\nvector<int> dist;    // dist[u] = distance from DFS start node to u\n\n// Variables to track cycle information during DFS\nint cycle_start = -1; // Marks the start node of a detected cycle\nint cycle_len = 0;    // Length of the detected cycle\n\nvoid dfs(int u, int current_dist) {\n    // Skip if node was already visited\n    if (visited[u]) return;\n\n    // Mark node as visited and record its distance from DFS start\n    visited[u] = true;\n    dist[u] = current_dist;\n\n    int v = arr[u]; // The planet this one teleports to\n\n    if (!visited[v]) {\n        // If successor hasn't been visited, continue DFS\n        dfs(v, current_dist + 1);\n    } else {\n        // We've found a visited node - cycle detection\n        if (dp[v] == 0) {\n            // If successor's dp isn't set, this is a new cycle\n            cycle_len = dist[u] - dist[v] + 1; // Calculate cycle length\n            cycle_start = v;                   // Mark where cycle begins\n        } else {\n            // If successor's dp is set, use its cycle length\n            cycle_len = dp[v];\n        }\n    }\n\n    // Update dp for current node\n    if (cycle_start != -1) {\n        // If we're in or after a cycle start\n        dp[u] = cycle_len; // All nodes in cycle get cycle_len\n\n        // If we've completed the cycle, reset the marker\n        if (u == cycle_start) {\n            cycle_start = -1;\n        }\n    } else {\n        // For nodes before the cycle starts\n        dp[u] = dp[v] + 1; // Distance increases by 1 from successor\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n\n    // Initialize data structures\n    arr.resize(n + 1);\n    dp.resize(n + 1, 0);\n    visited.resize(n + 1, false);\n    dist.resize(n + 1, 0);\n\n    // Read input graph\n    for (int i = 1; i <= n; ++i) {\n        cin >> arr[i];\n    }\n\n    // Process each unvisited node\n    for (int i = 1; i <= n; i++) {\n        if (!visited[i]) {\n            // Reset cycle tracking for new component\n            cycle_start = -1;\n            cycle_len = 0;\n            dfs(i, 1); // Start DFS with distance 1\n        }\n    }\n\n    // Output results\n    for (int i = 1; i <= n; i++) {\n        cout << dp[i] << \" \";\n    }\n    cout << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "Periodicity and rho-shape orbit analysis in functional graphs",
        "Preprocessing cycle membership and component lengths before functional graph queries"
      ],
      "cfProblems": [
        {
          "name": "Mouse Hunt",
          "code": "1027D",
          "note": "Functional graph decomposition: every trajectory enters a cycle, so pick min-cost vertex per cycle",
          "url": "https://codeforces.com/problemset/problem/1027/D"
        },
        {
          "name": "Cooperative Game",
          "code": "1137D",
          "note": "Cycle and tail structure in functional graphs (Floyd's tortoise-and-hare / cycle entry)",
          "url": "https://codeforces.com/problemset/problem/1137/D"
        }
      ]
    },
    {
      "id": "cses-graphs-planets-queries-i",
      "folder": "cses/graphs",
      "title": "Planets Queries I",
      "sourceFile": "cses/graphs/Planets Queries I.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1750",
      "rating": null,
      "tags": [
        "graphs",
        "binary-lifting",
        "functional-graph",
        "sparse-table",
        "queries"
      ],
      "summary": "Answer q <= 2*10^5 queries asking which planet you reach after k <= 10^9 teleports from x in O(log k) per query using a 2^i jump table (Binary Lifting).",
      "sections": [
        {
          "heading": "Problem & Motivation for Binary Lifting",
          "bullets": [
            "Given n planets (1 <= n <= 2*10^5), each with a single outgoing portal t_i, process q <= 2*10^5 queries (x, k) with 0 <= k <= 10^9.",
            "Naive step-by-step simulation takes O(k * q) and hits TLE; asking one parent at a time is still O(k).",
            "Binary Lifting precomputes jumps of power-of-two lengths 2^i so any k decomposes into at most O(log k) jumps (e.g., 13 = 2^3 + 2^2 + 2^0 = 8 + 4 + 1)."
          ],
          "diagramNote": "Shows sample functional graph (1 <-> 2, 3 -> 1, 4 -> 4) plus a 4-node tree analogy and jump table storing 2^i-th step destinations per row."
        },
        {
          "heading": "DP Recurrence & Bitwise Query",
          "bullets": [
            "Define up[i][j] = planet reached after 2^i jumps starting from planet j (0-indexed).",
            "Base case: up[0][j] = parents[j] (1 jump).",
            "Transition: jump 2^(i-1) steps from j, then jump another 2^(i-1) steps from that landing planet.",
            "Query(start, jumps): iterate bit i = 0 .. LOG - 1; whenever (jumps & (1 << i)) is non-zero, set current = up[i][current]."
          ],
          "formula": "up[i][j] = up[i - 1][up[i - 1][j]], \\quad \\text{LOG} = 30 \\; (2^{30} > 10^9)"
        }
      ],
      "pitfalls": [
        "Place the power-of-2 index FIRST (`up[LOG][N]` rather than `up[N][LOG]`): accessing `up[i][current]` sequentially across `i` is much more cache-friendly under tight CSES time limits.",
        "For k up to 10^9, LOG = 30 (bits 0..29 cover up to 2^30 - 1 > 10^9); if k were up to 10^18 (as briefly hypothesized in the slide motivation), you must use LOG = 60 and `1LL << i` (avoiding 32-bit `1 << i` UB).",
        "Convert 1-based input planet indices to 0-based before indexing and convert back (+1) on output (or allocate size n + 1 consistently)."
      ],
      "complexity": {
        "time": "Build: O(n log k); Per Query: O(log k); Total: O((n + q) log k)",
        "space": "O(n log k)"
      },
      "code": {
        "lang": "cpp",
        "title": "Binary Lifting Jump Table (0-Based Indexing)",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int LOG = 30; // Enough for k up to 1e9 (2^30 > 1e9)\nvector<vector<int>> up; // up[i][j] = planet after 2^i jumps from j\n\nvoid build(const vector<int>& parents) {\n    int n = parents.size();\n    up.assign(LOG, vector<int>(n));\n\n    // Base case: 2^0 = 1 jump\n    for (int j = 0; j < n; j++) {\n        up[0][j] = parents[j];\n    }\n\n    // Fill the binary lifting table\n    for (int i = 1; i < LOG; i++) {\n        for (int j = 0; j < n; j++) {\n            up[i][j] = up[i - 1][up[i - 1][j]];\n        }\n    }\n}\n\nint query(int start, int jumps) {\n    int current = start;\n    for (int i = 0; i < LOG; i++) {\n        if (jumps & (1 << i)) { // If the i-th bit is set\n            current = up[i][current];\n        }\n    }\n    return current;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, q;\n    cin >> n >> q;\n\n    vector<int> parents(n);\n    for (int i = 0; i < n; i++) {\n        cin >> parents[i];\n        parents[i]--; // Convert to 0-based\n    }\n\n    build(parents);\n\n    while (q--) {\n        int a, k;\n        cin >> a >> k;\n        a--; // Convert to 0-based\n        cout << query(a, k) + 1 << '\\n'; // Convert back to 1-based for output\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "k-th ancestor queries and Lowest Common Ancestor (LCA) in trees",
        "Time-travel / state-transition simulation in functional graphs",
        "Sparse structures and path-aggregate lifting (min/max/sum along k-step jumps)"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-planets-queries-ii",
      "folder": "cses/graphs",
      "title": "Planets Queries II",
      "sourceFile": "cses/graphs/Planets Queries II.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1160",
      "rating": null,
      "tags": [
        "graphs",
        "functional-graph",
        "binary-lifting",
        "dfs",
        "cycles"
      ],
      "summary": "Answer q <= 2*10^5 minimum-teleportation queries from planet a to planet b in a functional graph using DFS post-order lengths len[] plus binary lifting to test tail-path reachability and cycle wrap-around distance.",
      "sections": [
        {
          "heading": "Functional Graph Decomposition & Binary Lifting",
          "bullets": [
            "Given n, q <= 2 * 10^5, each planet has one outgoing edge arr[i] forming tree chains leading into directed cycles.",
            "Naive BFS/DFS per query takes O(n) per query -> O(n^2) TLE.",
            "Precompute binaryLifting[node][level] for 2^level jumps up to MAX_HEIGHT = 20 (2^20 = 1,048,576 > 2 * 10^5).",
            "During post-order DFS (`dfs(arr[node])` before setting `len[node]`), compute `len[node] = len[arr[node]] + 1`."
          ],
          "diagramNote": "Illustrates functional graph 1->2->3->4->5->6->3 where DFS from 1 yields len[1..6] = [6, 5, 4, 3, 2, 1]. Three cases shown: Case 1 (a=1, b=3 on tail), Case 2 (a=6, b=4 wrapping via cycle_entry_a=3), Case 3 (a=6, b=2 unreachable -> -1)."
        },
        {
          "heading": "Three-Case Query Resolution",
          "bullets": [
            "Compute `cycle_entry_a = jump(a, len[a])`, which jumps from a to the cycle's DFS-root entry node (whose len equals the cycle size).",
            "Case 1 (b is ahead on a's DFS path / same non-wrapping branch): if `jump(a, len[a] - len[b]) == b`, then `answer = len[a] - len[b]`.",
            "Case 2 (b is on the cycle and requires wrapping past the DFS cycle root): else if `jump(cycle_entry_a, len[cycle_entry_a] - len[b]) == b`, then `answer = (len[cycle_entry_a] - len[b]) + len[a]`.",
            "Case 3 (different component or b is on a side tail unreachable from a): else `answer = -1`."
          ],
          "formula": "\\text{entry}_a = \\text{jump}(a, \\text{len}[a]); \\quad \\text{ans} = \\begin{cases} \\text{len}[a] - \\text{len}[b] & \\text{if } \\text{jump}(a, \\text{len}[a]-\\text{len}[b]) = b \\\\ (\\text{len}[\\text{entry}_a] - \\text{len}[b]) + \\text{len}[a] & \\text{else if } \\text{jump}(\\text{entry}_a, \\text{len}[\\text{entry}_a]-\\text{len}[b]) = b \\\\ -1 & \\text{otherwise} \\end{cases}"
        }
      ],
      "pitfalls": [
        "The guard `if (dist < 0) return -1;` inside `jump(a, dist)` is critical: when len[a] < len[b], len[a] - len[b] is negative, so Case 1 safely evaluates false and falls through to Case 2.",
        "Understand why `len[node]` is non-zero even on cycle nodes: because `dfs(arr[node])` hits `visited[root]` first and unwinds, `len[root]` equals the cycle length and `jump(a, len[a])` always lands on that cycle's DFS root regardless of which tail branch entered it.",
        "Note the comment typo `220≈1220≈1 million` in the slide annotation means 2^20 ≈ 10^6; MAX_HEIGHT = 20 is required for n <= 2 * 10^5."
      ],
      "complexity": {
        "time": "DFS & Build: O(n log n); Each jump: O(log n); Total queries: O(q log n)",
        "space": "O(n log n)"
      },
      "code": {
        "lang": "cpp",
        "title": "DFS Length + Binary Lifting for Functional Graph Reachability",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nconst int MAX_HEIGHT = 20; // Enough for 2^20 jumps (~1 million nodes)\n\nvector<vector<int>> binaryLifting; // binaryLifting[node][k] = 2^k-th successor\nvector<int> arr;                   // arr[i] = destination of planet i\nvector<int> len;                   // len[node] = DFS post-order steps to DFS cycle root\nvector<bool> visited;              // Track visited nodes for DFS\n\n// Depth-first search to build binary lifting table and calculate lengths\nvoid dfs(int node) {\n    if (visited[node]) return;\n    visited[node] = true;\n\n    // First process the successor\n    dfs(arr[node]);\n\n    // Set the immediate successor (2^0 jump)\n    binaryLifting[node][0] = arr[node];\n\n    // Length is successor's length + 1\n    len[node] = len[binaryLifting[node][0]] + 1;\n\n    // Build binary lifting table for higher powers\n    for (int level = 1; level < MAX_HEIGHT; level++) {\n        binaryLifting[node][level] =\n            binaryLifting[binaryLifting[node][level - 1]][level - 1];\n    }\n}\n\n// Jump 'dist' steps from node 'a'\nint jump(int a, int dist) {\n    if (dist < 0) return -1;\n\n    // Use binary representation of dist to make jumps\n    for (int level = 0; dist > 0; level++, dist >>= 1) {\n        if (dist & 1) {\n            a = binaryLifting[a][level];\n        }\n    }\n    return a;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, q;\n    cin >> n >> q;\n\n    // Initialize data structures\n    arr.resize(n + 1);\n    binaryLifting.assign(n + 1, vector<int>(MAX_HEIGHT));\n    len.assign(n + 1, 0);\n    visited.assign(n + 1, false);\n\n    // Read input graph\n    for (int i = 1; i <= n; i++) {\n        cin >> arr[i];\n    }\n\n    // Process each unvisited node\n    for (int i = 1; i <= n; i++) {\n        if (!visited[i]) {\n            dfs(i);\n        }\n    }\n\n    // Process queries\n    stringstream output;\n    for (int i = 0; i < q; i++) {\n        int a, b;\n        cin >> a >> b;\n\n        // Find the cycle entry point for a (end of its DFS path)\n        int cycle_entry_a = jump(a, len[a]);\n\n        int answer;\n        // Case 1: b is on a's path to the cycle\n        if (jump(a, len[a] - len[b]) == b) {\n            answer = len[a] - len[b];\n        }\n        // Case 2: b is on the cycle and reachable from a's cycle entry\n        else if (jump(cycle_entry_a, len[cycle_entry_a] - len[b]) == b) {\n            answer = (len[cycle_entry_a] - len[b]) + len[a];\n        }\n        // Case 3: b is not reachable\n        else {\n            answer = -1;\n        }\n\n        output << answer << \"\\n\";\n    }\n\n    cout << output.str();\n    return 0;\n}"
      },
      "applications": [
        "Minimum-step reachability in functional / successor graphs",
        "Cycle-index + tree-depth decomposition for state-machine queries"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-police-chase",
      "folder": "cses/graphs",
      "title": "Police Chase",
      "sourceFile": "cses/graphs/Police Chase.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1695",
      "rating": null,
      "tags": [
        "graphs",
        "min-cut",
        "max-flow",
        "dinic",
        "residual-graph"
      ],
      "summary": "Find the minimum set of undirected streets to close to disconnect crossing 1 (bank) from crossing n (harbor) by modeling each street as capacity-1 bidirectional edges, running Dinic's Max-Flow, and cutting edges crossing the residual s-reachability partition.",
      "sections": [
        {
          "heading": "Minimum s-t Cut & Max-Flow Min-Cut Theorem",
          "bullets": [
            "An s-t cut partitions V into (S, T) with S union T = V, S intersect T = empty, s in S, t in T; its capacity C(S, T) is the sum of capacities of edges going from S to T.",
            "Max-Flow Min-Cut Theorem: the maximum flow from s to t equals the minimum capacity of any s-t cut.",
            "Modeling each undirected street (a, b) with unit capacity: add directed edge a -> b (cap 1) and directed edge b -> a (cap 1)."
          ],
          "formula": "C(S, T) = \\sum_{u \\in S} \\sum_{v \\in T} c(u, v), \\qquad \\max\\text{Flow}(s, t) = \\min_{(S, T)} C(S, T)",
          "diagramNote": "Flow network cut diagram shows S = {s, a, b} and T = {c, d, t} with saturated edges a->c (5/5), a->d (3/3), b->d (2/2) yielding min-cut capacity 10, compared against suboptimal cut {s, a} vs {b, c, d, t} of capacity 12."
        },
        {
          "heading": "Extracting Cut Edges from the Residual Graph",
          "bullets": [
            "Run Dinic's max_flow(0, n - 1) on the 0-indexed network.",
            "Run BFS/DFS from source 0 following only residual edges with remaining capacity `e.cap > 0` to mark set S (`reachable`).",
            "For every original undirected edge (a, b): if `reachable[a] && !reachable[b]` (or `reachable[b] && !reachable[a]`), that street crosses the min-cut and must be closed."
          ]
        }
      ],
      "pitfalls": [
        "Remember that each undirected street adds TWO forward edges (a -> b and b -> a, each with its own reverse 0-cap residual edge) — do not confuse an undirected street with a single directed edge + reverse edge.",
        "Do NOT emit edges simply because `e.cap == 0`; an edge inside S -> S can be saturated without belonging to the min-cut. Only edges with one endpoint reachable from s and the other NOT reachable in the residual graph form the min-cut.",
        "Convert 1-based input endpoints (--a; --b) and convert back (a + 1, b + 1) on output."
      ],
      "complexity": {
        "time": "O(V^2 * E) general Dinic bound (O(E * min(V^(2/3), E^(1/2))) on unit-capacity networks; n <= 500, m <= 1000)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Dinic's Max-Flow + Residual Reachability Min-Cut Extraction",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Edge {\n    int to, rev;\n    long long cap;\n};\n\nstruct Dinic {\n    int n;\n    vector<vector<Edge>> g;\n    vector<int> level, it;\n\n    Dinic(int n) : n(n), g(n), level(n), it(n) {}\n\n    void add_edge(int u, int v, long long cap) {\n        g[u].push_back({v, (int)g[v].size(), cap});\n        g[v].push_back({u, (int)g[u].size() - 1, 0}); // reverse edge (capacity 0)\n    }\n\n    bool bfs(int s, int t) {\n        fill(level.begin(), level.end(), -1);\n        queue<int> q;\n        q.push(s);\n        level[s] = 0;\n\n        while(!q.empty()) {\n            int u = q.front(); q.pop();\n            for(auto &e : g[u]) {\n                if(e.cap > 0 && level[e.to] == -1) {\n                    level[e.to] = level[u] + 1;\n                    q.push(e.to);\n                }\n            }\n        }\n        return level[t] != -1;\n    }\n\n    long long dfs(int u, int t, long long f) {\n        if(u == t) return f;\n\n        for(int &i = it[u]; i < (int)g[u].size(); ++i) {\n            Edge &e = g[u][i];\n            if(e.cap > 0 && level[e.to] == level[u] + 1) {\n                long long pushed = dfs(e.to, t, min(f, e.cap));\n                if(pushed > 0) {\n                    e.cap -= pushed;\n                    g[e.to][e.rev].cap += pushed;\n                    return pushed;\n                }\n            }\n        }\n\n        return 0;\n    }\n\n    long long max_flow(int s, int t) {\n        long long flow = 0;\n        while(bfs(s, t)) {\n            fill(it.begin(), it.end(), 0);\n            while(long long pushed = dfs(s, t, LLONG_MAX))\n                flow += pushed;\n        }\n        return flow;\n    }\n\n    // After max flow, find nodes reachable from s in residual graph\n    vector<bool> reachable_from_source(int s) {\n        vector<bool> vis(n, false);\n        queue<int> q;\n        q.push(s);\n        vis[s] = true;\n\n        while(!q.empty()) {\n            int u = q.front(); q.pop();\n            for(auto &e : g[u]) {\n                if(e.cap > 0 && !vis[e.to]) {\n                    vis[e.to] = true;\n                    q.push(e.to);\n                }\n            }\n        }\n\n        return vis;\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n    Dinic dinic(n);\n    vector<pair<int, int>> edges;\n\n    for(int i = 0; i < m; ++i) {\n        int a, b;\n        cin >> a >> b;\n        --a; --b;\n        dinic.add_edge(a, b, 1);\n        dinic.add_edge(b, a, 1); // since streets are two-way\n        edges.push_back({a, b});\n    }\n\n    // 1. Compute max flow\n    long long flow = dinic.max_flow(0, n - 1);\n\n    // 2. Find nodes reachable from source in residual graph\n    vector<bool> reachable = dinic.reachable_from_source(0);\n\n    // 3. Find edges crossing from reachable -> not reachable\n    vector<pair<int, int>> cut;\n    for(auto [a, b] : edges) {\n        if(reachable[a] && !reachable[b])\n            cut.push_back({a, b});\n        else if(reachable[b] && !reachable[a])\n            cut.push_back({b, a});\n    }\n\n    // 4. Output\n    cout << cut.size() << \"\\n\";\n    for(auto [a, b] : cut)\n        cout << a + 1 << \" \" << b + 1 << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Network vulnerability and minimum edge-connectivity bottlenecks",
        "Image segmentation (foreground/background graph cuts)",
        "Project selection / closure problems via s-t min-cut"
      ],
      "cfProblems": [
        {
          "name": "Soldier and Traveling",
          "code": "546E",
          "note": "Model graph constraints and flow extraction via Dinic's max-flow network",
          "url": "https://codeforces.com/problemset/problem/546/E"
        }
      ]
    },
    {
      "id": "cses-graphs-road-construction",
      "folder": "cses/graphs",
      "title": "Road Construction",
      "sourceFile": "cses/graphs/Road Construction.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1676",
      "rating": null,
      "tags": [
        "graphs",
        "dsu",
        "union-find",
        "connected-components",
        "dynamic-connectivity"
      ],
      "summary": "Maintain connected components online across m road additions (n <= 10^5, m <= 2*10^5), printing the total number of components and maximum component size after every day using Disjoint Set Union (DSU) with path compression and union by rank.",
      "sections": [
        {
          "heading": "Why Naive DFS Fails & DSU Core Idea",
          "bullets": [
            "Re-running DFS after each of up to 2 * 10^5 edge additions costs O(m * (n + m)) -> TLE.",
            "DSU groups elements into disjoint sets, each identified by a root representative/leader (`parent[x] == x`), supporting `find(x)` and `merge(x, y)`.",
            "Without optimizations, a skewed union chain `1 -> 2 -> 3 -> 4 -> 5` degrades `find` to O(n) per operation."
          ],
          "diagramNote": "Traces parent[] on 6 elements under Union(2,3), Union(3,4), Union(1,5), Union(1,2) forming chain 2->3->4 and 1->5->4, then illustrates flattening via path compression and attaching smaller-rank tree under larger-rank tree."
        },
        {
          "heading": "Optimizations & Dynamic Component Tracking",
          "bullets": [
            "Path Compression: during `find(x)`, point every visited node directly to the root (`parent[x] = find(parent[x])`).",
            "Union by Rank: attach the shallower tree under the deeper tree's root (`ranks[]`); increment `ranks[ly]++` only when `ranks[lx] == ranks[ly]` (and path compression does not invalidate correctness).",
            "Combined optimizations yield amortized O(alpha(n)) per operation (inverse Ackermann, effectively constant).",
            "Track `comp_count = n`, `max_size = 1`, and component sizes `len[1..n] = 1`; whenever `lx != ly`, decrement `comp_count`, add `len` of absorbed child into surviving root, and update `max_size = max(max_size, max(len[lx], len[ly]))`."
          ],
          "formula": "\\text{Time per op} = O(\\alpha(n)), \\quad \\text{Total} = O(m \\cdot \\alpha(n))"
        }
      ],
      "pitfalls": [
        "Only decrement `comp_count` and update `len`/`max_size` when `lx != ly`; merging two already-connected cities must be a no-op.",
        "Initialize `max_size = 1` (since n >= 1, isolated cities already have size 1 before any road is added).",
        "Note `ranks` tracks an upper bound on tree height (not component size), so you still need the separate `len[]` array to report exact component sizes."
      ],
      "complexity": {
        "time": "find/merge: O(alpha(n)) amortized; Total: O(m * alpha(n))",
        "space": "O(n)"
      },
      "code": {
        "lang": "cpp",
        "title": "DSU with Path Compression, Union by Rank, and Live Max Size",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> parent, ranks, len;\nint comp_count, max_size;\n\nint find(int x) {\n    if (parent[x] != x)\n        parent[x] = find(parent[x]);\n    return parent[x];\n}\n\nvoid merge(int x, int y) {\n    int lx = find(x);\n    int ly = find(y);\n\n    if (lx != ly) {\n        if (ranks[lx] > ranks[ly]) {\n            parent[ly] = lx;\n            len[lx] += len[ly];\n        } else if (ranks[lx] < ranks[ly]) {\n            parent[lx] = ly;\n            len[ly] += len[lx];\n        } else {\n            parent[lx] = ly;\n            ranks[ly]++;\n            len[ly] += len[lx];\n        }\n        comp_count--;\n        max_size = max(max_size, max(len[lx], len[ly]));\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    parent.resize(n + 1);\n    ranks.resize(n + 1, 0);\n    len.resize(n + 1, 1);\n\n    for (int i = 1; i <= n; ++i) {\n        parent[i] = i;\n    }\n\n    comp_count = n;\n    max_size = 1;\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n\n        merge(u, v);\n\n        cout << comp_count << \" \" << max_size << '\\n';\n    }\n}"
      },
      "additionalCodes": [
        {
          "lang": "cpp",
          "title": "Naive Unoptimized DSU (O(n) Worst-Case Reference)",
          "snippet": "int find(int x) {\n    while (parent[x] != x) {\n        x = parent[x];\n    }\n    return x;\n}\n\nvoid merge(int x, int y) {\n    int lx = find(x);\n    int ly = find(y);\n    if (lx != ly) {\n        parent[lx] = ly;\n    }\n}"
        }
      ],
      "applications": [
        "Dynamic connectivity and Kruskal's MST cycle detection",
        "Equivalence class maintenance and offline grid percolation",
        "Connected component size / parity tracking"
      ],
      "cfProblems": [
        {
          "name": "Roads not only in Berland",
          "code": "25D",
          "note": "Detect redundant cycle edges with DSU and link disconnected components into a tree",
          "url": "https://codeforces.com/problemset/problem/25/D"
        }
      ]
    },
    {
      "id": "cses-graphs-road-reparation",
      "folder": "cses/graphs",
      "title": "Road Reparation",
      "sourceFile": "cses/graphs/Road Reparation.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1675",
      "rating": null,
      "tags": [
        "graphs",
        "mst",
        "prims-algorithm",
        "greedy",
        "priority-queue"
      ],
      "summary": "Find the Minimum Spanning Tree (MST) cost to connect all n cities over m weighted bidirectional roads (or print 'IMPOSSIBLE' if disconnected) using Prim's greedy priority-queue algorithm.",
      "sections": [
        {
          "heading": "Spanning Trees & MST Algorithms",
          "bullets": [
            "A spanning tree of a connected n-node graph is an acyclic connected subgraph containing all n vertices and exactly n - 1 edges.",
            "An MST minimizes total edge weight among all spanning trees.",
            "Prim's Algorithm grows the MST from node 1 by greedily picking the cheapest edge to an unvisited node via a min-heap.",
            "Kruskal's Algorithm (alternative) sorts all m edges by weight and adds edges greedily using DSU to skip cycles."
          ],
          "diagramNote": "Sample 5-node weighted graph (edges 1-2:3, 2-3:5, 2-4:2, 4-3:8, 5-1:7, 5-4:4) contrasts a valid spanning tree of cost 17 (using 4-3:8) against the optimal MST of cost 14 (using 2-3:5)."
        },
        {
          "heading": "Prim's Algorithm Implementation Details",
          "bullets": [
            "Store bidirectional edges (neighbor, weight) in adjacency list graph[1..n].",
            "Initialize min-heap `priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq` with `{0, 1}` and `long long res = 0`.",
            "Pop `{cost, node}`: if already visited, `continue`; otherwise mark `visited[node] = true`, add `res += cost`, and push `{wt, nbr}` for all unvisited neighbors.",
            "After the heap empties, verify every vertex i in 1..n was visited; if any `!visited[i]`, output 'IMPOSSIBLE'."
          ]
        }
      ],
      "pitfalls": [
        "Use `long long` for total cost `res`: edge weights reach 10^9 and an MST has n - 1 <= 10^5 edges, so total cost up to ~10^14 overflows 32-bit `int`.",
        "Skip stale priority-queue entries (`if (visited[node]) continue;`) BEFORE adding `cost` to `res`, because the same node can be pushed multiple times with different weights.",
        "Always check connectivity after Prim's finishes (all n nodes visited, or count == n) to output 'IMPOSSIBLE' on disconnected graphs."
      ],
      "complexity": {
        "time": "O((n + m) log n)",
        "space": "O(n + m)"
      },
      "code": {
        "lang": "cpp",
        "title": "Prim's MST Algorithm with Min-Heap",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    vector<vector<pair<int, int>>> graph(n+1);\n    vector<int> visited(n+1, false);\n\n    for(int i=0; i<m; ++i) {\n        int u, v, wt;\n        cin >> u >> v >> wt;\n        graph[u].push_back({v, wt});\n        graph[v].push_back({u, wt});\n    }\n\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;\n    pq.push({0, 1});\n\n    long long res = 0;\n\n    while(!pq.empty()) {\n        auto [cost, node] = pq.top();\n        pq.pop();\n\n        if(visited[node]) continue;\n        visited[node] = true;\n        res += cost;\n\n        for(auto [nbr, wt] : graph[node]) {\n            if(!visited[nbr]) {\n                pq.push({wt, nbr});\n            }\n        }\n    }\n\n    for(int i=1; i<=n; ++i) {\n        if(!visited[i]) {\n            cout << \"IMPOSSIBLE\" << endl;\n            return 0;\n        }\n    }\n\n    cout << res << endl;\n    return 0;\n}"
      },
      "applications": [
        "Minimum-cost network, fiber, and road backbone design",
        "Clustering via single-linkage / max-MST edge removal",
        "Approximation algorithms for metric TSP"
      ],
      "cfProblems": [
        {
          "name": "Minimum spanning tree for each edge",
          "code": "609E",
          "note": "Build MST and answer per-edge constrained MST weights using binary lifting on the tree",
          "url": "https://codeforces.com/problemset/problem/609/E"
        }
      ]
    },
    {
      "id": "cses-graphs-round-trip-ii",
      "folder": "cses/graphs",
      "title": "Round Trip II",
      "sourceFile": "cses/graphs/Round Trip 2.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1678",
      "rating": null,
      "tags": [
        "graphs",
        "directed-graph",
        "cycle-detection",
        "dfs",
        "back-edge"
      ],
      "summary": "Find and print any simple directed cycle in a directed graph (or 'IMPOSSIBLE' if acyclic) in O(N + M) using DFS with a recursion-stack tracker `recStack[]` and `parent[]` backtracking.",
      "sections": [
        {
          "heading": "Why Undirected Cycle Logic Fails on Directed Graphs",
          "bullets": [
            "In undirected graphs, revisiting any non-parent visited node guarantees a cycle; in directed graphs, cross/forward edges (like 1->3->4 and 1->2->4) revisit an already-finished node 4 WITHOUT forming a directed cycle.",
            "Therefore we must distinguish whether a visited neighbor v is still on the ACTIVE DFS path (recursion stack) vs already exited.",
            "Maintain two boolean arrays: `visited[u]` (ever discovered) and `recStack[u]` (true on entry, reset to false on backtrack)."
          ],
          "diagramNote": "Shows sample 4-node directed graph (1->3, 2->1, 2->4, 3->2, 3->4) containing cycle 2 -> 1 -> 3 -> 2, contrasted with a 4-node diamond DAG (1->2, 1->3, 3->4, 4->2) where visited alone would misfire."
        },
        {
          "heading": "Cycle Detection & Reconstruction",
          "bullets": [
            "Naive alternative: storing the active DFS path in a `std::set` adds O(log N) per step and lacks easy ordering for reconstruction.",
            "With `recStack[]` + `parent[]`: when inspecting u -> v, if `!visited[v]` set `parent[v] = u` and recurse; else if `recStack[v]` is true, we found a back edge u -> v (`cycleEnd = u`, `cycleStart = v`).",
            "Reconstruct cycle by pushing `cycleStart`, walking `v = cycleEnd` back through `parent[v]` until `cycleStart`, pushing `cycleStart` again, and reversing."
          ]
        }
      ],
      "pitfalls": [
        "Checking only `visited[v]` instead of `recStack[v]` triggers false positives on DAG forward/cross edges.",
        "Must reset `recStack[u] = false` when returning false from `dfs(u)`.",
        "Do not use BFS for directed cycle detection here; BFS lacks a recursion-stack ancestor invariant (Kahn's algorithm can detect cycle existence but does not directly trace a single simple cycle cleanly)."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M) (O(N) for visited, recStack, parent arrays + O(N + M) for adjacency list)"
      },
      "code": {
        "lang": "cpp",
        "title": "Directed Cycle Detection via DFS Recursion Stack",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint n, m;\nvector<vector<int>> graph;\nvector<bool> visited;\nvector<bool> recStack;\nvector<int> parent;\nint cycleStart = -1;\nint cycleEnd = -1;\n\nbool dfs(int u) {\n    visited[u] = true;\n    recStack[u] = true;\n\n    for (int v : graph[u]) {\n        if (!visited[v]) {\n            parent[v] = u;\n            if (dfs(v))\n                return true;\n        } else if (recStack[v]) {\n            cycleEnd = u;\n            cycleStart = v;\n            return true;\n        }\n    }\n\n    recStack[u] = false;\n    return false;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m;\n\n    graph.resize(n + 1);\n    visited.resize(n + 1, false);\n    recStack.resize(n + 1, false);\n    parent.resize(n + 1, -1);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n    }\n\n    for (int u = 1; u <= n; ++u) {\n        if (!visited[u] && dfs(u))\n            break;\n    }\n\n    if (cycleStart == -1) {\n        cout << \"IMPOSSIBLE\" << endl;\n        return 0;\n    }\n\n    vector<int> cycle;\n    cycle.push_back(cycleStart);\n    for (int v = cycleEnd; v != cycleStart; v = parent[v]) {\n        cycle.push_back(v);\n    }\n    cycle.push_back(cycleStart);\n\n    reverse(cycle.begin(), cycle.end());\n\n    cout << cycle.size() << endl;\n    for (int node : cycle) {\n        cout << node << \" \";\n    }\n    cout << endl;\n\n    return 0;\n}"
      },
      "applications": [
        "Deadlock and circular dependency detection in package managers / compilers",
        "Verifying DAG validity before topological DP",
        "Detecting arbitrage / state-machine loops"
      ],
      "cfProblems": [
        {
          "name": "Fox And Names",
          "code": "510C",
          "note": "Check for directed cycles in character precedence graph (impossibility condition)",
          "url": "https://codeforces.com/problemset/problem/510/C"
        }
      ]
    },
    {
      "id": "cses-graphs-round-trip",
      "folder": "cses/graphs",
      "title": "Round Trip",
      "sourceFile": "cses/graphs/Round Trip.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1669",
      "rating": null,
      "tags": [
        "graphs",
        "undirected-graph",
        "cycle-detection",
        "dfs",
        "back-edge"
      ],
      "summary": "Find and print a simple cycle of length >= 3 (round trip visiting >= 2 other cities) in an undirected graph, or 'IMPOSSIBLE' if it is a forest, via DFS tracking the parent node.",
      "sections": [
        {
          "heading": "Undirected Cycle Detection Intuition",
          "bullets": [
            "Given n <= 10^5 cities and m <= 2 * 10^5 bidirectional roads (no self-loops or parallel edges).",
            "During DFS from each unvisited component root, pass `par` (the immediate parent from which we entered `node`).",
            "Skip `neighbor == par` so we do not immediately bounce back along the same undirected road.",
            "If another neighbor is already `visited[neighbor]`, that edge closes a cycle from `neighbor` (cycle_start) to `node` (cycle_end)."
          ],
          "diagramNote": "Sample 5-node undirected graph (1-3, 1-2, 5-3, 1-5, 2-4, 4-5) yields cycle 3 -> 5 -> 1 -> 3 (length 4)."
        },
        {
          "heading": "Cycle Reconstruction & Edge Cases",
          "bullets": [
            "Backtrack from `curr = cycle_end` using `parent[curr]` until `curr == cycle_start`, wrapping `cycle_start` at both ends and reversing to restore forward traversal order.",
            "Must loop `i = 1..n` so disconnected components are all checked.",
            "Output `cycle.size()` (number of cities printed, including repeated start/end city) followed by the cities."
          ]
        }
      ],
      "pitfalls": [
        "Forgetting `if (neighbor == par) continue;` treats every single undirected edge u-v as a trivial 2-step cycle u -> v -> u.",
        "Only checking component 1 fails when node 1's component is a tree while another disconnected component contains a cycle.",
        "Remember to append `cycle_start` at the start AND end of the backtracked vector before reversing so the printed route starts and ends at the same city."
      ],
      "complexity": {
        "time": "O(N + M)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Undirected Cycle Detection & Reconstruction via Parent-Aware DFS",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define endl '\\n'\n\nint n, m;\nvector<vector<int>> graph;\nvector<int> parent;      // Used to reconstruct the cycle\nvector<bool> visited;\nint cycle_start = -1, cycle_end; // To mark where the cycle begins and ends\n\nbool dfs(int node, int par) {\n    visited[node] = true;\n    for (int neighbor : graph[node]) {\n        if (neighbor == par) continue; // don't go back via the same edge\n\n        if (visited[neighbor]) {\n            cycle_start = neighbor;\n            cycle_end = node;\n            return true;\n        } else {\n            parent[neighbor] = node;\n            if (dfs(neighbor, node)) return true;\n        }\n    }\n    return false;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    cin >> n >> m;\n    graph.resize(n + 1);\n    parent.assign(n + 1, -1);\n    visited.assign(n + 1, false);\n\n    for (int i = 0; i < m; ++i) {\n        int u, v;\n        cin >> u >> v;\n        graph[u].push_back(v);\n        graph[v].push_back(u);\n    }\n\n    for (int i = 1; i <= n; ++i) {\n        if (!visited[i] && dfs(i, -1)) break;\n    }\n\n    if (cycle_start == -1) {\n        cout << \"IMPOSSIBLE\" << endl;\n    } else {\n        vector<int> cycle;\n        cycle.push_back(cycle_start);\n        int curr = cycle_end;\n        while (curr != cycle_start) {\n            cycle.push_back(curr);\n            curr = parent[curr];\n        }\n        cycle.push_back(cycle_start); // close the cycle\n\n        reverse(cycle.begin(), cycle.end()); // to print in correct order\n\n        cout << cycle.size() << endl;\n        for (int node : cycle) {\n            cout << node << \" \";\n        }\n        cout << endl;\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "Tree validation (checking connectedness and absence of cycles)",
        "Identifying feedback edges in undirected networks",
        "Extracting cycles in functional / sparse graphs"
      ],
      "cfProblems": [
        {
          "name": "Round Dance",
          "code": "1833E",
          "note": "Distinguish closed cycles vs open path components in undirected degree <= 2 graphs",
          "url": "https://codeforces.com/problemset/problem/1833/E"
        }
      ]
    },
    {
      "id": "cses-graphs-school-dance",
      "folder": "cses/graphs",
      "title": "School Dance",
      "sourceFile": "cses/graphs/School Dance.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1696",
      "rating": null,
      "tags": [
        "graphs",
        "bipartite-matching",
        "max-flow",
        "dinic",
        "network-flow"
      ],
      "summary": "Compute a maximum bipartite matching between n boys and m girls with k potential pairs by adding super-source S and super-sink T with unit-capacity edges and running Dinic's max-flow algorithm.",
      "sections": [
        {
          "heading": "Bipartite Matching to Max-Flow Reduction",
          "bullets": [
            "Given n, m <= 500 and k <= 1000 allowed boy-girl edges; each boy and each girl can be paired at most once.",
            "While general-graph maximum matching (Blossom) is complex, bipartite matching reduces directly to unit-capacity s-t Max-Flow.",
            "Construct flow nodes: S = 0, boys = 1..n (`offsetB = 1`), girls = n+1..n+m (`offsetG = 1 + n`), T = 1 + n + m.",
            "Add unit-capacity (cap = 1) directed edges: S -> boy_i, boy_a -> girl_b (for each potential pair), and girl_j -> T.",
            "By the Integrality Theorem, integer capacities guarantee an integer flow where each unit of flow picks one disjoint (boy, girl) edge."
          ],
          "diagramNote": "Illustrates bipartite graph {1,2,3,4} x {5,6,7,8} with max matching size 3, augmented with source s (edges s->1..4) and sink t (edges 5..8->t) so max flow equals max matching."
        },
        {
          "heading": "Extracting Matched Pairs from Dinic's Residual Graph",
          "bullets": [
            "Have `add_edge(u, v, cap)` return `idx_u` (the index of the forward edge inside `g[u]`).",
            "Record `(boyNode, idx, girlNode)` in `edges_list` for every potential pair.",
            "After `dinic.max_flow(S, T)`, check `dinic.g[boyNode][idx].cap == 0` (meaning forward capacity 1 was fully saturated -> flow 1); recover 1-based IDs `boyNode - offsetB + 1` and `girlNode - offsetG + 1`."
          ]
        }
      ],
      "pitfalls": [
        "Watch the tuple element order in `edges_list`: code stores `(boyNode, idx, girlNode)` (matching `tie(boyNode, idx, girlNode)`), whereas the comment above it says `(boyNode, girlNode, edgeIndex)`.",
        "Ensure boys and girls are mapped to disjoint node ranges (`offsetB = 1`, `offsetG = 1 + n`) so a boy ID and girl ID never collide.",
        "Do not check `g[boyNode]` arbitrarily for saturated edges without distinguishing boy->girl edges from S->boy or reverse edges; recording forward edge indices in `edges_list` keeps extraction O(k) and unambiguous."
      ],
      "complexity": {
        "time": "O(k * sqrt(n + m)) with Dinic on unit-capacity bipartite networks (n, m <= 500, k <= 1000)",
        "space": "O(n + m + k)"
      },
      "code": {
        "lang": "cpp",
        "title": "Maximum Bipartite Matching via Dinic's Max-Flow",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct Edge {\n    int to;\n    long long cap;\n    int rev; // index of reverse edge in g[to]\n    Edge(int _to, long long _cap, int _rev) : to(_to), cap(_cap), rev(_rev) {}\n};\n\nstruct Dinic {\n    int n;\n    vector<vector<Edge>> g;\n    vector<int> level, it;\n\n    Dinic(int n = 0) { init(n); }\n\n    void init(int n_) {\n        n = n_;\n        g.assign(n, {});\n        level.assign(n, 0);\n        it.assign(n, 0);\n    }\n\n    // add directed edge u -> v with capacity cap\n    // returns index of the edge in g[u] (so caller can remember it)\n    int add_edge(int u, int v, long long cap) {\n        int idx_u = (int)g[u].size();\n        int idx_v = (int)g[v].size();\n        g[u].emplace_back(v, cap, idx_v);\n        g[v].emplace_back(u, 0, idx_u);\n        return idx_u; // index of forward edge in g[u]\n    }\n\n    bool bfs(int s, int t) {\n        fill(level.begin(), level.end(), -1);\n        queue<int> q;\n        level[s] = 0;\n        q.push(s);\n        while(!q.empty()) {\n            int u = q.front(); q.pop();\n            for(auto &e : g[u]) {\n                if(e.cap > 0 && level[e.to] == -1) {\n                    level[e.to] = level[u] + 1;\n                    q.push(e.to);\n                }\n            }\n        }\n        return level[t] != -1;\n    }\n\n    long long dfs(int u, int t, long long f) {\n        if(u == t) return f;\n        for(int &i = it[u]; i < (int)g[u].size(); ++i) {\n            Edge &e = g[u][i];\n            if(e.cap > 0 && level[e.to] == level[u] + 1) {\n                long long pushed = dfs(e.to, t, min(f, e.cap));\n                if(pushed > 0) {\n                    e.cap -= pushed;\n                    g[e.to][e.rev].cap += pushed;\n                    return pushed;\n                }\n            }\n        }\n        return 0;\n    }\n\n    long long max_flow(int s, int t) {\n        long long flow = 0;\n        const long long INF = (long long)4e18;\n        while(bfs(s, t)) {\n            fill(it.begin(), it.end(), 0);\n            while(true) {\n                long long pushed = dfs(s, t, INF);\n                if(pushed == 0) break;\n                flow += pushed;\n            }\n        }\n        return flow;\n    }\n};\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, k;\n    cin >> n >> m >> k;\n\n    int S = 0;\n    int offsetB = 1;        // boys: 1..n\n    int offsetG = 1 + n;    // girls: n+1 .. n+m\n    int T = 1 + n + m;\n    int N = T + 1;\n\n    Dinic dinic(N);\n\n    // edges_list stores (boyNode, edgeIndexInG[boyNode], girlNode) for each boy -> girl added\n    // so we can test later if that forward edge was used.\n    vector<tuple<int, int, int>> edges_list;\n\n    // connect source -> boys\n    for(int b = 0; b < n; ++b) {\n        dinic.add_edge(S, offsetB + b, 1);\n    }\n\n    // read possible pairs and add boy -> girl edges (cap 1)\n    for(int i = 0; i < k; ++i) {\n        int a, b; // a = boy (1..n), b = girl (1..m)\n        cin >> a >> b;\n        --a; --b;\n        int boyNode = offsetB + a;\n        int girlNode = offsetG + b;\n        int idx = dinic.add_edge(boyNode, girlNode, 1);\n        edges_list.emplace_back(boyNode, idx, girlNode);\n    }\n\n    // connect girls -> sink\n    for(int g = 0; g < m; ++g) {\n        dinic.add_edge(offsetG + g, T, 1);\n    }\n\n    // compute max flow\n    long long flow = dinic.max_flow(S, T);\n\n    // extract matching by checking whether each forward edge has cap == 0\n    vector<pair<int, int>> matching;\n    for(auto &tup : edges_list) {\n        int boyNode, idx, girlNode;\n        tie(boyNode, idx, girlNode) = tup;\n        Edge &e = dinic.g[boyNode][idx];\n\n        if(e.cap == 0) { // forward edge was saturated -> matched\n            int boyId = boyNode - offsetB + 1;\n            int girlId = girlNode - offsetG + 1;\n            matching.emplace_back(boyId, girlId);\n        }\n    }\n\n    // output\n    cout << matching.size() << \"\\n\";\n    for(auto &p : matching)\n        cout << p.first << \" \" << p.second << \"\\n\";\n\n    return 0;\n}"
      },
      "applications": [
        "Job assignment, stable/maximum pairing, and resource scheduling",
        "Minimum vertex cover & maximum independent set in bipartite graphs (Konig's theorem)",
        "Minimum path cover in DAGs"
      ],
      "cfProblems": []
    },
    {
      "id": "cses-graphs-shortest-routes-i",
      "folder": "cses/graphs",
      "title": "Shortest Routes I",
      "sourceFile": "cses/graphs/Shortest Routes 1.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1671",
      "rating": null,
      "tags": [
        "graphs",
        "shortest-path",
        "dijkstra",
        "priority-queue",
        "directed-graph"
      ],
      "summary": "Compute single-source shortest path distances from city 1 to all n cities in a weighted directed graph with positive edge costs (c <= 10^9) using min-heap Dijkstra's algorithm.",
      "sections": [
        {
          "heading": "Why BFS Fails & Dijkstra's Greedy Relaxation",
          "bullets": [
            "Given n <= 10^5 cities and m <= 2 * 10^5 directed flights with weights 1 <= c <= 10^9 (non-negative).",
            "BFS only minimizes edge count, failing on unequal weights (e.g., 1->2->4 costing 100 in 2 edges vs 1->3->4 costing 10, or 1->3->2 costing 5 < 1->2 costing 6).",
            "Dijkstra initializes dist[1] = 0 and dist[2..n] = INF, repeatedly popping the smallest-cost node from a min-heap and relaxing outgoing edges."
          ],
          "table": {
            "headers": [
              "Structure",
              "C++ Type",
              "Role"
            ],
            "rows": [
              [
                "Adjacency List",
                "vector<vector<pair<int, int>>>",
                "Stores directed (neighbor, cost) edges"
              ],
              [
                "Distance Array",
                "vector<long long> dist(n + 1, INF)",
                "Tracks shortest known distance from city 1"
              ],
              [
                "Min-Heap",
                "priority_queue<pair<long long, int>, ..., greater<>>",
                "Extracts vertex with smallest tentative distance"
              ]
            ]
          },
          "diagramNote": "Shows sample 3-node directed graph (1->2:6, 1->3:2, 1->3:4, 3->2:3 yielding distances 0, 5, 2) and a 6-node weighted illustration."
        },
        {
          "heading": "Lazy Deletion via Stale-Entry Check",
          "bullets": [
            "Push `{0, 1}` into the min-heap `pq`.",
            "On popping `{currDist, node}`, immediately execute `if (currDist > dist[node]) continue;` to discard outdated heap entries from earlier relaxations.",
            "For each `{neighbor, weight}`, if `dist[node] + weight < dist[neighbor]`, update `dist[neighbor]` and push `{dist[neighbor], neighbor}`."
          ],
          "formula": "\\text{if } (d_u + w_{u,v} < d_v) \\implies d_v = d_u + w_{u,v}"
        }
      ],
      "pitfalls": [
        "Omitting `if (currDist > dist[node]) continue;` causes redundant re-expansions of already-settled vertices and leads to O(m^2) TLE on dense or multi-edge graphs.",
        "Always use 64-bit `long long` for distances and `INF = 1e18`: paths of up to 10^5 edges of weight 10^9 reach 10^14, overflowing 32-bit `int`.",
        "Never use Dijkstra when negative edge weights exist (use Bellman-Ford / SPFA instead), as settled vertices could later be improved."
      ],
      "complexity": {
        "time": "O((N + M) log N)",
        "space": "O(N + M)"
      },
      "code": {
        "lang": "cpp",
        "title": "Dijkstra's Algorithm with Min-Heap & Lazy Deletion",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\n#define int long long\nconst long long INF = 1e18;\n\nint32_t main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n >> m;\n\n    // Graph: adjacency list of (neighbor, cost)\n    vector<vector<pair<int, int>>> graph(n + 1);\n\n    for (int i = 0; i < m; i++) {\n        int u, v, cost;\n        cin >> u >> v >> cost;\n        graph[u].push_back({v, cost}); // directed edge\n    }\n\n    // Distance from node 1 to all others\n    vector<long long> dist(n + 1, INF);\n    dist[1] = 0;\n\n    // Min-heap of (current_dist, node)\n    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;\n    pq.push({0, 1});\n\n    while (!pq.empty()) {\n        auto [currDist, node] = pq.top();\n        pq.pop();\n\n        // Skip if we already have a better distance\n        if (currDist > dist[node]) continue;\n\n        for (auto [neighbor, weight] : graph[node]) {\n            if (dist[node] + weight < dist[neighbor]) {\n                dist[neighbor] = dist[node] + weight;\n                pq.push({dist[neighbor], neighbor});\n            }\n        }\n    }\n\n    for (int i = 1; i <= n; i++) {\n        cout << dist[i] << \" \";\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "GPS navigation and lowest-cost network routing",
        "State-space shortest paths (e.g., CSES Flight Discount, Investigation)",
        "Subroutine in Johnson's all-pairs shortest path algorithm"
      ],
      "cfProblems": [
        {
          "name": "Dijkstra?",
          "code": "20C",
          "note": "Classic min-heap Dijkstra with parent array for path reconstruction",
          "url": "https://codeforces.com/problemset/problem/20/C"
        }
      ]
    },
    {
      "id": "cses-graphs-shortest-routes-ii",
      "folder": "cses/graphs",
      "title": "Shortest Routes II",
      "sourceFile": "cses/graphs/Shortest Routes 2.pdf",
      "kind": "problem",
      "platform": "CSES",
      "problemCode": "1672",
      "rating": null,
      "tags": [
        "graphs",
        "floyd-warshall",
        "all-pairs-shortest-path",
        "dp",
        "matrix"
      ],
      "summary": "Answer q <= 10^5 all-pairs shortest path queries on an undirected weighted graph with n <= 500 vertices in O(V^3) preprocessing and O(1) per query using Floyd-Warshall dynamic programming.",
      "sections": [
        {
          "heading": "Why Floyd-Warshall Beats Repeated Dijkstra Here",
          "bullets": [
            "Constraints: 1 <= n <= 500, 1 <= m <= n^2, 1 <= q <= 10^5, 1 <= c <= 10^9 (undirected roads; print -1 if unreachable).",
            "Running Dijkstra per query takes O(q * (E + V log V)) -> TLE for q = 10^5.",
            "Precomputing Dijkstra from every node costs O(V * (E + V log V)) = O(V^3 log V) on dense graphs (m ~ n^2), slower and more complex than Floyd-Warshall's tight O(V^3) triple loop.",
            "Floyd-Warshall also supports negative edge weights (provided there are no negative cycles)."
          ],
          "table": {
            "headers": [
              "Approach",
              "Time Complexity",
              "Handles Negative Weights?",
              "Suitability (n<=500, q<=10^5)"
            ],
            "rows": [
              [
                "Dijkstra per Query",
                "O(q * (E + V log V))",
                "No",
                "TLE (~10^5 queries)"
              ],
              [
                "All-Sources Dijkstra",
                "O(V * (E + V log V)) -> O(V^3 log V) dense",
                "No",
                "Extra log V + PQ overhead"
              ],
              [
                "Floyd-Warshall DP",
                "O(V^3) + O(q)",
                "Yes (no negative cycles)",
                "Optimal (simple, cache-friendly)"
              ]
            ]
          }
        },
        {
          "heading": "Floyd-Warshall DP Step-by-Step",
          "bullets": [
            "Initialize n x n matrix `dist`: diagonal `dist[i][i] = 0`, direct edges `dist[u][v] = min(dist[u][v], wt)` (and symmetrically `dist[v][u]` for undirected), non-edges = `LLONG_MAX`.",
            "Iterate intermediate vertex `k` in the OUTERMOST loop from `0` to `n - 1`, then `i`, then `j`.",
            "Guard against infinity overflow (`dist[i][k] != LLONG_MAX && dist[k][j] != LLONG_MAX`), then relax `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`."
          ],
          "formula": "D[i][j] = \\min\\big(D[i][j],\\; D[i][k] + D[k][j]\\big)",
          "diagramNote": "Traces 4-vertex graph (A-B:1, B-C:1, A-C:3, C-D:2, A-D:6) across k = A (B-D becomes 7), k = B (A-C becomes 2), k = C (A-D becomes 4, B-D becomes 3), and k = D (unchanged)."
        }
      ],
      "pitfalls": [
        "The intermediate vertex loop `k` MUST be the outermost loop (`for k -> for i -> for j`); putting `k` inside `i, j` breaks the DP invariant that intermediate vertices come from `{0..k-1}`.",
        "Multiple roads can connect the same pair (u, v); always use `dist[u][v] = min(dist[u][v], wt)` instead of overwriting `dist[u][v] = wt`.",
        "Always check `dist[i][k] != LLONG_MAX && dist[k][j] != LLONG_MAX` before adding them to prevent signed 64-bit integer overflow (`LLONG_MAX + LLONG_MAX` wraps negative).",
        "Does not work if the graph contains negative-weight cycles (detectable post-run via `dist[i][i] < 0`)."
      ],
      "complexity": {
        "time": "O(V^3) preprocessing + O(q) queries",
        "space": "O(V^2)"
      },
      "code": {
        "lang": "cpp",
        "title": "Floyd-Warshall All-Pairs Shortest Paths",
        "snippet": "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, q;\n    cin >> n >> m >> q;\n\n    vector<vector<long long>> dist(n, vector<long long>(n, LLONG_MAX));\n\n    for (int i = 0; i < n; i++) {\n        dist[i][i] = 0; // Distance from a node to itself is zero\n    }\n\n    for (int i = 0; i < m; i++) {\n        int u, v;\n        long long wt;\n        cin >> u >> v >> wt;\n        u--; v--; // Adjusting for 0-based indexing\n        dist[u][v] = min(dist[u][v], wt);\n        dist[v][u] = min(dist[v][u], wt); // If the graph is bidirectional\n    }\n\n    for (int k = 0; k < n; k++) {\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                if (dist[i][k] != LLONG_MAX && dist[k][j] != LLONG_MAX) {\n                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);\n                }\n            }\n        }\n    }\n\n    for (int i = 0; i < q; i++) {\n        int x, y;\n        cin >> x >> y;\n        x--; y--; // Adjusting for 0-based indexing\n        cout << (dist[x][y] == LLONG_MAX ? -1 : dist[x][y]) << endl;\n    }\n\n    return 0;\n}"
      },
      "applications": [
        "All-pairs shortest distances in small dense graphs (V <= 500)",
        "Transitive closure (reachability matrix) and minimax/bottleneck paths",
        "Dynamic vertex activation or incremental edge relaxation"
      ],
      "cfProblems": [
        {
          "name": "Greg and Graph",
          "code": "295B",
          "note": "Reverse vertex deletions into incremental Floyd-Warshall k-steps summing active pair distances",
          "url": "https://codeforces.com/problemset/problem/295/B"
        },
        {
          "name": "Roads in Berland",
          "code": "25C",
          "note": "Incremental O(n^2) all-pairs update after each new undirected weighted edge",
          "url": "https://codeforces.com/problemset/problem/25/C"
        }
      ]
    }
  ]
};
