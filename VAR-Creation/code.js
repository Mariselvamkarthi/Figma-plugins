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

figma.showUI(__html__, { width: 550, height: 690 });

figma.ui.onmessage = (msg) => {
    if (msg.type !== "create-variables") return;

    const data = msg.payload;
    const systemName = data.systemName || "Design System";

    // 🎨 Colors
    // const colorCollection = figma.variables.createVariableCollection(`${systemName} / Colors`);
    // const lightMode = colorCollection.addMode("Light");
    // data["colors-section"].forEach(c => {
    //     const v = figma.variables.createVariable(c.name, colorCollection.id, "COLOR");
    //     v.setValueForMode(lightMode, hexToRgb(c.value));
    // });
    // Create variable collection
    const colorCollection = figma.variables.createVariableCollection(`${systemName} / Colors`);

    // Instead of adding extra modes, just rename the default mode
    const defaultModeId = colorCollection.modes[0].modeId;
    colorCollection.renameMode(defaultModeId, "Default");

    // Add variables inside the collection under Default mode
    data["colors-section"].forEach(c => {
        const v = figma.variables.createVariable(c.name, colorCollection.id, "COLOR");
        v.setValueForMode(defaultModeId, hexToRgb(c.value));
    });
    // 🔤 Typography
    const typeCollection = figma.variables.createVariableCollection(`${systemName} / Typography`);
    const typeModeId = typeCollection.modes[0].modeId;
    typeCollection.renameMode(typeModeId, "Default");
    data["typography-section"].forEach(t => {
        const v = figma.variables.createVariable(t.name, typeCollection.id, "FLOAT");
        v.setValueForMode(typeModeId, parseFloat(t.value));
    });

    // 🔘 Buttons
    const btnCollection = figma.variables.createVariableCollection(`${systemName} / Buttons`);
    const btnModeId = btnCollection.modes[0].modeId;
    btnCollection.renameMode(btnModeId, "Default");
    data["buttons-section"].forEach(b => {
        const v = figma.variables.createVariable(`${b.name} - ${b.value}`, btnCollection.id, "STRING");
        v.setValueForMode(btnModeId, b.value);
    });

    // 📏 Spacing
    const spaceCollection = figma.variables.createVariableCollection(`${systemName} / Spacing`);
    const spaceModeId = spaceCollection.modes[0].modeId;
    spaceCollection.renameMode(spaceModeId, "Default");
    data["spacing-section"].forEach(s => {
        const v = figma.variables.createVariable(s.name, spaceCollection.id, "FLOAT");
        v.setValueForMode(spaceModeId, parseFloat(s.value));
    });

    // ⤴️ Curves
    const curveCollection = figma.variables.createVariableCollection(`${systemName} / Curves`);
    const curveModeId = curveCollection.modes[0].modeId;
    curveCollection.renameMode(curveModeId, "Default");
    data["curve-section"].forEach(r => {
        const v = figma.variables.createVariable(r.name, curveCollection.id, "FLOAT");
        v.setValueForMode(curveModeId, parseFloat(r.value));
    });

    // 🔲 Icons
    const iconCollection = figma.variables.createVariableCollection(`${systemName} / Icons`);
    const iconModeId = iconCollection.modes[0].modeId;
    iconCollection.renameMode(iconModeId, "Default");
    data["icons-section"].forEach(i => {
        const v = figma.variables.createVariable(i.name, iconCollection.id, "FLOAT");
        v.setValueForMode(iconModeId, parseFloat(i.value));
    });



    // // 🔤 Typography
    // const typeCollection = figma.variables.createVariableCollection(`${systemName} / Typography`);
    // const typeMode = typeCollection.addMode("Default");
    // data["typography-section"].forEach(t => {
    //     const v = figma.variables.createVariable(t.name, typeCollection.id, "FLOAT");
    //     v.setValueForMode(typeMode, parseFloat(t.value));
    // });

    // // 🔘 Buttons
    // const btnCollection = figma.variables.createVariableCollection(`${systemName} / Buttons`);
    // const btnMode = btnCollection.addMode("Default");
    // data["buttons-section"].forEach(b => {
    //     const v = figma.variables.createVariable(`${b.name} - ${b.value}`, btnCollection.id, "STRING");
    //     v.setValueForMode(btnMode, b.value);
    // });

    // // 📏 Spacing
    // const spaceCollection = figma.variables.createVariableCollection(`${systemName} / Spacing`);
    // const spaceMode = spaceCollection.addMode("Default");
    // data["spacing-section"].forEach(s => {
    //     const v = figma.variables.createVariable(s.name, spaceCollection.id, "FLOAT");
    //     v.setValueForMode(spaceMode, parseFloat(s.value));
    // });

    // // ⤴️ Curves
    // const curveCollection = figma.variables.createVariableCollection(`${systemName} / Curves`);
    // const curveMode = curveCollection.addMode("Default");
    // data["curve-section"].forEach(r => {
    //     const v = figma.variables.createVariable(r.name, curveCollection.id, "FLOAT");
    //     v.setValueForMode(curveMode, parseFloat(r.value));
    // });

    // // 🔲 Icons
    // const iconCollection = figma.variables.createVariableCollection(`${systemName} / Icons`);
    // const iconMode = iconCollection.addMode("Default");
    // data["icons-section"].forEach(i => {
    //     const v = figma.variables.createVariable(i.name, iconCollection.id, "FLOAT");
    //     v.setValueForMode(iconMode, parseFloat(i.value));
    // });
};
