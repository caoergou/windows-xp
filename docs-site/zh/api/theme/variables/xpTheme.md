[@caoergou/windows-xp](/zh/api/index.md) / [theme](/zh/api/theme/index.md) / xpTheme

# Variable: xpTheme

&gt; `const` **xpTheme**: [`OSTheme`](/zh/api/theme/interfaces/OSTheme.md)

Defined in: src/themes/xp/index.ts:12

The Windows XP (Luna) theme — the single [OSTheme](/zh/api/theme/interfaces/OSTheme.md) implementation
today (#135). Everything XP-specific (tokens, assets, styles) resolves through
this module, so a future theme is a sibling under `src/themes/` rather than a
change to the engine.
