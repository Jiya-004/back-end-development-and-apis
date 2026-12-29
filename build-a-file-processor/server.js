const fs = require("fs");
console.log(fs);

// const data = fs.readFileSync("assets/poem.txt");
// console.log(data); 

fs.readFile("assets/poem.txt",{encoding: "utf8"},(err,data) => {
    console.log(data);
})

const fsPromise = require("fs/promises");

async function main() {
    const data = await fsPromise.readFile("assets/poem.txt",{
        encoding: "utf8",
    });
    console.log(data);
    
}
main();

fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");
fs.appendFileSync("assets/output.txt", "\nSecond line");

const exists = fs.existsSync("assets/output.txt");
console.log(exists);


const entries = fs.readdirSync("assets");
console.log(entries);

const buf = Buffer.from("Hello, Node!");
console.log(buf);

console.log(buf.toString('hex'));
console.log(buf.toString('base64'));
const buff = Buffer.alloc(8, 0xff);
console.log(buff);

const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");
console.log(decoded);

const crypto = require("crypto");
const hash = crypto.createHash("sha256").update("freeCodeCamp!'").digest("hex");
console.log(hash);

const random = crypto.randomBytes(16).toString("hex");
console.log(random);

const id = crypto.randomUUID();
console.log(id);

const os = require("os");
console.log(os.platform()); // e.g. linux
console.log(os.arch());     // e.g. x64
console.log(os.hostname());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.uptime());
console.log(os.cpus().length);


const path = require("path");
const fullPath = path.join(__dirname, "assets", "poem.txt");
console.log(fullPath);

console.log(path.basename(fullPath));
console.log(path.dirname(fullPath));
console.log(path.extname(fullPath));
