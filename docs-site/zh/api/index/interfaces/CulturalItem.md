[@caoergou/windows-xp](/zh/api/index.md) / [index](/zh/api/index/index.md) / CulturalItem

# Interface: CulturalItem

Defined in: src/data/culture/types.ts:11

## Extended by

- [`DesktopShortcut`](/zh/api/index/interfaces/DesktopShortcut.md)
- [`StickyNoteContent`](/zh/api/index/interfaces/StickyNoteContent.md)
- [`StartMenuApp`](/zh/api/index/interfaces/StartMenuApp.md)

## Properties

### id

&gt; **id**: `string`

Defined in: src/data/culture/types.ts:13

Unique id within the package.

---

### locales?

&gt; `optional` **locales?**: `string`[]

Defined in: src/data/culture/types.ts:15

Language whitelist; omit to show in every language. Matched base-aware (see filterByLocale).
