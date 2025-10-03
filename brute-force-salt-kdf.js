const crypto = require("crypto");

const target = "b20f8b0405b88e2b0b50eb3356d34ba7";

function md5(s) {
	return crypto.createHash("md5").update(s, "utf8").digest("hex");
}

function computeFinalHash(salt, pin) {
	const h0 = String(salt) + pin;
	const h1 = md5(h0);
	const h2 = md5(h1);
	const h3 = md5(h2);
	return h3;
}

function* uniqueCharGenerator() {
	const baseChars = [
		..."0123456789",
		..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
		..."abcdefghijklmnopqrstuvwxyz",
	];
	for (const c of baseChars) {
		yield c;
	}
	for (let code = 32; code <= 126; code++) {
		const char = String.fromCharCode(code);
		if (!baseChars.includes(char)) {
			yield char;
		}
	}
}

const gen = uniqueCharGenerator();

for (let saltCount = 0; saltCount < 95; saltCount++) {
  const s = String(gen.next().value);
	for (let i = 0; i <= 999999; i++) {
		const pin = String(i).padStart(6, "0");
		if (computeFinalHash(s, pin) === target) {
			console.log(`Pin ditemukan: pin=${pin} salt=${s}`);
			process.exit(0);
		}
	}
}

console.log("No match found.");
process.exit(1);