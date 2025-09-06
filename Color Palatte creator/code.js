// Show UI when plugin starts
figma.showUI(__html__, { width: 300, height: 400 });

// Listen to messages from UI
figma.ui.onmessage = msg => {
  if (msg.type === 'create-shades') {
    const shades = msg.shades;

    // Create a frame to hold shades
    const frame = figma.createFrame();
    frame.name = "Generated Shades";
    frame.layoutMode = "HORIZONTAL";
    frame.itemSpacing = 16;
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";

    shades.forEach(colorHex => {
      const rect = figma.createRectangle();
      rect.resize(100, 100);
      rect.fills = [{ type: 'SOLID', color: hexToRgb(colorHex) }];
      rect.name = colorHex;
      frame.appendChild(rect);
    });

    figma.currentPage.appendChild(frame);
    figma.viewport.scrollAndZoomIntoView([frame]);
  }

  if (msg.type === 'close') {
    figma.closePlugin();
  }
};

// Convert HEX → Figma RGB
function hexToRgb(hex) {
  hex = hex.replace(/^#/, '');
  let r = parseInt(hex.substring(0, 2), 16) / 255;
  let g = parseInt(hex.substring(2, 4), 16) / 255;
  let b = parseInt(hex.substring(4, 6), 16) / 255;
  return { r, g, b };
}
