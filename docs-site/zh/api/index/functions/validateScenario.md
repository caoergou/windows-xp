[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / validateScenario

# Function: validateScenario()

&gt; **validateScenario**(`scenario`): [`ScenarioValidation`](/zh/api/index/interfaces/ScenarioValidation.md)

Defined in: src/scenario/validate.ts:124

Validate a scenario object. Returns collected `errors` / `warnings`, each
prefixed with the offending path (e.g. `triggers[0].do[1]`). Never throws.

## Parameters

### scenario

`unknown`

## Returns

[`ScenarioValidation`](/zh/api/index/interfaces/ScenarioValidation.md)
