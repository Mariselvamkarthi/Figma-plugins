import * as React from "react";
import { createRoot } from "react-dom/client";

const App = () => {
  const [componentName, setComponentName] = React.useState("Button");
  const [defaultColor, setDefaultColor] = React.useState("#3B82F6"); // blue
  const [hoverColor, setHoverColor] = React.useState("#60A5FA");
  const [pressedColor, setPressedColor] = React.useState("#2563EB");
  const [disabledColor, setDisabledColor] = React.useState("#9CA3AF");

  const handleCreate = () => {
    parent.postMessage(
      {
        pluginMessage: {
          type: "create-states",
          componentName,
          colors: [
            hexToRgb(defaultColor),
            hexToRgb(hoverColor),
            hexToRgb(pressedColor),
            hexToRgb(disabledColor)
          ]
        }
      },
      "*"
    );
  };

  return (
    <div className="p-4 font-inter space-y-4 w-72">
      <h2 className="text-lg font-semibold">State Generator</h2>
      <input
        className="w-full border rounded px-2 py-1"
        value={componentName}
        onChange={(e) => setComponentName(e.target.value)}
        placeholder="Component name"
      />

      <div className="space-y-2">
        <label className="block text-sm">Default</label>
        <input type="color" value={defaultColor} onChange={e => setDefaultColor(e.target.value)} />
        <label className="block text-sm">Hover</label>
        <input type="color" value={hoverColor} onChange={e => setHoverColor(e.target.value)} />
        <label className="block text-sm">Pressed</label>
        <input type="color" value={pressedColor} onChange={e => setPressedColor(e.target.value)} />
        <label className="block text-sm">Disabled</label>
        <input type="color" value={disabledColor} onChange={e => setDisabledColor(e.target.value)} />
      </div>

      <button
        onClick={handleCreate}
        className="bg-blue-500 text-white px-3 py-1 rounded-lg w-full hover:bg-blue-600"
      >
        Create States
      </button>
    </div>
  );
};

function hexToRgb(hex: string) {
  const bigint = parseInt(hex.replace("#", ""), 16);
  return {
    r: ((bigint >> 16) & 255) / 255,
    g: ((bigint >> 8) & 255) / 255,
    b: (bigint & 255) / 255
  };
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
