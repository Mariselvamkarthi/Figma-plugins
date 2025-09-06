figma.showUI(__html__, { width: 400, height: 520 });

const pages = figma.root.children.map(p => p.name);
figma.ui.postMessage({ type: 'pages', pages });

figma.ui.onmessage = async msg => {
  if (msg.type === 'clone') {
    const targetPageName = msg.page;
    const renameMode = msg.renameMode;
    const renameValue = msg.renameValue;
    const useSamePage = msg.useSamePage;

    const targetPage = useSamePage ? figma.currentPage : figma.root.children.find(p => p.name === targetPageName);

    if (!targetPage) {
      figma.ui.postMessage({ type: 'status', message: '❌ Page not found!' });
      return;
    }

    const selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.ui.postMessage({ type: 'status', message: '⚠️ Please select at least one component or frame.' });
      return;
    }

    // Create Section for clones
    const sectionName = `Cloned Items - ${new Date().toLocaleTimeString()}`;
    const section = figma.createSection();
    section.name = sectionName;
    section.x = 100;
    section.y = 100;
    targetPage.appendChild(section);

    let y = 150;
    const clonedInfo = [];

    for (let i = 0; i < selection.length; i++) {
      const node = selection[i];
      const clone = node.clone();
      clone.x = 120;
      clone.y = y;
      y += clone.height + 50;

      // Rename logic
      let newName = node.name;
      if (renameMode === 'suffix') {
        newName = `${node.name}${renameValue}`;
      } else if (renameMode === 'prefix') {
        newName = `${renameValue}${node.name}`;
      } else if (renameMode === 'custom') {
        newName = `${renameValue}_${i + 1}`;
      }
      clone.name = newName;

      section.appendChild(clone);

      clonedInfo.push({
        name: clone.name,
        x: Math.round(clone.x),
        y: Math.round(clone.y),
        page: targetPage.name
      });
    }

    // Resize section to fit children
    section.resizeWithoutConstraints(600, y);

    figma.ui.postMessage({
      type: 'cloned-list',
      clonedItems: clonedInfo,
      message: `✅ Cloned ${selection.length} item(s) to section "${sectionName}" on page "${targetPage.name}".`
    });
  }

  if (msg.type === 'close') {
    figma.closePlugin();
  }
};
