# SquareSpaceGame
Select and look for Squares on Webpages

🟩 Square Selector Game (Chrome Extension)
Turn your study-break habits into a high-score challenge! This Chrome Extension turns text selection into a game. If you highlight a piece of text that forms a specific geometric ratio to make a Square, you earn points and build a streak.

🎮 How to Play
Highlight text on any webpage by clicking and dragging.

Earn Points: Get 100 points for every successful selection.

Build Streaks: Find another "square" within 8 seconds to multiply your score!

Listen for the Ding: A sound effect plays every time you hit the target.

🚀 Installation (Developer Mode)
Since this is a custom game, you can install it manually in Chrome:

Download/Clone this repository to your local machine.

Open Google Chrome and go to chrome://extensions/.

In the top-right corner, enable Developer mode.

Click the Load unpacked button.

Select the folder containing the extension files.

Refresh any open tabs to start playing!

📂 Project Structure
manifest.json: The configuration file that tells Chrome how the extension works.

content.js: The "brain" of the game that calculates selection ratios and handles scoring.

styles.css: Defines the look of the on-screen scoreboard (HUD) and the floating "+100" animations.

win.mp3: The sound effect played upon a successful selection.
