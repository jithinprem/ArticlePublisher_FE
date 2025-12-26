# Assets Folder

This folder should contain your app's assets:

## Required Files (Placeholder)

You'll need to add these image files for the app to work properly:

1. **icon.png** (1024x1024) - App icon
2. **splash.png** (1242x2436) - Splash screen image
3. **adaptive-icon.png** (1024x1024) - Android adaptive icon
4. **favicon.png** (48x48) - Web favicon

## Temporary Solution

Until you create proper images, you can:

1. Use online tools to generate placeholder icons:
   - [App Icon Generator](https://www.appicon.co/)
   - [Placeholder.com](https://placeholder.com/)

2. Or create simple colored squares with the dimensions above

3. Or use Expo's default assets by running:
   ```bash
   expo init --template blank
   ```
   And copy the assets folder from the generated project

## Image Specifications

- **icon.png**: Should be a square image without transparency
- **splash.png**: Should match your brand colors
- **adaptive-icon.png**: Foreground layer for Android (keep important content in center)
- **favicon.png**: Small version of your icon for web

For now, the app will work but you may see warnings about missing assets.
