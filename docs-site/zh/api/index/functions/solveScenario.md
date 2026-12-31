[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / solveScenario

# Function: solveScenario()

&gt; **solveScenario**(`scenario`, `events`, `opts?`): [`SolveResult`](/zh/api/index/interfaces/SolveResult.md)

Defined in: src/scenario/solver.ts:58

Run a scenario headlessly over an event sequence and return the final state.
`emit` actions feed back into the trigger loop (cascades), capped by
`maxEvents`.

## Parameters

### scenario

[`Scenario`](/zh/api/index/interfaces/Scenario.md)

### events

[`XPEvent`](/zh/api/index/type-aliases/XPEvent.md)[]

### opts?

[`SolveOptions`](/zh/api/index/interfaces/SolveOptions.md) = `{}`

## Returns

[`SolveResult`](/zh/api/index/interfaces/SolveResult.md)
