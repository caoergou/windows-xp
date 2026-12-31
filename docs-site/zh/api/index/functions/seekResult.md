[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / seekResult

# Function: seekResult()

&gt; **seekResult**(`scenario`, `tape`, `index`, `fs?`): [`SeekResult`](/zh/api/index/interfaces/SeekResult.md)

Defined in: src/scenario/rehearsal.ts:65

Solve the scenario over the tape prefix ending at (and including) `index`.
`index < 0` yields the pristine initial state (no events processed). Every
journal entry is stamped `rehearsal: true` for provenance. `fs` seeds the
solver's filesystem model for FS-predicate gates.

## Parameters

### scenario

[`Scenario`](/zh/api/index/interfaces/Scenario.md)

### tape

[`RehearsalTape`](/zh/api/index/interfaces/RehearsalTape.md)

### index

`number`

### fs?

[`SolveFsNode`](/zh/api/index/interfaces/SolveFsNode.md)[]

## Returns

[`SeekResult`](/zh/api/index/interfaces/SeekResult.md)
