[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / lintPuzzleGraph

# Function: lintPuzzleGraph()

&gt; **lintPuzzleGraph**(`graph`): [`PuzzleGraphReport`](/zh/api/index/interfaces/PuzzleGraphReport.md)

Defined in: src/scenario/puzzleGraph.ts:220

Statically analyse a puzzle graph. Errors (missing requires, cycles,
unreachable, no trigger event) mean the graph can't run correctly; warnings
(no hint ladder, gate bypass) are design smells. Also computes bushiness.

## Parameters

### graph

[`PuzzleGraph`](/zh/api/index/interfaces/PuzzleGraph.md)

## Returns

[`PuzzleGraphReport`](/zh/api/index/interfaces/PuzzleGraphReport.md)
