let links = [];
let currentIndex = 0;
let currentFilename = 'links.txt';
let globalHeaderTitle = '';

const uploadScreen = document.getElementById("upload-screen");
const carouselScreen = document.getElementById("carousel-screen");
const trackTop = document.getElementById("track-top");
const trackBottom = document.getElementById("track-bottom");
const counterLeft = document.getElementById("counter-left");
const counterCenter = document.getElementById("counter-center");
const counterRight = document.getElementById("counter-right");
const reuploadBtn = document.getElementById("reupload-btn");
const prevUnseenBtn = document.getElementById("prev-unseen-btn");
const nextUnseenBtn = document.getElementById("next-unseen-btn");
const downloadBtn = document.getElementById("download-btn");

const titleElement = document.getElementById("link-title");
const firstButton = document.getElementById("first-btn");
const prevButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");
const lastButton = document.getElementById("last-btn");
const openButton = document.getElementById("open-btn");
        
const leftText = document.getElementById("left-text");
const rightText = document.getElementById("right-text");
const progressTop = document.getElementById("progress-top");
const progressBottom = document.getElementById("progress-bottom");
const congrats = document.getElementById("congrats");

const editBtn = document.getElementById('edit-btn');
const copyBtn = document.getElementById('copy-btn');
const deleteTopBtn = document.getElementById('delete-top-btn');
const markSeenBtn = document.getElementById('mark-seen-bottom-btn');
const deletedSlidesStack = []; // Stores deleted slides for Ctrl+Z / Cmd+Z

function togglePasteArea() {
    const pasteContainer = document.getElementById('paste-container');
    if (pasteContainer.style.display === 'flex') {
        pasteContainer.style.display = 'none';
    } else {
        pasteContainer.style.display = 'flex';
    }
}

function handlePasteSubmit() {
    const text = document.getElementById('paste-textarea').value;
    if (!text.trim()) {
        alert('Please paste some text first.');
        return;
    }
    currentFilename = 'links.txt';
    parseLinkText(text);
}

// Drag and drop handlers
window.addEventListener('dragover', (e) => {
    e.preventDefault();
    document.body.classList.add('drag-over');
});

window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    document.body.classList.remove('drag-over');
});

window.addEventListener('drop', (e) => {
    e.preventDefault();
    document.body.classList.remove('drag-over');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.name.endsWith('.txt') || file.type === 'text/plain') {
            processFile(file);
        } else {
            alert('Please upload a valid .txt file.');
        }
    }
});

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
    event.target.value = ''; // Reset input
}

function triggerReupload() {
    document.getElementById('reupload-input').click();
}

function processFile(file) {
    if (file.name) {
        currentFilename = file.name;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        parseLinkText(e.target.result);
    };
    reader.readAsText(file);
}

function getDomain(url) {
    try {
        const parsed = new URL(url);
        return parsed.hostname.replace(/^www\./, '');
    } catch (e) {
        return url;
    }
}

function parseLinkText(text) {
    const lines = text.split(/\r?\n/);
    const parsedLinks = [];
            
    globalHeaderTitle = '';
    let currentTitleLines = [];

    for (let i = 0; i < lines.length; i++) {
        let rawLine = lines[i];
        let line = rawLine.trim();
                
        if (!line) {
            if (currentTitleLines.length > 0 && parsedLinks.length === 0 && !globalHeaderTitle) {
                globalHeaderTitle = currentTitleLines.join('\n').replace(/\\n/g, '\n').trim();
            }
            currentTitleLines = [];
            continue;
        }

        if (line.startsWith('http://') || line.startsWith('https://')) {
            let opened = false;
            let title = "";
            let rawTitleText = currentTitleLines.join('\n').replace(/\\n/g, '\n').trim();

            if (rawTitleText.toUpperCase() === "X") {
                opened = true;
                title = getDomain(line);
            } else if (rawTitleText.toUpperCase().startsWith("X ")) {
                opened = true;
                title = rawTitleText.substring(2).trim();
                if (!title) title = getDomain(line);
            } else if (currentTitleLines.length === 0 && parsedLinks.length === 0 && !globalHeaderTitle) {
                title = getDomain(line);
            } else if (currentTitleLines.length === 0) {
                title = getDomain(line);
            } else {
                if (rawTitleText.startsWith('X ')) {
                    rawTitleText = rawTitleText.substring(2);
                    opened = true;
                } else if (rawTitleText.endsWith(' X')) {
                    rawTitleText = rawTitleText.substring(0, rawTitleText.length - 2);
                    opened = true;
                }
                title = rawTitleText.trim();
            }

            parsedLinks.push({
                title: title,
                url: line,
                opened: opened
            });

            currentTitleLines = [];
        } 
        else if (line.toUpperCase().startsWith("X HTTP://") || line.toUpperCase().startsWith("X HTTPS://") || line.toUpperCase().startsWith("XHTTP://") || line.toUpperCase().startsWith("XHTTPS://")) {
            let urlPart = line.substring(1).trim();
            let title = currentTitleLines.length > 0 ? currentTitleLines.join('\n').replace(/\\n/g, '\n').trim() : getDomain(urlPart);
                    
            parsedLinks.push({
                title: title,
                url: urlPart,
                opened: true
            });
            currentTitleLines = [];
        }
        else {
            currentTitleLines.push(rawLine);
        }
    }

    if (parsedLinks.length === 0) {
        alert('No valid links found in the text/file.');
        return;
    }

    links = parsedLinks;
            
    const firstFalseIndex = links.findIndex(link => !link.opened);
    if (firstFalseIndex !== -1) {
        currentIndex = firstFalseIndex;
    } else if (links.length > 0 && links.every(link => link.opened)) {
        currentIndex = links.length - 1;
    } else {
        currentIndex = 0;
    }

    uploadScreen.style.display = 'none';
    carouselScreen.style.display = 'block';
    trackTop.style.display = 'block';
    trackBottom.style.display = 'block';
    counterLeft.style.display = 'block';
    counterCenter.style.display = 'block';
    counterRight.style.display = 'block';
    reuploadBtn.style.display = 'block';
    prevUnseenBtn.style.display = 'block';
    nextUnseenBtn.style.display = 'block';
    downloadBtn.style.display = 'block';

    updateView();
}

function updateView() {
    if (links.length === 0) return;

    if (currentIndex >= links.length) {
        currentIndex = Math.max(0, links.length - 1);
    }

    const currentLink = links[currentIndex];
    titleElement.textContent = currentLink.title;

    // Update browser tab title: use global header title if present, otherwise fallback to "filename.txt (Link Carousel)"
    document.title = globalHeaderTitle ? globalHeaderTitle : `${currentFilename} (Link Carousel)`;

    firstButton.disabled = currentIndex === 0 || links.length === 0;
    prevButton.disabled = currentIndex === 0 || links.length === 0;
    nextButton.disabled = currentIndex >= links.length - 1;
    lastButton.disabled = currentIndex >= links.length - 1;

    const hasPrevUnseen = findPrevUnseenIndex() !== -1;
    const hasNextUnseen = findNextUnseenIndex() !== -1;
    if (prevUnseenBtn) {
        prevUnseenBtn.classList.toggle('disabled', !hasPrevUnseen);
    }
    if (nextUnseenBtn) {
        nextUnseenBtn.classList.toggle('disabled', !hasNextUnseen);
    }

    if (links.length > 0 && currentLink.opened) {
        openButton.classList.add("greyed");
    } else {
        openButton.classList.remove("greyed");
    }

    const totalLinks = links.length;
    if (deleteTopBtn) {
        deleteTopBtn.textContent = totalLinks === 1 ? 'eject' : 'delete';
    }
    const currentSlideNum = totalLinks > 0 ? currentIndex + 1 : 0;
    leftText.textContent = `${currentSlideNum}/${totalLinks}`;
            
    let bottomPercent = 0;
    if (totalLinks > 1) {
        bottomPercent = (currentIndex / (totalLinks - 1)) * 100;
    } else if (totalLinks === 1) {
        bottomPercent = 100;
    }
    progressBottom.style.width = `${bottomPercent}%`;

    const openedCount = links.filter(link => link.opened).length;
    const rawPercentage = totalLinks > 0 ? (openedCount / totalLinks) * 100 : 0;
    const roundedPercentage = Math.ceil(rawPercentage);
            
    rightText.textContent = `${roundedPercentage}%`;
    progressTop.style.width = `${roundedPercentage}%`;
            
    if (roundedPercentage === 100) {
        congrats.style.display = "inline-block";
    } else {
        congrats.style.display = "";
    }
}

function findPrevUnseenIndex() {
    for (let i = currentIndex - 1; i >= 0; i--) {
        if (!links[i].opened) {
            return i;
        }
    }
    return -1;
}

function findNextUnseenIndex() {
    for (let i = currentIndex + 1; i < links.length; i++) {
        if (!links[i].opened) {
            return i;
        }
    }
    return -1;
}

function prevUnseenSlide() {
    if (links.length === 0) return;
    const targetIndex = findPrevUnseenIndex();
    if (targetIndex === -1) return;
    currentIndex = targetIndex;
    updateView();
}

function nextUnseenSlide() {
    if (links.length === 0) return;
    const targetIndex = findNextUnseenIndex();
    if (targetIndex === -1) return;
    currentIndex = targetIndex;
    updateView();
}

function changeSlide(direction) {
    if (links.length === 0) return;
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = 0;
    else if (currentIndex >= links.length) currentIndex = links.length - 1;
    updateView();
}

function firstSlide() {
    if (links.length === 0) return;
    currentIndex = 0;
    updateView();
}

function lastSlide() {
    if (links.length === 0) return;
    currentIndex = links.length - 1;
    updateView();
}

function openLink() {
    if (links.length === 0) return;
    links[currentIndex].opened = true;
    window.open(links[currentIndex].url, '_blank');
    updateView();
}

function markAsSeen() {
    if (links.length === 0) return;
    links[currentIndex].opened = true;
    updateView();
}

function markAsUnseen() {
    if (links.length === 0) return;
    links[currentIndex].opened = false;
    updateView();
}

function getCurrentUrlToCopy() {
    if (!Array.isArray(links) || links.length === 0) {
        return '';
    }
    const safeIndex = Math.min(Math.max(currentIndex, 0), links.length - 1);
    return links[safeIndex]?.url ?? '';
}

let hideAlertTimeout;
let hideAlertFrame;

function showCopyAlert() {
    const alertEl = document.getElementById('copy-alert');
    if (!alertEl) return;

    clearTimeout(hideAlertTimeout);
    cancelAnimationFrame(hideAlertFrame);

    // Force an instant snap to visible if already mid-fade
    alertEl.classList.remove('is-visible');
    void alertEl.offsetWidth;
    alertEl.classList.add('is-visible');

    hideAlertTimeout = setTimeout(() => {
        hideAlertFrame = requestAnimationFrame(() => {
            alertEl.classList.remove('is-visible');
        });
    }, 750);
}

async function copyCurrentLink() {
    const urlToCopy = getCurrentUrlToCopy();
    if (!urlToCopy) return;

    showCopyAlert();

    try {
        await navigator.clipboard.writeText(urlToCopy);
    } catch (err) {
        console.error('Clipboard copy failed:', err);
    }
}

if (reuploadBtn) {
    reuploadBtn.addEventListener('contextmenu', (event) => {
        if (links.length === 0) return;
        event.preventDefault();
        triggerEdit();
    });
}

if (downloadBtn) {
    downloadBtn.addEventListener('contextmenu', (event) => {
        if (links.length === 0) return;
        event.preventDefault();
        copyCurrentLink();
    });
}

function resetToInitialState() {
    links = [];
    currentIndex = 0;
    currentFilename = 'links.txt';
    globalHeaderTitle = '';
    document.title = 'Link Carousel';

    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.value = '';

    const reuploadInput = document.getElementById('reupload-input');
    if (reuploadInput) reuploadInput.value = '';

    const pasteTextarea = document.getElementById('paste-textarea');
    if (pasteTextarea) pasteTextarea.value = '';

    const pasteContainer = document.getElementById('paste-container');
    if (pasteContainer) pasteContainer.style.display = 'none';

    const editTextarea = document.getElementById('edit-textarea');
    if (editTextarea) editTextarea.value = '';

    const editContainer = document.getElementById('edit-container');
    if (editContainer) editContainer.style.display = 'none';

    titleElement.textContent = '';
    leftText.textContent = '0/0';
    rightText.textContent = '0%';
    progressTop.style.width = '0%';
    progressBottom.style.width = '0%';
    congrats.style.display = '';
    if (deleteTopBtn) {
        deleteTopBtn.textContent = 'delete';
    }

    openButton.classList.remove('greyed');
    firstButton.disabled = true;
    prevButton.disabled = true;
    nextButton.disabled = true;
    lastButton.disabled = true;
    if (prevUnseenBtn) prevUnseenBtn.classList.add('disabled');
    if (nextUnseenBtn) nextUnseenBtn.classList.add('disabled');

    carouselScreen.style.display = 'none';
    trackTop.style.display = 'none';
    trackBottom.style.display = 'none';
    counterLeft.style.display = 'none';
    counterCenter.style.display = 'none';
    counterRight.style.display = 'none';
    reuploadBtn.style.display = 'none';
    prevUnseenBtn.style.display = 'none';
    nextUnseenBtn.style.display = 'none';
    downloadBtn.style.display = 'none';
    deleteTopBtn.classList.remove('force-visible');
    reuploadBtn.classList.remove('force-visible');
    editBtn.classList.remove('force-visible');
    markSeenBtn.classList.remove('force-visible');
    downloadBtn.classList.remove('force-visible');
    copyBtn.classList.remove('force-visible');
    editBtn.style.display = '';
    uploadScreen.style.display = 'block';
}

function removeSlide() {
    if (links.length === 0) return;

    // 1. Save a copy of the slide and its index before deleting
    deletedSlidesStack.push({
        slide: { ...links[currentIndex] },
        index: currentIndex
    });

    // 2. Perform the deletion
    if (links.length === 1) {
        resetToInitialState();
        return;
    }
    links.splice(currentIndex, 1);
    if (currentIndex >= links.length) {
        currentIndex = links.length - 1;
    }
    updateView();
}

function undoRemoveSlide() {
    if (deletedSlidesStack.length === 0) return;

    const lastDeleted = deletedSlidesStack.pop();
    
    // Restore the slide to its original position (or end of array if out of bounds)
    const restoreIndex = Math.min(lastDeleted.index, links.length);
    links.splice(restoreIndex, 0, lastDeleted.slide);
    currentIndex = restoreIndex;

    // Ensure the carousel UI is visible if resetToInitialState() hid it
    const counterCenter = document.getElementById('counter-center');
    if (counterCenter) counterCenter.style.display = ''; 

    updateView();
}

function buildExportContent() {
    if (links.length === 0) return "";

    let fileContent = "";
    if (globalHeaderTitle) {
        fileContent += globalHeaderTitle + "\n\n";
    }

    links.forEach((link, idx) => {
        let formattedTitle = link.title;
        if (link.opened) {
            formattedTitle = "X " + formattedTitle;
        }
        fileContent += formattedTitle + "\n" + link.url;
        if (idx < links.length - 1) {
            fileContent += "\n\n";
        }
    });

    return fileContent;
}

function triggerEdit() {
    if (links.length === 0) return;

    const editContainer = document.getElementById('edit-container');
    const editTextarea = document.getElementById('edit-textarea');
    if (!editContainer || !editTextarea) return;

    editTextarea.value = buildExportContent();
    editContainer.style.display = 'flex';
    editBtn.classList.remove('force-visible');
    editBtn.style.display = 'none';
    editTextarea.focus();
}

function closeEditArea() {
    const editContainer = document.getElementById('edit-container');
    if (editContainer) {
        editContainer.style.display = 'none';
    }
    if (links.length > 0) {
        editBtn.style.display = '';
    }
}

function handleEditSave() {
    const editTextarea = document.getElementById('edit-textarea');
    if (!editTextarea) return;

    const updatedText = editTextarea.value;
    if (!updatedText.trim()) {
        alert('List cannot be empty.');
        return;
    }

    const previousIndex = currentIndex;
    parseLinkText(updatedText);

    if (links.length > 0) {
        currentIndex = Math.min(previousIndex, links.length - 1);
        updateView();
        closeEditArea();
    }
}

function downloadProgress() {
    if (links.length === 0) return;

    const fileContent = buildExportContent();
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 1. Navigation, Delete, and Undo shortcuts
window.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'TEXTAREA' || activeTag === 'INPUT') {
        return;
    }
    if (event.defaultPrevented) { return; }

    // Handle Ctrl+Z / Cmd+Z (works even if links.length === 0)
    if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.code === "KeyZ") {
        if (deletedSlidesStack.length > 0) {
            undoRemoveSlide();
            event.preventDefault();
        }
        return;
    }

    if (links.length === 0) { return; }

    switch (event.code) {
        case "ArrowUp":
            firstSlide();
            break;
        case "ArrowDown":
            lastSlide();
            break;
        case "ArrowLeft":
            if (event.shiftKey) {
                prevUnseenSlide();
            } else {
                changeSlide(-1);
            }
            break;
        case "ArrowRight":
            if (event.shiftKey) {
                nextUnseenSlide();
            } else {
                changeSlide(1);
            }
            break;
        case "Enter":
        case "Space":
            if (event.shiftKey) {
                if (!event.repeat) {
                    if (links[currentIndex]?.opened) {
                        markAsUnseen();
                    } else {
                        markAsSeen();
                    }
                }
            } else {
                openLink();
            }
            break;
        case "Backspace":
        case "Delete":
            // Only trigger if Shift is held OR current slide is marked as opened
            if (event.shiftKey || links[currentIndex]?.opened) {
                removeSlide();
            } else {
                return;
            }
            break;
        default:
            return;
    }

    event.preventDefault();
});

// 2. Shift visibility toggle for secondary action buttons
function updateShiftActionsVisibility(event) {
    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === 'TEXTAREA' || activeTag === 'INPUT';
    const show = !isTyping && links.length > 0 && carouselScreen.style.display !== 'none' && event.shiftKey;
    deleteTopBtn.classList.toggle('force-visible', show);
    reuploadBtn.classList.toggle('force-visible', show);
    editBtn.classList.toggle('force-visible', show);
    markSeenBtn.classList.toggle('force-visible', show);
    downloadBtn.classList.toggle('force-visible', show);
    copyBtn.classList.toggle('force-visible', show);
}

window.addEventListener('keydown', updateShiftActionsVisibility);
window.addEventListener('keyup', updateShiftActionsVisibility);
window.addEventListener('blur', () => {
    deleteTopBtn.classList.remove('force-visible');
    reuploadBtn.classList.remove('force-visible');
    editBtn.classList.remove('force-visible');
    markSeenBtn.classList.remove('force-visible');
    downloadBtn.classList.remove('force-visible');
    copyBtn.classList.remove('force-visible');
});