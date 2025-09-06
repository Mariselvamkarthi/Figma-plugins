figma.showUI(__html__, { width: 400, height: 400 });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'convert') {
    const selection = figma.currentPage.selection;
    if (selection.length === 0) {
      figma.notify("Select a design element.");
      figma.ui.postMessage({ type: 'result', code: "No selection found." });
      return;
    }

    const node = selection[0];

    try {
      const svgBytes = await node.exportAsync({ format: "SVG" });
      const base64SVG = Buffer.from(svgBytes).toString('base64');

      const prompt = "Convert this design to HTML/CSS code:";

      const response = await fetch("https://YOUR_QWEN2_ENDPOINT.com/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "d705741bfe271826324901cf6301826b2faabf73003baece6fcb8249424a76d4"
        },
        body: JSON.stringify({
          model: "qwen2-code",
          prompt: prompt,
          image_base64: base64SVG,
          max_tokens: 1000
        })
      });

      if (!response.ok) {
        figma.notify("API request failed.");
        figma.ui.postMessage({ type: 'result', code: "API request failed." });
        return;
      }

      const data = await response.json();
      const generatedCode = data?.choices?.[0]?.text || "No code generated.";
      figma.ui.postMessage({ type: 'result', code: generatedCode });

    } catch (err) {
      figma.notify("Error during conversion.");
      figma.ui.postMessage({ type: 'result', code: "Error: " + err.message });
    }
  }
  console.log(await response.text());
};
