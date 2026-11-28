# xinweichong-skills

A personal [Claude Code](https://claude.com/claude-code) plugin marketplace. Each plugin is a self-contained folder (skills, commands, scripts) that can be installed independently; most sit at the top level, some inside a grouping folder like `engineering/`.

## Installing from this marketplace

Add the marketplace once:

```
/plugin marketplace add xinweichong/xinweichong-skills
```

Then browse and install plugins:

```
/plugin install studying@xinweichong-skills
```

Or do both from the interactive menu: `/plugin` → `Browse marketplaces` → `xinweichong-skills`.

To update later:

```
/plugin marketplace update xinweichong-skills
```

## Plugins

| Plugin | Description |
|---|---|
| [`studying`](./studying) | Study-notes tooling — notes/slides → LaTeX cheatsheets, cheatsheet condensing, fact-checking notes against lecture slides, Obsidian same-file backlinking, deep lecture-slide explanations, and Canvas deadlines → Oh My Days reminders. |
| [`ui-craft`](./engineering/ui-craft) | Frontend design for coding agents — intent-driven UX laws applied while building UI, and a `refine-design` audit that finds AI-slop tells and usability gaps and proposes evidence-backed fixes. |

Each plugin has its own `README.md` with what it does, any setup/initialization it needs, and requirements.

## Repository layout

```
xinweichong-skills/
├── .claude-plugin/
│   └── marketplace.json   # marketplace manifest listing all plugins below
├── studying/               # one plugin
│   ├── .claude-plugin/plugin.json
│   ├── README.md
│   ├── skills/
│   └── references/
├── engineering/            # grouping folder for software-engineering plugins
│   └── ui-craft/           # one plugin, same shape as studying/
└── .claude/skills/         # maintainer-only skills for this repo (not shipped)
```

New plugins can be added as top-level folders or inside a grouping folder such as `engineering/`, each with its own `.claude-plugin/plugin.json` and an entry in `.claude-plugin/marketplace.json` whose `source` points at it.

## Contributing / forking

This is a personal marketplace, but everything here is MIT-licensed — fork it, strip out what you don't want, and point `/plugin marketplace add` at your own fork. Skills that read personal accounts (e.g. Canvas) always read tokens from the OS keychain or an environment variable, never from a committed file, so forking is safe by default — see each plugin's README for exactly what to configure for your own use.

## License

[MIT](./LICENSE)
