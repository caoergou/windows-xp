# Windows XP Desktop Engine — Usage

📚 **The full, searchable guide now lives on the docs site:
<https://windows-xp.itseric.dev/docs/>** (source under
[`docs-site/`](docs-site/)). This file is a thin jump index so old links keep
working; each entry below maps to a page on the docs site.

## Getting started

- [Installation & quick start](https://windows-xp.itseric.dev/docs/guide/getting-started) — install, peer deps, the 3-line embed.
- [Props reference](https://windows-xp.itseric.dev/docs/guide/props) — every `<WindowsXP>` prop.
- [Keyboard shortcuts](https://windows-xp.itseric.dev/docs/guide/keyboard) — the central keymap, remapping, per-OS feasibility.

## Content & scripting

- [Make the desktop yours](https://windows-xp.itseric.dev/docs/guide/content) — custom file system, wallpapers, culture packages, custom apps, blog-on-the-desktop.
- [Events & imperative control](https://windows-xp.itseric.dev/docs/guide/events) — the typed `onEvent` catalog and the `XPHandle` ref API.
- [Scenario system](https://windows-xp.itseric.dev/docs/guide/scenarios) — flags, triggers, dynamic sticky notes.
- [Guided lessons](https://windows-xp.itseric.dev/docs/guide/lessons) — lessons-as-data with Watch/Try/Do.

## Embedding

- [Embedding in a host app](https://windows-xp.itseric.dev/docs/guide/embedding) — `mode="embedded"`, storage isolation, persistence, campaign skinning.
- [SSR / Next.js](https://windows-xp.itseric.dev/docs/guide/ssr) — the `ssr: false` dynamic import; verified consumption.
- [Subpath imports & standalone primitives](https://windows-xp.itseric.dev/docs/guide/subpaths) — `@caoergou/windows-xp/components|apps|hooks|theme|registry|os|content-pack-loader`.

## Select or author an OS package

`theme` remains available for skin-only overrides. Use `os` when the machine's
chrome and behavior must change together:

```tsx
import { WindowsXP } from '@caoergou/windows-xp';
import { paperOS } from '@caoergou/windows-xp/os';

export function Demo() {
  return <WindowsXP os={paperOS} />;
}
```

Create a package with `defineOS({ id, name, theme, chrome, behavior,
conventions, appRoles })`. Chrome slots are required; behavior is a closed set
of documented enum decisions rather than arbitrary engine callbacks. XP remains
the default (`xpOS`), so existing consumers do not need to set either prop.

Apps may declare `role` and `menus` through `defineApp`. Menu definitions are
command data; `onMenuCommand` is the runtime command sink. The active OS decides
whether that data renders in the window or a global menu bar. Content can refer
to an implementation indirectly with `appRoleRef('editor')`.

- [Styling](https://windows-xp.itseric.dev/docs/guide/styling) · [Performance](https://windows-xp.itseric.dev/docs/guide/performance) · [Troubleshooting](https://windows-xp.itseric.dev/docs/guide/troubleshooting)

## Reference

- [Component gallery](https://windows-xp.itseric.dev/docs/components) — every shared XP primitive, live.
- [API reference (TypeDoc)](https://windows-xp.itseric.dev/docs/api/) — generated from the published types.

---

Contributors: architecture lives in `CLAUDE.md`, code rules in
`docs/DEVELOPMENT.md`, the fidelity baseline in `FIDELITY.md`. To edit the guide,
change the Markdown under `docs-site/` and run `npm run docs:dev` (see
[`docs-site/README.md`](docs-site/README.md)).
