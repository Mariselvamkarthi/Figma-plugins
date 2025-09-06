function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
        a: 1,
      }
    : null;
}

figma.showUI(__html__, { width: 320, height: 600 });

figma.ui.onmessage = (msg) => {
  // COLORS
  const colorCollection = figma.variables.createVariableCollection("Colors");
  const lightMode = colorCollection.addMode("Light");

  if (msg.primaryColor) {
    const v = figma.variables.createVariable("Primary", colorCollection.id, "COLOR");
    v.setValueForMode(lightMode, hexToRgb(msg.primaryColor));
  }
  if (msg.secondaryColor) {
    const v = figma.variables.createVariable("Secondary", colorCollection.id, "COLOR");
    v.setValueForMode(lightMode, hexToRgb(msg.secondaryColor));
  }
  if (msg.backgroundColor) {
    const v = figma.variables.createVariable("Background", colorCollection.id, "COLOR");
    v.setValueForMode(lightMode, hexToRgb(msg.backgroundColor));
  }

  // TYPOGRAPHY
  const typeCollection = figma.variables.createVariableCollection("Typography");
  const typeMode = typeCollection.addMode("Default");

  if (msg.headingSize) {
    const v = figma.variables.createVariable("Heading", typeCollection.id, "FLOAT");
    v.setValueForMode(typeMode, msg.headingSize);
  }
  if (msg.bodySize) {
    const v = figma.variables.createVariable("Body", typeCollection.id, "FLOAT");
    v.setValueForMode(typeMode, msg.bodySize);
  }
  if (msg.captionSize) {
    const v = figma.variables.createVariable("Caption", typeCollection.id, "FLOAT");
    v.setValueForMode(typeMode, msg.captionSize);
  }

  // SPACING
  const spaceCollection = figma.variables.createVariableCollection("Spacing");
  const spaceMode = spaceCollection.addMode("Default");

  if (msg.smallSpace) {
    const v = figma.variables.createVariable("Space Small", spaceCollection.id, "FLOAT");
    v.setValueForMode(spaceMode, msg.smallSpace);
  }
  if (msg.mediumSpace) {
    const v = figma.variables.createVariable("Space Medium", spaceCollection.id, "FLOAT");
    v.setValueForMode(spaceMode, msg.mediumSpace);
  }
  if (msg.largeSpace) {
    const v = figma.variables.createVariable("Space Large", spaceCollection.id, "FLOAT");
    v.setValueForMode(spaceMode, msg.largeSpace);
  }

  // RADIUS
  const radiusCollection = figma.variables.createVariableCollection("Radius");
  const radiusMode = radiusCollection.addMode("Default");

  if (msg.smallRadius) {
    const v = figma.variables.createVariable("Radius Small", radiusCollection.id, "FLOAT");
    v.setValueForMode(radiusMode, msg.smallRadius);
  }
  if (msg.mediumRadius) {
    const v = figma.variables.createVariable("Radius Medium", radiusCollection.id, "FLOAT");
    v.setValueForMode(radiusMode, msg.mediumRadius);
  }
  if (msg.largeRadius) {
    const v = figma.variables.createVariable("Radius Large", radiusCollection.id, "FLOAT");
    v.setValueForMode(radiusMode, msg.largeRadius);
  }

  figma.closePlugin("✅ Variables created successfully!");
};
