
const { app, BrowserWindow } = require('electron');
const path = require('path');

// Detectar si estamos en desarrollo o producción
const isDev = !app.isPackaged;

function createWindow() {
  // Configuración de la ventana principal
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    title: "PosGo! Punto de Venta",
    // icon: path.join(__dirname, '../public/icon.ico'), // Descomentar cuando tengas un icono
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false // Permite cargar recursos locales
    },
    autoHideMenuBar: true, // Ocultar barra de menú nativa de Windows
    backgroundColor: '#f8fafc'
  });

  // Maximizar por defecto para experiencia POS
  win.maximize();

  if (isDev) {
    // En modo desarrollo, conectar a Vite (puerto estándar 5173)
    win.loadURL('http://localhost:5173');
    // win.webContents.openDevTools(); // Descomentar para depurar
  } else {
    // En producción (exe), cargar el archivo HTML compilado
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

// Inicialización
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
