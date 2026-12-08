// Те саме, що build-data.py, але для Node:  node tools/build-data.js
const fs = require("fs"), path = require("path");
const root = path.dirname(__dirname);
const b64 = (p) => fs.readFileSync(p).toString("base64");
const aud = {};
fs.readdirSync(root + "/audio").sort().filter((f) => /\.mp3$/i.test(f)).forEach((f) => (aud[f.slice(0, -4)] = b64(`${root}/audio/${f}`)));
const mime = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };
const img = {};
fs.readdirSync(root + "/images").sort().forEach((f) => {
  const e = f.split(".").pop().toLowerCase();
  if (mime[e]) img["images/" + f] = `data:${mime[e]};base64,` + b64(`${root}/images/${f}`);
});
fs.writeFileSync(root + "/js/audio-data.js", "const AUD=" + JSON.stringify(aud) + ";\n");
fs.writeFileSync(root + "/js/images-data.js", "const IMG=" + JSON.stringify(img) + ";\n");
console.log("audio:", Object.keys(aud).join(", ") || "—");
console.log("images:", Object.keys(img).join(", ") || "—");
