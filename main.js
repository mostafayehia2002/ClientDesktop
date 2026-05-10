import { app, BrowserWindow } from 'electron';
import { networkInterfaces } from 'os';

function getLocalIP() {
    const nets = networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }  
    return '127.0.0.1'; 
}
function createWindow() {
    const ip = getLocalIP();
    const url = `http://${ip}:8000/admin`;
    
    console.log('Connecting to:', url);
    
    const win = new BrowserWindow({
        width: 1400,
        height: 900,
        autoHideMenuBar: true,
    });

    win.loadURL(url);
    win.maximize();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});