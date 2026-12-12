# Link Carousel

###### :robot: Made by Clankers :robot:

---

#### A Link Carousel to keep track of links as you view them.


### What's it for?

**Need to go through a list of links?**
- Focus on one at a time
- Mark links as viewed as you progress
- View links in any order
- Download your updated progress


### Formatting a File

- **Tab Title**
  - If you have a line of text at the top of the file without a link directly afterwards, this will be interpreted as the title of the file
- **Link Title**
  - A line of text on the line right before a URL
  - If you want a title to have a hard return to span multiple lines, just add a hard return or '\n' to the file title in the .txt
  - If no title is provided the title will be sub.domain.tld
- **Link URL**
  - A URL on its own line
- **Marking as Read**
  - An 'X ' at the very beginning of a link title
  - An ' X' at the very end of a link title
  - An 'X ' at the very beginning of a link URL


### Controls

![Upload File Icon][] Either Upload a .txt from your computer or paste the links manually.<br>If the loaded list contains visited links, the carousel will start on the first unclicked link.

![Seen Count Icon][] The top left shows what slide you are viewing.<br>![Progress Bar Icon][] The bottom bar also shows this viewing progression.

![Clicked Count Icon][] The top right shows how many of the links you have clicked.<br>![Progress Bar Icon][] The top bar also shows this clicked progression.

![Upload File Icon][] The bottom left will let you upload a new file.

![Edit File Icon][]![Shift Icon][] Shift click or right click on upload to edit the current list.

![Download File Icon][] The bottom right will let you download your current progress.

![Copy Link Icon][]![Shift Icon][] Shift click or right click on download to copy the link for the current slide to your clipboard.

![First Slide Icon][] The leftmost button takes you to the first slide.<br>![Up Arrow Icon][] (You may also use the up arrow.)

![Previous Slide Icon][] The second button will take you to the previous slide.<br>![Left Arrow Icon][] (You may also use the left arrow.)

![Open Link Icon][] The center button will open the link for the current slide.<br>![Enter Key Icon][]![Slash][]![Space Bar Icon][] (You may also use the enter key or spacebar.)<br>Once a slide is clicked, the play button turns grey, but it can still be clicked again if desired to reopen the same link.

![Next Slide Icon][] The fourth button will take you to the next slide.<br>![Right Arrow Icon][] (You may also use the right arrow.)

![Last Slide Icon][] The rightmost button takes you to the last slide.<br>![Down Arrow Icon][] (You may also use the down arrow.)

![Last Unseen Icon][] Click the arrow in the circle beneath the previous slide button to go to the last available unseen slide.<br>![Shift Icon][]![Plus][]![Left Arrow Icon][] (You may also use Shift + Left Arrow)

![Next Unseen Icon][] Click the arrow in the circle beneath the next slide button to go to the next available unseen slide.<br>![Shift Icon][]![Plus][]![Right Arrow Icon][] (You may also use Shift + Right Arrow)

![Mark As Unseen Icon][] The undo button below the play button will revert the viewed status to unseen.<br>![Shift Icon][]![Plus][]![Enter Key Icon][]![Slash][]![Shift Icon][]![Plus][]![Space Bar Icon][] (You may also trigger this with either Shift + Space, or Shift + Enter on a slide that has already been marked as seen.)

![Mark As Seen Icon][]![Shift Icon][] If for some reason you want to mark a slide as seen without opening the link, Hold Shift on a slide that has not been marked as seen, and click the eye beneath the center play button.<br>![Shift Icon][]![Plus][]![Enter Key Icon][]![Slash][]![Shift Icon][]![Plus][]![Space Bar Icon][] (You may also trigger this with either Shift + Enter, or Shift + Space on a slide that has not been marked as seen.)

![Delete Slide Icon][] The trash can button at the top will delete the slide from rotation.<br>![Backspace Icon][] (You may also use delete/backspace.)<br>![Shift Icon][] If you want to delete the slide without clicking the play button first, then hold down Shift to reveal the trash can icon.<br>![Meta Key Icon][] If you mistakenly deleted a slide, press ctrl+z/cmd+z.


<!-- Icon Reference Links -->
[Plus]: https://api.iconify.design/ic/outline-plus.svg?color=%23888888&width=16
[Slash]: https://api.iconify.design/boxicons/forward-slash.svg?color=%23888888&width=16
[Shift Icon]: https://api.iconify.design/fluent/keyboard-shift-uppercase-16-regular.svg?color=%23888888&width=16
[Enter Key Icon]: https://api.iconify.design/ic/outline-keyboard-return.svg?color=%23888888&width=16
[Space Bar Icon]: https://api.iconify.design/ic/outline-space-bar.svg?color=%23888888&width=16
[Backspace Icon]: https://api.iconify.design/ic/outline-keyboard-tab.svg?color=%23888888&width=16&flip=horizontal
[Up Arrow Icon]: https://api.iconify.design/ic/outline-arrow-upward.svg?color=%23888888&width=16
[Down Arrow Icon]: https://api.iconify.design/ic/outline-arrow-downward.svg?color=%23888888&width=16
[Left Arrow Icon]: https://api.iconify.design/ic/baseline-west.svg?color=%23888888&width=16
[Right Arrow Icon]: https://api.iconify.design/ic/baseline-east.svg?color=%23888888&width=16
[Progress Bar Icon]: https://api.iconify.design/ic/outline-align-horizontal-left.svg?color=%23888888&width=16
[Upload File Icon]: https://api.iconify.design/ic/outline-upload.svg?color=%23888888&width=16
[Seen Count Icon]: https://api.iconify.design/ic/outline-visibility.svg?color=%23888888&width=16
[Clicked Count Icon]: https://api.iconify.design/ic/outline-check.svg?color=%23888888&width=16
[Upload File Icon]: https://api.iconify.design/ic/outline-upload.svg?color=%23888888&width=16
[Edit File Icon]: https://api.iconify.design/ic/outline-edit.svg?color=%23888888&width=16
[Download File Icon]: https://api.iconify.design/ic/outline-download.svg?color=%23888888&width=16
[Copy Link Icon]: https://api.iconify.design/ic/outline-file-copy.svg?color=%23888888&width=16
[First Slide Icon]: https://api.iconify.design/ic/outline-first-page.svg?color=%23888888&width=16
[Previous Slide Icon]: https://api.iconify.design/ic/outline-fast-rewind.svg?color=%23888888&width=16
[Open Link Icon]: https://api.iconify.design/ic/outline-play-arrow.svg?color=%23888888&width=16
[Next Slide Icon]: https://api.iconify.design/ic/outline-fast-forward.svg?color=%23888888&width=16
[Last Slide Icon]: https://api.iconify.design/ic/outline-last-page.svg?color=%23888888&width=16
[Last Unseen Icon]: https://api.iconify.design/ic/outline-next-plan.svg?color=%23888888&width=16&flip=horizontal
[Next Unseen Icon]: https://api.iconify.design/ic/outline-next-plan.svg?color=%23888888&width=16
[Opened Link Icon]: https://api.iconify.design/ic/outline-visibility.svg?color=%23888888&width=16
[Mark As Unseen Icon]: https://api.iconify.design/material-symbols/undo.svg?color=%23888888&width=16
[Mark As Seen Icon]: https://api.iconify.design/ic/outline-visibility.svg?color=%23888888&width=16
[Delete Slide Icon]: https://api.iconify.design/ic/outline-delete.svg?color=%23888888&width=16
[Meta Key Icon]: https://api.iconify.design/ic/outline-keyboard-command-key.svg?color=%23888888&width=16