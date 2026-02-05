const os = require('os');
const { execSync } = require('child_process');

console.log("Información del sistema:");
console.log("Sistema operativo:", os.type(), os.platform(), os.release());
console.log("Arquitectura:", os.arch());
console.log("CPU:", os.cpus()[0].model);
console.log("Número de núcleos:", os.cpus().length);
console.log("Memoria total (GB):", (os.totalmem() / (1024 ** 3)).toFixed(2));
console.log("Memoria libre (GB):", (os.freemem() / (1024 ** 3)).toFixed(2));
console.log("Tiempo activo (horas):", (os.uptime() / 3600).toFixed(2));

console.log("\nInformación del disco duro:");
try {
  if (os.platform() === 'win32') {
    const disco = execSync(
      'powershell -command "Get-PSDrive -PSProvider FileSystem"',
      { encoding: 'utf8' }
    );
    console.log(disco);
  } else {
    const disco = execSync('df -h /', { encoding: 'utf8' });
    console.log(disco);
  }
} catch (error) {
  console.log("No se pudo obtener información del disco duro.");
}
