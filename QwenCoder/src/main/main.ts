import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'path';
import { VideoProcessor } from './video-processor';

let mainWindow: BrowserWindow | null = null;
const videoProcessor = new VideoProcessor();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#0d0d0d',
    show: false,
    frame: true,
    titleBarStyle: 'default',
  });

  // Enable zoom shortcuts natively
  mainWindow.webContents.setZoomLevel(0);

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers for Video Processing
ipcMain.handle('select-video-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile'],
    filters: [
      { name: 'Video Files', extensions: ['mp4', 'avi', 'mov', 'mkv', 'webm'] },
    ],
  });
  
  if (!result.canceled && result.filePaths.length > 0) {
    return result.filePaths[0];
  }
  return null;
});

ipcMain.handle('select-output-path', async (_, defaultPath: string) => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    defaultPath,
    filters: [{ name: 'WebM Files', extensions: ['webm'] }],
  });
  
  if (!result.canceled && result.filePath) {
    return result.filePath;
  }
  return null;
});

ipcMain.handle('encode-video', async (_, config: any) => {
  try {
    const result = await videoProcessor.encode(config);
    return { success: true, ...result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-video-metadata', async (_, filePath: string) => {
  try {
    const metadata = await videoProcessor.getMetadata(filePath);
    return { success: true, ...metadata };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('cancel-encoding', async () => {
  videoProcessor.cancel();
  return { success: true };
});

// Zoom control handlers
ipcMain.handle('set-zoom-level', (_, level: number) => {
  if (mainWindow) {
    mainWindow.webContents.setZoomLevel(level);
  }
});

ipcMain.handle('get-zoom-level', () => {
  return mainWindow?.webContents.getZoomLevel() || 0;
});
