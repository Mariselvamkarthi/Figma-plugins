figma.showUI(__html__, { width: 400, height: 400 });

figma.ui.onmessage = async msg => {
  if (msg.type === 'generate-code') {
    const selection = figma.currentPage.selection;

    if (selection.length === 0) {
      figma.notify("Select at least one frame or component.");
      return;
    }

    let designInfo = "";
    for (const node of selection) {
      designInfo += `Element: ${node.name}, Width: ${node.width}px, Height: ${node.height}px\n`;
    }

    figma.ui.postMessage({ type: 'send-to-api', designInfo });
  }
};
