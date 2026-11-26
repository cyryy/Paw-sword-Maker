// Password Generator Logic
//
// Security notes:
// - Uses crypto.getRandomValues() (a CSPRNG). Math.random() is predictable and
//   must never be used for passwords or secrets.
// - Uses rejection sampling so every character is equally likely (no modulo bias).
// - Guarantees at least one character from each selected set, then shuffles
//   with a CSPRNG-driven Fisher-Yates shuffle.

const MIN_LENGTH = 8;
const MAX_LENGTH = 64;

const SETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+[]{}<>?/|",
};

document.getElementById("generate-btn").addEventListener("click", function () {
  const lengthInput = document.getElementById("length");
  let length = parseInt(lengthInput.value, 10) || 16;
  length = Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, length));
  lengthInput.value = length;

  const selected = [];
  if (document.getElementById("include-lowercase").checked) selected.push(SETS.lowercase);
  if (document.getElementById("include-uppercase").checked) selected.push(SETS.uppercase);
  if (document.getElementById("include-numbers").checked) selected.push(SETS.numbers);
  if (document.getElementById("include-symbols").checked) selected.push(SETS.symbols);

  const password = generatePassword(length, selected);
  document.getElementById("password-output").textContent =
    password || "Please select at least one option!";
});

// Uniform random integer in [0, max) using rejection sampling.
function secureRandomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

function generatePassword(length, sets) {
  if (!sets.length) return null;
  const pool = sets.join("");

  // One character from each selected set, the rest from the full pool.
  const chars = sets.map((set) => set[secureRandomInt(set.length)]);
  while (chars.length < length) {
    chars.push(pool[secureRandomInt(pool.length)]);
  }

  // Fisher-Yates shuffle so the guaranteed characters are not always first.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
