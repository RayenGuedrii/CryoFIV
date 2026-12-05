const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');

// ====== Emplacement de la base de donnees Excel locale ======
// La base est stockee dans le dossier de donnees utilisateur (persistant entre les sessions).
// Ex Windows: C:\Users\<vous>\AppData\Roaming\Sperm Cryo Management\database.xlsx
let DB_PATH = '';

function getDbPath() {
  if (!DB_PATH) {
    DB_PATH = path.join(app.getPath('userData'), 'database.xlsx');
  }
  return DB_PATH;
}

// ====== Lecture de la base ======
function readDatabase() {
  const file = getDbPath();
  if (!fs.existsSync(file)) {
    return { data: [], movements: [] };
  }
  try {
    const wb = XLSX.readFile(file);

    const dataSheet = wb.Sheets['Donnees'];
    const data = dataSheet ? XLSX.utils.sheet_to_json(dataSheet, { defval: '' }) : [];

    const movSheet = wb.Sheets['Mouvements'];
    const movements = movSheet ? XLSX.utils.sheet_to_json(movSheet, { defval: '' }) : [];

    return { data, movements };
  } catch (e) {
    console.error('Erreur lecture base:', e);
    return { data: [], movements: [] };
  }
}

// ====== Ecriture de la base (sauvegarde auto a chaque modif) ======
function writeDatabase(payload) {
  const file = getDbPath();
  try {
    const wb = XLSX.utils.book_new();

    const data = Array.isArray(payload.data) ? payload.data : [];
    const movements = Array.isArray(payload.movements) ? payload.movements : [];

    const wsData = XLSX.utils.json_to_sheet(data.length ? data : [{}]);
    XLSX.utils.book_append_sheet(wb, wsData, 'Donnees');

    const wsMov = XLSX.utils.json_to_sheet(movements.length ? movements : [{}]);
    XLSX.utils.book_append_sheet(wb, wsMov, 'Mouvements');

    XLSX.writeFile(wb, file);
    return { ok: true, path: file };
  } catch (e) {
    console.error('Erreur ecriture base:', e);
    return { ok: false, error: e.message };
  }
}

// ====== IPC : exposes au renderer via preload.js ======
ipcMain.handle('db:read', () => readDatabase());
ipcMain.handle('db:write', (event, payload) => writeDatabase(payload));
ipcMain.handle('db:path', () => getDbPath());

// Import d'un fichier Excel externe choisi par l'utilisateur
ipcMain.handle('db:importFile', async () => {
  const res = await dialog.showOpenDialog({
    title: 'Importer un fichier Excel',
    filters: [{ name: 'Excel', extensions: ['xlsx', 'xls'] }],
    properties: ['openFile']
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };

  const filePath = res.filePaths[0];
  const wb = XLSX.readFile(filePath);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  const fileName = path.basename(filePath);
  return { canceled: false, rows, fileName };
});

// Export de la base courante vers un emplacement choisi
ipcMain.handle('db:exportFile', async (event, aoa) => {
  const res = await dialog.showSaveDialog({
    title: 'Exporter en Excel',
    defaultPath: `export_cryo_${new Date().toISOString().slice(0, 10)}.xlsx`,
    filters: [{ name: 'Excel', extensions: ['xlsx'] }]
  });
  if (res.canceled || !res.filePath) return { canceled: true };

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Donnees');
  XLSX.writeFile(wb, res.filePath);
  return { canceled: false, path: res.filePath };
});

// ====== Fenetre ======
function createWindow() {
  const win = new BrowserWindow({
    width: 1480,
    height: 920,
    minWidth: 1100,
    minHeight: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
