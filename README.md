# Steam-to-NeoGAF

A simple helper for Greasemonkey and Tampermonkey which adds a button to Steam store pages for copying a NeoGAF-formatted post.

## Features
- Adds a **Copy NeoGAF BBCode** button to Steam store pages
- Copies a linked Steam header image formatted as NeoGAF BBCode
- Replaces the clipboard content only when the button is clicked
- Reports clipboard success or failure

## How-to use
1. Install [Greasemonkey](https://addons.mozilla.org/en-US/firefox/addon/greasemonkey/) (Firefox) or [Tampermonkey](https://www.tampermonkey.net/).
2. Open the [raw userscript](https://github.com/woctezuma/steam-to-neogaf/raw/refs/heads/master/steam-to-neogaf.user.js) and confirm the installation prompt.
3. Navigate to a Steam store app page, such as [Iconoclasts](https://store.steampowered.com/app/393520/Iconoclasts/).
4. Click **Copy NeoGAF BBCode** in the bottom-right corner. Your browser or userscript manager may ask for clipboard permission.
5. Navigate to [NeoGAF](https://neogaf.com/forum) and paste the clipboard content into a post form.
6. Review the formatted linked image, and then post it to the forum.

## Contributing
Contributions are very welcome! File an issue or send a PR!
