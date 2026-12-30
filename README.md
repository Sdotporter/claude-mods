# claude-mods

Two mods that change how Claude Code looks in the Claude desktop app. Install either one or both.

## smoke-break

Replaces the loading icon on the working row with a cannabis leaf made of green dots, turning in 3D. Beside it, a pixel critter takes turns with a joint, a bong and a dab rig. The mod draws the whole row, so any elapsed time or token count there is not shown.

## matrix-look

Turns the app black and phosphor green, with columns of code falling slowly behind the chat and a monospaced font for messages. Always dark. Errors stay red and warnings stay amber.

Both hold still if you have asked your system for reduced motion.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install smoke-break --marketplace Sdotporter/claude-mods
/plugin install matrix-look --marketplace Sdotporter/claude-mods
```

From a shell:

```
claude plugin install smoke-break --marketplace Sdotporter/claude-mods
claude plugin install matrix-look --marketplace Sdotporter/claude-mods
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `Sdotporter/claude-mods`, then Add plugin.

Built and tested with Claude Code 2.1.358. Older versions may not support mods.
