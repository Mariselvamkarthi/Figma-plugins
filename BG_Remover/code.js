figma.showUI(__html__, { width: 320, height: 200 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'remove-bg') {
    const selection = figma.currentPage.selection;
    if (selection.length !== 1 || selection[0].type !== 'RECTANGLE' || !selection[0].fills) {
      figma.notify('Please select one image rectangle.');
      return;
    }

    const node = selection[0];
    const fill = node.fills[0];

    if (fill.type !== 'IMAGE') {
      figma.notify('Selected shape does not have an image.');
      return;
    }

    const imageBytes = await figma.getImageByHash(fill.imageHash).getBytesAsync();

    const base64Image = figma.base64Encode(imageBytes);
    const response = await fetch('https://api.remove.bg/v1.0/removebg', {
      method: 'POST',
      headers: {
        'X-Api-Key': 'xHNwZqkQ8gK9gg52xamrteCR',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image_file_b64: base64Image,
        size: 'auto',
      }),
    });

    if (!response.ok) {
      figma.notify('Failed to remove background.');
      return;
    }

    const result = await response.arrayBuffer();
    const newImage = figma.createImage(new Uint8Array(result));

    node.fills = [{
      type: 'IMAGE',
      scaleMode: 'FILL',
      imageHash: newImage.hash,
    }];
    
    figma.notify('Background removed!');
  }
};
