# Paw-sword Maker 🐾🔑

A cute password generator inspired by Hello Kitty, built so the passwords are actually secure.

## Features
- Passwords from 8 to 64 characters, with options for lowercase, uppercase, numbers and symbols
- At least one character from every set you select
- Runs entirely in your browser: nothing is sent or stored

## 🔐 Security design
| Decision | Why |
|---|---|
| `crypto.getRandomValues()` instead of `Math.random()` | `Math.random()` is not cryptographically secure. Its output can be predicted, so it must never be used for secrets. The first version of this project used it, and this is the fix. |
| Rejection sampling instead of `random % n` | A plain modulo makes some characters slightly more likely than others (modulo bias). |
| CSPRNG-driven Fisher–Yates shuffle | The guaranteed characters from each set end up in random positions, not always at the start. |
| 16-character default, minimum 8 | A 16-character password using all four sets has about 104 bits of entropy. |

## 🛠 How to use
1. Open `index.html` in a browser.
2. Pick a length and the character sets you want.
3. Click **✨ Generate Password ✨**.

Made with 💕 by Cyrine.
