document.addEventListener('DOMContentLoaded', function() {
    const saveButton = document.getElementById('save');
    const inputField = document.getElementById('inputField');

    // Load saved options
    chrome.storage.sync.get(['typingSpeed', 'theme'], function(data) {
        if (data.typingSpeed) {
            inputField.value = data.typingSpeed;
        }
        if (data.theme) {
            document.body.className = data.theme;
        }
    });

    // Save options
    saveButton.addEventListener('click', function() {
        const typingSpeed = inputField.value;
        const theme = document.body.className;

        chrome.storage.sync.set({ typingSpeed: typingSpeed, theme: theme }, function() {
            alert('Options saved!');
        });
    });
});