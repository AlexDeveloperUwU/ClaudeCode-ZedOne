# ClaudeCode-ZedOne

Zed's One Dark and One Light theme for the Claude desktop app, packaged as a Claude Code mod. On every session start it sets the theme colors from the palette in `hooks/register.ts`, and shows a toast if Desktop cannot paint some of the requested values. The theme lasts for the session and draws once a desktop client attaches.

## Install

```
claude plugin marketplace add AlexDeveloperUwU/ClaudeCode-ZedOne
claude plugin install zed-one@local-mods --scope user
```

Then run `/reload-plugins` or start a new session.

## Update

```
claude plugin marketplace update local-mods
claude plugin update zed-one@local-mods
```

## Uninstall

```
claude plugin uninstall zed-one@local-mods
claude plugin marketplace remove local-mods
```

## Credits

Palette values come from the One theme in [zed-industries/zed](https://github.com/zed-industries/zed) (`assets/themes/one/one.json`). This project is not affiliated with Zed Industries.

## License

[MIT](LICENSE)
