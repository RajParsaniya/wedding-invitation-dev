// Usage: npm run link -- "Mansukhbhai Parsaniya" https://www.somedomain.com
// Prints the personal invitation links for a guest name (Base64, UTF-8 and URL safe).
const [name, site = "https://www.somedomain.com"] = process.argv.slice(2);

if (!name) {
	console.log('Usage: npm run link -- "Guest Name" https://www.yoursite.com');
	process.exit(1);
}

const code = Buffer.from(name, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const base = site.replace(/\/+$/, "");

console.log(`Name   : ${name}`);
console.log(`Base64 : ${code}`);
console.log(`Link   : ${base}/?to=${code}`);
