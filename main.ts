const fs = require("fs"); // swap ASCII case byte-wise, preserving all else
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) data[i] = c ^ 32;
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
