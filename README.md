# Simon Says Game 🎮

A simple **Simon Says memory game** built with **HTML, CSS, and JavaScript**.  

Test your memory by following the color sequence! The game highlights colors in a sequence, and you have to repeat the sequence by clicking the colored buttons. The sequence gets longer with each level.  

## Features
- Visibly flashing colored buttons  
- Clickable buttons (or keys 1‑4) to repeat the sequence  
- Levels increase as you progress  
- Best score saved locally between visits  
- Inputs are locked while the computer is playing back the sequence, so stray clicks can't desync the game  
- Non-blocking on-screen status message instead of a browser alert  
- Simple and responsive design, down to small phone screens  

## Bug fixes from the original version
- `index.html` was loading a `script.js` file that didn't exist — the game never ran. Fixed to load `app.js`.
- Clicking a color button was allowed at any time, including while the sequence was still flashing or before Start was pressed, which could silently desync or wrongly end the game. Buttons are now locked outside of the player's turn.
- Rapid repeat clicks on the same color didn't replay its sound (the `<audio>` element ignored `play()` if already playing). Fixed by resetting `currentTime` before each play.
- The playback loop used `setInterval`, which can drift under load. Replaced with a sequential async/await flow with consistent per-step delays.
- Game over used a blocking `alert()`. Replaced with an inline, non-blocking status message.
- Color buttons were plain `<div>`s with no keyboard access. They're now real `<button>` elements with `aria-label`s and keyboard support (keys 1‑4).

## How to Play
1. Click **Start Game** to begin.  
2. Watch the sequence of flashing colors.  
3. Repeat the sequence by clicking the colored buttons in the same order.  
4. The level increases with each correct sequence.  
5. If you make a mistake, the game ends and you can restart.  

## Tech Used
- HTML  
- CSS  
- JavaScript
