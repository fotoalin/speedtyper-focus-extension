document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('toggle-focus');
    const statusDiv = document.getElementById('status');

    // Load current focus mode state
    chrome.storage.sync.get(['focusModeEnabled'], function(data) {
        const isEnabled = data.focusModeEnabled !== undefined ? data.focusModeEnabled : true;
        updateButtonState(isEnabled);
    });

    // Toggle focus mode
    toggleButton.addEventListener('click', function() {
        console.log('Toggle button clicked');
        
        chrome.storage.sync.get(['focusModeEnabled'], function(data) {
            const currentState = data.focusModeEnabled !== undefined ? data.focusModeEnabled : true;
            const newState = !currentState;
            
            console.log('Current state:', currentState, 'New state:', newState);
            
            chrome.storage.sync.set({ focusModeEnabled: newState }, function() {
                updateButtonState(newState);
                
                // Send message to content script to toggle focus mode
                chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
                    if (tabs[0]) {
                        const message = {
                            action: newState ? 'enableFocusMode' : 'disableFocusMode'
                        };
                        
                        console.log('Sending message to content script:', message);
                        
                        chrome.tabs.sendMessage(tabs[0].id, message, function(response) {
                            if (chrome.runtime.lastError) {
                                console.error('Error sending message:', chrome.runtime.lastError.message);
                            } else {
                                console.log('Message sent successfully, response:', response);
                            }
                        });
                    } else {
                        console.error('No active tab found');
                    }
                });
            });
        });
    });

    function updateButtonState(isEnabled) {
        if (isEnabled) {
            toggleButton.textContent = 'Disable Focus Mode';
            toggleButton.className = 'button-enabled';
            statusDiv.textContent = 'Focus Mode: ON';
            statusDiv.className = 'status status-on';
        } else {
            toggleButton.textContent = 'Enable Focus Mode';
            toggleButton.className = 'button-disabled';
            statusDiv.textContent = 'Focus Mode: OFF';
            statusDiv.className = 'status status-off';
        }
    }
});