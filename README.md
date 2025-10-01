# SpeedTyper Focus Extension

This browser extension enhances the touch typing experience on [speedtyper.dev](https://www.speedtyper.dev/) by removing distracting elements and retaining only the typing area.

## Features

- Removes unnecessary elements from the SpeedTyper website to provide a clean typing interface.
- Lightweight and easy to use.
- Customizable options for users to tailor their experience.

## Installation

### Chrome Installation
1. Open Chrome and navigate to `chrome://extensions`
2. Enable "Developer mode" (top right corner)
3. Click "Load unpacked" and select the extension directory
4. The extension is now installed

### Firefox Installation

#### Method 1: Temporary Installation (Recommended for Testing)

1. Open Firefox and navigate to `about:debugging`
2. Click "This Firefox" in the left sidebar
3. Click "Load Temporary Add-on..."
4. Navigate to the extension directory
5. Select the `manifest.json` file and click "Open"

**Note:** Firefox loads extensions temporarily. They will be removed when Firefox restarts.

#### Method 2: Permanent Installation (Firefox Developer Edition/Nightly)

1. Open Firefox Developer Edition or Nightly
2. Navigate to `about:config`
3. Set `xpinstall.signatures.required` to `false`
4. Package the extension as a `.zip` file
5. Navigate to `about:addons`
6. Click the gear icon and select "Install Add-on From File"
7. Select your `.zip` file

**Requirements:**

- Firefox 109+ (for full Manifest V3 support)
- The extension now includes cross-browser compatibility

## Usage

- Once installed, navigate to [speedtyper.dev](https://www.speedtyper.dev/).
- The extension will automatically activate and clean up the interface, allowing you to focus solely on typing.

## Options

- Access the options page through the extension's popup to customize your experience.
- Adjust settings as per your preference to enhance your typing practice.

## Contributing

If you would like to contribute to this project, feel free to fork the repository and submit a pull request. Any improvements or suggestions are welcome!

## License

This project is licensed under the MIT License. See the LICENSE file for more details.