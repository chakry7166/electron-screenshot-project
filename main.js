const { app, BrowserWindow } = require('electron');
const screenshot = require('screenshot-desktop');
const path = require('path');
const fs = require('fs');

// Change the screenshot save location
const screenshotDir = "D:\\mydata";  

// Create folder if it doesn't exist
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: { nodeIntegration: true },
  });

  win.loadURL('data:text/html,<h1>Screenshot App Running...</h1>');

  takeScreenshots();
}

async function takeScreenshots() {
  for (let i = 1; i <= 5; i++) {
    try {
      const imgPath = path.join(screenshotDir, `screenshot_${i}.png`);
      const img = await screenshot({ format: 'png' });
      fs.writeFileSync(imgPath, img);
      console.log(`Saved: ${imgPath}`);
    } catch (err) {
      console.error('Error taking screenshot:', err);
    }

    if (i < 5) {
      // wait 10 seconds before next screenshot
      await new Promise((resolve) => setTimeout(resolve, 10000));
    }
  }

  console.log('All 5 screenshots taken!');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
