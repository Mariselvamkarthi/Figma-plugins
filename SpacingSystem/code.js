figma.showUI(__html__);

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const spacingValues = [4, 8, 12, 16, 24, 32, 40, 64];
    const page = figma.currentPage;

    const frame = figma.createFrame();
    frame.name = "Spacing Tokens";
    frame.layoutMode = "HORIZONTAL";
    frame.counterAxisSizingMode = "AUTO";
    frame.primaryAxisSizingMode = "AUTO";
    frame.itemSpacing = 16;
    frame.paddingTop = 16;
    frame.paddingBottom = 16;
    frame.paddingLeft = 16;
    frame.paddingRight = 16;
    frame.x = 100;
    frame.y = 100;

    page.appendChild(frame);

    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    for (const value of spacingValues) {
      const group = figma.createFrame();
      group.name = `Space-${value}`;
      group.layoutMode = "VERTICAL";
      group.counterAxisSizingMode = "AUTO";
      group.primaryAxisSizingMode = "AUTO";
      group.itemSpacing = 8;

      const rect = figma.createRectangle();
      rect.resize(value, value);
      rect.fills = [{ type: 'SOLID', color: { r: 0.2, g: 0.6, b: 1 } }];
      rect.cornerRadius = 2;

      const label = figma.createText();
      label.characters = `Space-${value}px`;
      label.fontSize = 12;
      label.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];

      group.appendChild(rect);
      group.appendChild(label);

      frame.appendChild(group);
    }

    figma.closePlugin("Spacing Tokens Created!");
  }
};
