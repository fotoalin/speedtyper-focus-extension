// SpeedTyper Focus Extension - Simple and precise element hiding

let focusModeEnabled = true; // Default to enabled

// Function to hide specific elements only
function hideSpecificElements() {
    if (!focusModeEnabled) return;
    
    console.log('Hiding specific elements by adding hidden class...');
    
    // Add bg-dark-lake class to body for dark theme
    document.body.classList.add('bg-dark-lake');
    
    // Hide elements by adding 'speedtyper-focus-hidden' class
    const selectorsToHide = [
        'header.mt-2.h-10.tracking-tighter',
        'footer.h-10.tracking-tighter',
        'div.absolute.bottom-0.mb-12.sm\\:mb-24.flex.w-full.justify-center',
        'div.w-full.h-10.px-2'
    ];
    
    let hiddenCount = 0;
    selectorsToHide.forEach(selector => {
        try {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (element && !element.classList.contains('speedtyper-focus-hidden')) {
                    element.classList.add('speedtyper-focus-hidden');
                    hiddenCount++;
                    console.log(`Added hidden class to: ${selector}`);
                }
            });
        } catch (e) {
            console.debug('Selector error:', selector, e);
        }
    });
    
    console.log(`Hidden ${hiddenCount} elements using CSS class`);
}

// Function to restore all elements to original state
function restoreOriginalState() {
    console.log('Restoring original state by removing hidden classes...');
    
    // Keep bg-dark-lake class on body when extension is disabled
    // document.body.classList.remove('bg-dark-lake');
    console.log('Keeping bg-dark-lake class on body');
    
    // Show elements by removing 'speedtyper-focus-hidden' class
    const selectorsToShow = [
        'header.mt-2.h-10.tracking-tighter',
        'footer.h-10.tracking-tighter',
        'div.absolute.bottom-0.mb-12.sm\\:mb-24.flex.w-full.justify-center',
        'div.w-full.h-10.px-2'
    ];
    
    let restoredCount = 0;
    selectorsToShow.forEach(selector => {
        try {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                if (element && element.classList.contains('speedtyper-focus-hidden')) {
                    element.classList.remove('speedtyper-focus-hidden');
                    restoredCount++;
                    console.log(`Removed hidden class from: ${selector}`);
                }
            });
        } catch (e) {
            console.debug('Selector error:', selector, e);
        }
    });
    
    console.log(`Restored ${restoredCount} elements by removing CSS class`);
    console.log('Original state restoration complete');
}

// Function to toggle focus mode
function toggleFocusMode(enabled) {
    console.log('toggleFocusMode called with:', enabled);
    focusModeEnabled = enabled;
    
    if (enabled) {
        console.log('Hiding elements');
        hideSpecificElements();
    } else {
        console.log('Restoring original state');
        restoreOriginalState();
    }
    
    console.log('Focus mode is now:', focusModeEnabled);
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log('Content script received message:', message);
    
    if (message.action === 'enableFocusMode') {
        console.log('Enabling focus mode');
        toggleFocusMode(true);
        sendResponse({success: true, enabled: true});
    } else if (message.action === 'disableFocusMode') {
        console.log('Disabling focus mode');
        toggleFocusMode(false);
        sendResponse({success: true, enabled: false});
    }
    
    return true; // Keep message channel open for async response
});

// Initialize extension based on stored setting
chrome.storage.sync.get(['focusModeEnabled'], function(data) {
    const isEnabled = data.focusModeEnabled !== undefined ? data.focusModeEnabled : true;
    focusModeEnabled = isEnabled;
    
    if (isEnabled) {
        console.log('Extension enabled - starting focus mode');
        
        // Run when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                hideSpecificElements();
            });
        } else {
            hideSpecificElements();
        }
        
        // Also run after delays to catch dynamic content
        setTimeout(hideSpecificElements, 500);
        setTimeout(hideSpecificElements, 1500);
    }
});

// Watch for dynamic content changes only if focus mode is enabled
const observer = new MutationObserver(function(mutations) {
    if (!focusModeEnabled) return;
    
    let shouldRunHiding = false;
    mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            shouldRunHiding = true;
        }
    });
    
    if (shouldRunHiding) {
        setTimeout(hideSpecificElements, 100);
    }
});

// Start observing
observer.observe(document.body, {
    childList: true,
    subtree: true
});