const url = "https://api.freepik.com/v1/ai/image-change-camera";

async function test(payload, name) {
    const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-freepik-api-key": "INVALID" },
        body: JSON.stringify(payload)
    });
    console.log(name, await r.json());
}

test({ image: { base64: "iVBORw0KGgo=" }, rotate: 30 }, "object base64").then(() => 
test({ image: "data:image/png;base64,iVBORw0KGgo=", rotate: 30 }, "data uri string"));
