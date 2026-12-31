---
title: 互动剧情
description: "用 onEvent 和 ref 在 Windows XP 桌面上制作互动剧情或解谜，并从 0.4 的 scenario 迁移。"
---

# 互动剧情

用户在桌面上的操作会通过 `onEvent` 通知你的代码，代码再通过 `ref` 控制桌面。用这两样就能做解谜、演示引导或互动故事。

## 响应用户操作

下面的例子在用户打开某个文件时，解锁一个文件夹：

```jsx
import { useRef } from 'react';
import { WindowsXP } from '@caoergou/windows-xp';
import '@caoergou/windows-xp/style.css';

const files = {
  'chat log.txt': { type: 'file', name: 'chat log.txt', app: 'Notepad', content: '去 Secrets 里看看。' },
  Secrets: { type: 'folder', name: 'Secrets', locked: true, password: '0811', children: {} },
};

export default function App() {
  const xp = useRef(null);

  const handleEvent = event => {
    if (event.type === 'file:open' && event.name === 'chat log.txt') {
      xp.current.fs.unlockNode(['Secrets']);
      xp.current.notify({ title: '新线索', body: 'Secrets 文件夹已经解锁。' });
    }
  };

  return <WindowsXP ref={xp} autoLogin customFileSystem={files} onEvent={handleEvent} />;
}
```

能监听的事件见[事件目录](/zh/guide/events)，`locked`、`password`、`broken` 的用法见[打造你的专属桌面](/zh/guide/content)。

## 保存进度

剧情进度就是普通的应用状态，可以放在 React ref、状态库或后端。桌面只会保存自己的文件和窗口；如果刷新后要接着玩，请自己保存进度。

## 从 0.4 迁移

0.5 移除了场景系统和引导教程，替代方式如下：

| 0.4 | 0.5 |
| --- | --- |
| `scenario` prop、`defineScenario()` | 在 `onEvent` 里自己写条件 |
| `unlock`、`addFile`、`writeFile`、`removeFile` 动作 | `ref.current.fs` 上的方法 |
| `notify`、`alert`、`openApp`、`playSound` 动作 | `notify()`、`showAlert()`、`openApp()`、`sound.play()` |
| `qqOnline`、`qqMessage` 动作 | `qq.bringOnline()`、`qq.sendMessage()` |
| 延时动作 | `schedule()` 和 `time:fire` 事件 |
| 标志位（flags） | 自己的状态 |
| `lessons` prop、`startLesson()` | 没有替代，可基于 `onEvent` 自己实现 |
| `devtools` prop | `onEvent={console.log}` |
| `DeductionSheet`、`EvidenceBoard`、`EvidenceReport` 应用 | 用 [`defineApp()`](/zh/guide/content) 注册自己的应用 |
| `content-pack-loader` 入口和 `.xpspack` 文件 | 把普通对象传给 `contentPacks` |

0.4 的存档仍然可以加载，其中的场景标志和证据报告会被忽略。

如果你的项目依赖场景系统，请继续使用 `@caoergou/windows-xp@0.4`。
