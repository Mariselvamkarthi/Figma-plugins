figma.showUI(__html__, { width: 320, height: 400 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === "create-button") {
    const { componentName, baseColor } = msg;

    // Define states
    const states = [
      { name: "Default", color: baseColor },
      { name: "Hover", color: lighten(baseColor, 20) },
      { name: "Pressed", color: darken(baseColor, 20) },
      { name: "Disabled", color: "#D1D5DB" } // gray-300
    ];

    // Create components for each state
    const components = states.map((state) => {
      const comp = figma.createComponent();
      comp.name = `${componentName}/${state.name}`;

      const rect = figma.createRectangle();
      rect.resize(140, 44);
      rect.fills = [{ type: "SOLID", color: hexToRgb(state.color) }];

      const label = figma.createText();
      label.characters = state.name;
      label.fontSize = 14;
      label.textAlignHorizontal = "CENTER";
      label.textAlignVertical = "CENTER";

      comp.appendChild(rect);
      comp.appendChild(label);

      rect.x = 0;
      rect.y = 0;
      label.x = 35;
      label.y = 12;

      return comp;
    });

    // Combine into Component Set
    const set = figma.combineAsVariants(components, figma.currentPage);
    set.name = componentName + " / States";

    figma.closePlugin("✅ Button component set created");
  }
};

// --- Utility: HEX to RGB ---
function hexToRgb(hex) {
  hex = hex.replace("#", "");
  let bigint = parseInt(hex, 16);
  let r = (bigint >> 16) & 255;
  let g = (bigint >> 8) & 255;
  let b = bigint & 255;
  return { r: r / 255, g: g / 255, b: b / 255 };
}

// --- Utility: lighten/darken ---
function lighten(hex, percent) {
  return shade(hex, percent);
}
function darken(hex, percent) {
  return shade(hex, -percent);
}
function shade(hex, percent) {
  hex = hex.replace("#", "");
  let num = parseInt(hex, 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) + amt,
    G = ((num >> 8) & 0x00ff) + amt,
    B = (num & 0x0000ff) + amt;
  return (
    "#" +
    (0x1000000 +
      (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 1 ? 0 : B) : 255))
      .toString(16)
      .slice(1)
  );
}
