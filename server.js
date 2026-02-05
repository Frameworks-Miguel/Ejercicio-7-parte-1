// backend/simpleweb.js
import { createServer } from "node:http";


// Crea un servidor HTTP simple
const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hola a todos \n");
});


// Define el puerto donde el servidor escuchará
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Ejecutando servidor en  http://localhost:${PORT}/`);
});
