// code.js - Full Figma Plugin Code for Logo Export with JSON Configuration

figma.showUI(__html__, { width: 320, height: 200 });

const exportConfig = [
  // iOS and macOS sizes from JSON (simplified list for brevity)
  { filename: '180.png', size: 180, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '80.png', size: 80, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '120.png', size: 120, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '57.png', size: 57, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '58.png', size: 58, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '87.png', size: 87, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '114.png', size: 114, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '40.png', size: 40, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '60.png', size: 60, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '1024.png', size: 1024, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '152.png', size: 152, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '76.png', size: 76, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '167.png', size: 167, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '128.png', size: 128, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '256.png', size: 256, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '512.png', size: 512, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '16.png', size: 16, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '32.png', size: 32, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  { filename: '64.png', size: 64, folder: 'Assets.xcassets/AppIcon.appiconset/' },
  
  // Android Sizes
  { filename: 'mdpi.png', size: 48, folder: 'android/' },
  { filename: 'hdpi.png', size: 72, folder: 'android/' },
  { filename: 'xhdpi.png', size: 96, folder: 'android/' },
  { filename: 'xxhdpi.png', size: 144, folder: 'android/' },
  { filename: 'xxxhdpi.png', size: 192, folder: 'android/' },

  // App Store and Play Store Icons
  { filename: 'appstore.png', size: 1024, folder: '' },
  { filename: 'playstore.png', size: 512, folder: '' }
];

figma.ui.onmessage = async msg => {
  if (msg.type === 'export') {
    const selection = figma.currentPage.selection[0];
    if (!selection) {
      figma.notify("Please select a logo/frame.");
      figma.closePlugin();
      return;
    }

    const files = [];
    const createdNodes = [];

    for (const config of exportConfig) {
      const clone = selection.clone();
      clone.resize(config.size, config.size);
      clone.name = `export_${config.filename}`;
      clone.x += 500; // avoid overlap
      createdNodes.push(clone);

      const bytes = await clone.exportAsync({ format: 'PNG' });
      const fullPath = config.folder ? `AppIcons/${config.folder}${config.filename}` : `AppIcons/${config.filename}`;
      files.push({ name: fullPath, bytes });
    }

    const group = figma.group(createdNodes, figma.currentPage);
    group.name = "Logo Exports";

    figma.ui.postMessage({ type: 'exported-files', files });
  }

  if (msg.type === 'done') {
    figma.closePlugin("Logo assets exported with correct folders.");
  }
};
