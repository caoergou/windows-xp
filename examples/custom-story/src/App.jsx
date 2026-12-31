import { useRef } from 'react';
import { WindowsXP } from '@caoergou/windows-xp';
import '@caoergou/windows-xp/style.css';

const files = {
  'START HERE.txt': {
    type: 'file',
    name: 'START HERE.txt',
    app: 'Notepad',
    content: 'The desktop can react to every file the player opens.',
  },
  'My Project': {
    type: 'folder',
    name: 'My Project',
    children: {
      'clue.txt': {
        type: 'file',
        name: 'clue.txt',
        app: 'Notepad',
        content: 'Custom content is plain serializable data.',
      },
    },
  },
};

export default function App() {
  const xp = useRef(null);

  const handleEvent = event => {
    if (event.type !== 'file:open' || event.name !== 'START HERE.txt') return;
    if (xp.current.fs.exists(['NEXT.txt'])) return;

    xp.current.notify({
      title: 'Story event',
      body: 'Your code noticed that you opened the file.',
    });
    xp.current.fs.createFile(['NEXT.txt'], {
      type: 'file',
      app: 'Notepad',
      content: 'This file was created from an onEvent handler.',
    });
  };

  return (
    <WindowsXP
      ref={xp}
      autoLogin
      skipBoot
      persistence="none"
      customFileSystem={files}
      onEvent={handleEvent}
    />
  );
}
