---
title: Interactive stories
description: "Build a story or puzzle on the Windows XP desktop with onEvent and the ref handle, and migrate from the 0.4 scenario prop."
---

# Interactive stories

The desktop reports what the user does through `onEvent`, and the `ref` handle
lets your code respond. Together they are enough for a puzzle, a guided demo, or
an interactive story.

## React to an action

This example unlocks a folder when the user opens a file:

```jsx
import { useRef } from 'react';
import { WindowsXP } from '@caoergou/windows-xp';
import '@caoergou/windows-xp/style.css';

const files = {
  'chat log.txt': { type: 'file', name: 'chat log.txt', app: 'Notepad', content: 'Look in Secrets.' },
  Secrets: { type: 'folder', name: 'Secrets', locked: true, password: '0811', children: {} },
};

export default function App() {
  const xp = useRef(null);

  const handleEvent = event => {
    if (event.type === 'file:open' && event.name === 'chat log.txt') {
      xp.current.fs.unlockNode(['Secrets']);
      xp.current.notify({ title: 'New clue', body: 'The Secrets folder is open.' });
    }
  };

  return <WindowsXP ref={xp} autoLogin customFileSystem={files} onEvent={handleEvent} />;
}
```

The [event catalog](/guide/events) lists everything you can listen for, and
[Make the desktop yours](/guide/content) covers `locked`, `password`, and `broken`
files.

## Keep track of progress

Progress is ordinary application state. Keep it in a React ref, your store, or
your backend. The desktop saves its own files and windows, so save your progress
next to it if the story should survive a refresh.

## Migrate from 0.4

Version 0.5 removed the scenario and lesson systems. The table shows what to use
instead:

| 0.4 | 0.5 |
| --- | --- |
| `scenario` prop, `defineScenario()` | `onEvent` with your own conditions |
| `unlock`, `addFile`, `writeFile`, `removeFile` actions | `ref.current.fs` methods |
| `notify`, `alert`, `openApp`, `playSound` actions | `notify()`, `showAlert()`, `openApp()`, `sound.play()` |
| `qqOnline`, `qqMessage` actions | `qq.bringOnline()`, `qq.sendMessage()` |
| Delayed actions | `schedule()` and the `time:fire` event |
| Flags | Your own state |
| `lessons` prop, `startLesson()` | No replacement; build it on `onEvent` |
| `devtools` prop | `onEvent={console.log}` |
| `DeductionSheet`, `EvidenceBoard`, `EvidenceReport` apps | Your own app with [`defineApp()`](/guide/content) |
| `content-pack-loader` entry and `.xpspack` files | Pass a plain object to `contentPacks` |

Saves from 0.4 still load. Their scenario flags and evidence reports are ignored.

If you depend on the scenario system, stay on `@caoergou/windows-xp@0.4`.
