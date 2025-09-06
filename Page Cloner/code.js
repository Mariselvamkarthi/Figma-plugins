figma.showUI(__html__, { width: 360, height: 280 });

figma.ui.onmessage = msg => {
  if (msg.type === 'duplicate-page') {
    const newPageName = msg.pageName.trim();
    if (newPageName === "") {
      figma.notify("Page name cannot be empty.");
      return;
    }

    const currentPage = figma.currentPage;
    const newPage = figma.createPage();
    newPage.name = newPageName;

    // Clone top-level nodes only
    for (const node of currentPage.children) {
      try {
        const clone = node.clone();
        clone.x = node.x;
        clone.y = node.y;
        clone.name = node.name;
        newPage.appendChild(clone);
      } catch (err) {
        console.error(`Failed to clone node: ${node.name}`, err);
      }
    }

    figma.currentPage = newPage;
    figma.notify(`Page duplicated as "${newPageName}"`);
    figma.closePlugin();
  }
};
