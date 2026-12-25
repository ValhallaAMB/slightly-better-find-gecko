# Slightly Better Find: Gecko

Search up to six words or phrases at once on desktop Zen Browser and Firefox. Press **Ctrl+F** on Windows or Linux, or **⌘F** on macOS, while focus is on an eligible webpage. Requires Firefox 142 or a Zen release based on Firefox 142 or newer.

- Click the chevron to expand the bar, then **+** to add more search fields. Yellow, blue, green, purple, pink, and cyan link each query to its highlights and scrollbar markers.
- Each field has its own count, navigation, and options for highlighting all matches, matching case, and matching whole words. The top controls apply across all fields. A dashed toggle indicates mixed settings. Click it to turn that option on for every field.
- Collapsing the bar shows the yellow field and keeps the other searches active. The top arrows cycle through all matches in page order.
- Click a scrollbar marker to jump to its match. Click a shared marker again to cycle through overlapping matches. The selected yellow match and its marker turn orange. Other active results use a stronger shade of their assigned color.
- Enter and Shift+Enter move between matches. In an expanded row, they move through that row's matches. Escape closes the bar and restores focus.

The add-on searches visible text on HTTP and HTTPS pages, including accessible same-origin frames. The browser's Find menu remains available. Native Find handles protected pages such as browser settings and the built-in PDF viewer.

## Test locally in Zen or Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and choose `manifest.json` from this folder. You can also choose the submission ZIP.
3. Refresh an open webpage, click inside it, and press **Ctrl+F** or **⌘F**. Temporary installs are removed when the browser closes.

[Mozilla's temporary installation guide](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/)

## Publish it yourself

### Put the source on GitHub

Create a public repository, for example `slightly-better-find-gecko`. In GitHub, choose **Add file → Upload files** and drag in this folder's contents, including the `icons` and `src` folders. Keep `manifest.json`, both license files, and this README at the repository root. Include `.gitattributes` to keep LF line endings. You can also use GitHub Desktop to publish this folder as a new repository. [GitHub's upload guide](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

### List it on Mozilla Add-ons

1. Sign in to [Mozilla's Add-on Developer Hub](https://addons.mozilla.org/developers/) and choose **Submit a New Add-on**.
2. Choose **On this site** and upload `slightly-better-find-gecko-1.0.8.zip`. This ZIP contains the complete source and requires no build step. If Mozilla asks for reviewer notes, include the local test steps above.
3. Complete the desktop listing and submit. Once approved, share the Mozilla Add-ons listing with Zen users. Keep the Gecko ID in `manifest.json` stable for future updates and increment the version for each release.

[Mozilla's submission guide](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/)

### Distribute from GitHub Releases

If you prefer GitHub-only distribution, choose **On your own** in the Mozilla submission flow and upload the same ZIP for signing. After Mozilla signs it, download the signed `.xpi` and attach that file to a GitHub release. Users can download the XPI and install it from **Add-ons and themes → gear menu → Install Add-on From File**. The submission ZIP is for temporary testing and submission.

[Mozilla's self-distribution guide](https://extensionworkshop.com/documentation/publish/self-distribution/)

### Listing copy

**Summary**  
Find up to six words or phrases with colored highlights and clickable scrollbar markers.

**Privacy**  
Slightly Better Find reads visible page text to find and mark matches. It processes searches in memory and makes no network requests. It does not save or transmit search queries or page text and does not collect telemetry.

## License and credits

The extension source uses the [MIT License](LICENSE). The interface icons come from [Lucide](https://lucide.dev/license), with notices in [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt). The add-on icon is [Find Outline Red from SVG Repo](https://www.svgrepo.com/svg/427713/find-outline-red), listed under CC0.
