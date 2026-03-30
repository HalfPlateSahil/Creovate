const fetch = require('node-fetch'); // Use for local fast tests if available
const url = "https://api.freepik.com/v1/ai/image-change-camera";
const testBody = { image: { base64: "iVBORw0KGgo" }, zoom: 5 };
fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-freepik-api-key": "INVALID" },
    body: JSON.stringify(testBody)
}).then(r => r.json()).then(r => console.log("Camera test output:", r));
