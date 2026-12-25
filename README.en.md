<div align="center">

<img src="icons/icon128.png" width="96" alt="WeLib Auto icon">

# WeLib Auto

**Click READ on WeLib. When the waiting time ends, the book downloads by itself.**

![Chromium](https://img.shields.io/badge/browser-Chromium-5b4bd6)
![Manifest V3](https://img.shields.io/badge/manifest-V3-1d8f5f)
![MIT license](https://img.shields.io/badge/license-MIT-3d4250)

[Português](README.md) · **English**

</div>

## How to use

| 1. Click **READ** | 2. Wait | 3. Done |
| :---: | :---: | :---: |
| Open the book's page on WeLib and click **READ**. | Keep the tab open until the site's countdown ends. If a captcha appears, solve it. | The reader opens and the download starts by itself. |

You'll find the book in the **`WeLib`** folder, inside your browser's downloads folder.

> [!TIP]
> There's no download button to look for, and no need to open the extension. Just click **READ** and wait.

## Installation

It takes a few minutes, and you only do it once.

1. At the top of this page, click **Code** → **Download ZIP**.
2. Extract the ZIP into a folder you won't delete. The browser runs the extension from there.
3. Open your browser's extensions page:

   | Browser | Address |
   | --- | --- |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Brave | `brave://extensions` |
   | Opera | `opera://extensions` |
   | Vivaldi | `vivaldi://extensions` |

4. Turn on **Developer mode**.
5. Click **Load unpacked** and choose the folder that contains the `manifest.json` file.

WeLib Auto appears in the list, already turned on. If a WeLib page was already open, reload it.

## The panel

<img src="docs/popup.png" width="300" align="right" alt="The extension's panel, with the on/off switch, the manual search and the list of recent books">

Click the extension's icon in the browser toolbar to open the panel. If you don't see it, look under the extensions button (the puzzle piece). The panel is in Portuguese; here is what each part does:

- **Switch at the top:** turns automatic downloads on and off.
- **Procurar arquivo nesta aba** (find a file in this tab): searches again if the download didn't start.
- **Recentes** (recent): shows the last 10 books.
- **Limpar histórico** (clear history): lets you download a book again.

<br clear="both">

## Something not working?

| What happened | What to do |
| --- | --- |
| I clicked **READ** and nothing was downloaded | Wait for the countdown to end and the book to open. Check that the panel says **Ativo** (on) and that there's no captcha to solve. |
| The book opened but didn't download | Open the panel and click **Procurar arquivo nesta aba**. |
| I got **Já baixado** (already downloaded) | The book is in your history: look in the `WeLib` folder. To download it again, click **Limpar histórico**, wait about 80 seconds and open the book again. |
| I got **Aguarde a leitura anterior terminar** (wait for the previous read to finish) | Wait about 80 seconds and try again. |
| The browser blocked the download | Allow automatic downloads for `welib.gl` in the site settings. |
| The extension disappeared or shows an error | The extracted folder was moved or deleted. Install it again. |

## FAQ

**Which formats work?**<br>
PDF, EPUB, MOBI, DJVU, AZW3 and FB2.

**Does it solve the captcha or skip the wait?**<br>
No. The site's captcha and waiting time still apply. The extension only handles the download.

**Is my data sent anywhere?**<br>
No. Your history is stored only in your browser.

**Can it download more than one file?**<br>
Yes. If a WeLib page has direct links to book files, those are downloaded too. Turn the extension off in the panel when you don't want that.

**Does it work in Firefox or Safari?**<br>
No, only in Chromium-based browsers.

<details>
<summary><b>For developers: how it works inside</b></summary>

<br>

When the reader opens, it fetches the book file from a CDN. The extension watches those requests and the links on the page, picks out the ones ending in a book file extension and hands the address to the browser's download manager.

```
manifest.json   settings and permissions
background.js   network capture, duplicate control and downloads
content.js      page search and on-screen messages
popup.*         panel: on/off, recent books and manual search
icons/          extension icons
docs/           images for this README
```

- If the CDN moves to another domain, update the addresses in `manifest.json` and `background.js`.
- Major changes to WeLib may break the capture.

</details>

## Responsible use

This project doesn't host any books and isn't affiliated with WeLib. Only download works that are in the public domain, freely licensed or that you have the right to access, according to the laws of your country.

## License

The code is under the [MIT](LICENSE) license. The books belong to their respective owners.
