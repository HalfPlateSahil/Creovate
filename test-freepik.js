const apiKey = "test"; // I will not use a real key, I just want to see validation errors

fetch("https://api.freepik.com/v1/ai/image-upscaler", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-freepik-api-key": apiKey },
    body: JSON.stringify({ image: "base64", scale_factor: 2 })
}).then(r => r.json()).then(console.log);

fetch("https://api.freepik.com/v1/ai/image-expand", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-freepik-api-key": apiKey },
    body: JSON.stringify({ image: "base64", mode: "expand" })
}).then(r => r.json()).then(console.log);

fetch("https://api.freepik.com/v1/ai/image-relight", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-freepik-api-key": apiKey },
    body: JSON.stringify({ image: "base64", prompt: "sunlight" })
}).then(r => r.json()).then(console.log);
