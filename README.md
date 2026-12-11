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


### Controls

![Upload File Icon](https://api.iconify.design/ic/outline-upload.svg?color=%23888888&width=16) Either Upload a .txt from your computer or paste the links manually.<br>If the loaded list contains visited links, the carousel will start on the first unclicked link.

![Viewed Count Icon](https://api.iconify.design/ic/outline-visibility.svg?color=%23888888&width=16) The top left shows what slide you are viewing.<br>The bottom bar also shows this viewing progression.

![Clicked Count Icon](https://api.iconify.design/ic/outline-check.svg?color=%23888888&width=16) The top right shows how many of the links you have clicked.<br>The top bar also shows this clicked progression.

![Upload File Icon](https://api.iconify.design/ic/outline-upload.svg?color=%23888888&width=16) The bottom left will let you upload a new file.<br>![Edit File Icon](https://api.iconify.design/ic/outline-edit.svg?color=%23888888&width=16) (Ctrl/cmd click or right click this icon to edit the current list.)

![Download File Icon](https://api.iconify.design/ic/outline-download.svg?color=%23888888&width=16) The bottom right will let you download your current progress.

![Custom Title Icon](https://api.iconify.design/ic/outline-text-fields.svg?color=%23888888&width=16) The custom link title is in the center.<br>(There is also a fallback to show the domain when no title has been provided.)

![First Slide Icon](https://api.iconify.design/ic/outline-first-page.svg?color=%23888888&width=16) The leftmost button takes you to the first slide.<br>![Up Arrow Icon](https://api.iconify.design/ic/outline-arrow-upward.svg?color=%23888888&width=16) (You may also use the up arrow.)

![Previous Slide Icon](https://api.iconify.design/ic/outline-fast-rewind.svg?color=%23888888&width=16) The second button will take you to the previous slide.<br>![Left Arrow Icon](https://api.iconify.design/ic/baseline-west.svg?color=%23888888&width=16) (You may also use the left arrow.)

![Open Slide Icon](https://api.iconify.design/ic/outline-play-arrow.svg?color=%23888888&width=16) The center button will open the link for that slide.<br>![Enter Key Icon](https://api.iconify.design/ic/outline-keyboard-return.svg?color=%23888888&width=16) / ![Space Bar Icon](https://api.iconify.design/ic/outline-space-bar.svg?color=%23888888&width=16) (You may also use the enter key or spacebar.)

![Next Slide Icon](https://api.iconify.design/ic/outline-fast-forward.svg?color=%23888888&width=16) The fourth button will take you to the next slide.<br>![Right Arrow Icon](https://api.iconify.design/ic/baseline-east.svg?color=%23888888&width=16) (You may also use the right arrow.)

![Last Slide Icon](https://api.iconify.design/ic/outline-last-page.svg?color=%23888888&width=16) The rightmost button takes you to the last slide.<br>![Down Arrow Icon](https://api.iconify.design/ic/outline-arrow-downward.svg?color=%23888888&width=16) (You may also use the down arrow.)

![Last Unseen Icon](https://api.iconify.design/ic/outline-next-plan.svg?color=%23888888&width=16&flip=horizontal) Click the arrow in the circle beneath the previous slide button to go to the last available unseen slide.<br>![Shift Icon](https://api.iconify.design/fluent/keyboard-shift-uppercase-16-regular.svg?color=%23888888&width=16) + ![Left Arrow Icon](https://api.iconify.design/ic/baseline-west.svg?color=%23888888&width=16) (You may also use Shift + Left Arrow)

![Next Unseen Icon](https://api.iconify.design/ic/outline-next-plan.svg?color=%23888888&width=16) Click the arrow in the circle beneath the next slide button to go to the next available unseen slide.<br>![Shift Icon](https://api.iconify.design/fluent/keyboard-shift-uppercase-16-regular.svg?color=%23888888&width=16) + ![Right Arrow Icon](https://api.iconify.design/ic/baseline-east.svg?color=%23888888&width=16) (You may also use Shift + Right Arrow)

![Copy Icon](https://api.iconify.design/ic/outline-file-copy.svg?color=%23888888&width=16) If you want to copy the link for the current slide, right click the play button.

![Opened Link Icon](https://api.iconify.design/ic/outline-play-disabled.svg?color=%23888888&width=16) Once a slide is clicked, the play button turns grey, but it can still be clicked.

![Mark As Unseen Icon](https://api.iconify.design/material-symbols/undo.svg?color=%23888888&width=16) The undo button below the play button will revert the viewed status to unseen.

![Delete Slide Icon](https://api.iconify.design/ic/outline-delete.svg?color=%23888888&width=16) The trash can button at the top will delete the slide from rotation.<br>(You may also use delete/backspace.)<br>

![Meta Key Icon](https://api.iconify.design/ic/outline-keyboard-command-key.svg?color=%23888888&width=16) If you want to delete the slide without clicking the play button first, then hold down ctrl/cmd.<br>(If you mistakenly deleted a slide, press ctrl+z/cmd+z.)

### Formatting a File

- **Tab Title**
  - If you have a line of text at the top of the file without a link directly afterwards, this will be interpreted as the title of the file
- **Link Title**
  - A line of text on the line right before a URL
  - If you want a title to have a hard return to span multiple lines, just add a hard return or to to the file title in the .txt
  - If no title is provided the title will be sub.domain.tld
- **Link URL**
  - A URL on its own line
- **Marking as Read**
  - An 'X ' at the very beginning of a link title
  - An ' X' at the very end of a link title
  - An 'X ' at the very beginning of a link URL
