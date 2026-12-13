# decky-tabs

Customize your Steam library with tabs for collections, installed games, and more. Open **TabMaster** in Decky Loader’s Quick Access Menu to create, hide, or reorder tabs.

[facurmz](https://github.com/facurmz) maintains this independent fork of [TabMaster](https://github.com/Tormak9970/TabMaster). The original plugin was developed by [Travis Lane (Tormak)](https://github.com/Tormak9970), Jesse Bofill, Kernel Panic, and [the TabMaster contributors](https://github.com/Tormak9970/TabMaster/graphs/contributors).

## What changed in this fork

- **Latin American Spanish** — Steam’s `es-419` locale now loads its [own translations](./src/i18n/es_419.json). These cover menus, filters, settings, and notifications, including backup results.
- **In-app help** — Five guides are available in Latin American Spanish, covering the [overview](./src/components/settings/docs/plugin-docs/Overview.es-419.md), [tabs](./src/components/settings/docs/plugin-docs/Tabs.es-419.md), [filters](./src/components/settings/docs/plugin-docs/Filters.es-419.md), [tab profiles](./src/components/settings/docs/plugin-docs/Tab_Profiles.es-419.md), and [the fix system](./src/components/settings/docs/plugin-docs/The_Fix_System.es-419.md).
- **Quick Access** — The five action buttons are centered and evenly spaced. The **Backup Settings** action now uses the selected language.

![Steam library tabs in TabMaster](./assets/thumbnail.png)

## Installation

Both versions use the plugin name **TabMaster**. Back up your settings before switching versions.

### Install this fork

1. [Install Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader#installation).
2. In Desktop Mode, check [decky-tabs releases](https://github.com/facurmz/decky-tabs/releases) for a packaged plugin ZIP. If none is listed, there’s no prebuilt release available there yet. GitHub’s **Source code (zip)** archive cannot be installed directly.
3. Return to Game Mode and open **Decky Settings → General**. Enable **Developer mode**.
4. Under **Developer**, select **Install Plugin from ZIP File** and choose the downloaded plugin ZIP.

### Install the original TabMaster

Search for **TabMaster** in the Decky Store or visit the [original project’s releases](https://github.com/Tormak9970/TabMaster/releases).

## Library filters

Combine filters to build custom tabs. For example, pair **Collection** with **Installed** to show only games from a favorite collection that are ready to play. See [filter examples](./docs/FilterExamples.md) for more ideas.

- **Collection** - Selects apps that are in a certain Steam Collection.
- **Installed** - Selects apps that are installed/uninstalled.
- **Regex** - Selects apps whose titles match a [regular expression](https://medium.com/factory-mind/regex-tutorial-a-simple-cheatsheet-by-examples-649dc1c3f285) (for testing, use [this website](https://regexr.com/)).
- **Friends** - Selects apps that are also owned by any/all listed friends.
- **Tags** - Selects apps that have any/all specific tags.
- **Whitelist** - Selects apps that are added to the list.
- **Blacklist** - Selects apps that are not added to the list.
- **Merge** - Selects apps that pass a subgroup of filters.
- **Platform** - Selects Steam or non-Steam apps.
- **Deck Compatibility** - Selects apps that have a specific Steam Deck compatibility status.
- **SteamOS Compatibility** - Selects apps that have a specific SteamOS compatibility status.
- **Review Score** - Selects apps that are greater/less than the provided metacritic/steam review score.
- **Time Played** - Selects apps that have a play time greater/less than the provided time.
- **Size on Disk** - Selects apps that have an install size greater/less than the provided size.
- **Release Date** - Selects apps that were released before/after the provided date.
- **Last Played** - Selects apps that were last played before/after the provided date.
- **Demo** - Selects apps that are/aren't demos.
- **Coming Soon** - Selects apps that are/aren't coming soon.
- **Streamable** - Selects apps that can/can't be streamed from another computer.
- **Steam Features** - Selects apps that support specific Steam Features.
- **MicroSD Card** - Selects apps that are present on the inserted/specific MicroSD Card.
- **Install Folder** - Selects apps that are present on the specific install folder.

## Contributing

For changes to this fork, open a [pull request on decky-tabs](https://github.com/facurmz/decky-tabs/pulls). The [contributor guidelines](./Contributing.md) and [translation guide](./docs/Translating.md) describe the original TabMaster project’s workflow.

## Translation credits

[facurmz](https://github.com/facurmz) contributed the Latin American Spanish interface and help pages in this fork. The following credits come from the original [TabMaster translation project](https://crowdin.com/project/tabmaster).

| Language | Translators |
| --- | --- |
| Deutsch | Schneppi, pingpong6004 |
| Español-España | Sebastian Guardo Lugo |
| Français | tonymlcz |
| Italiano | Lemon64k |
| Português-Brasil | Alberto Eberhardt |
| Русский | Vladimir Budylnikov |
| Українська | Костя |
| 简体中文 | Charles Lew |

## License and copyright

Copyright Travis Lane (Tormak) and Jessebofill

See [LICENSE](./LICENSE) for the GNU General Public License v3, the BSD 3-Clause license, and the original copyright notices for EmuDeck and Steam Deck Homebrew. Please credit the original authors when reusing their work.
