[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / lintLesson

# Function: lintLesson()

&gt; **lintLesson**(`lesson`, `hasI18nKey?`): [`LintIssue`](/zh/api/index/interfaces/LintIssue.md)[]

Defined in: src/lesson/lint.ts:25

Lint one lesson. `errors` block a usable lesson (no anchor / no expect / no
hint); `warn`s flag likely-unintended authoring. Optionally pass `hasI18nKey`
(e.g. `i18n.exists`) to check that instruction/hint/title keys resolve.

## Parameters

### lesson

[`Lesson`](/zh/api/index/interfaces/Lesson.md)

### hasI18nKey?

(`key`) =&gt; `boolean`

## Returns

[`LintIssue`](/zh/api/index/interfaces/LintIssue.md)[]
