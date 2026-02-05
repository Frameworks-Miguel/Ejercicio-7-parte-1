
import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const PORT = 3000;
const USERS_FILE = "usuarios.json";
const LOG_FILE = "access.log";

const server = createServer(async (req, res) => {

  /* LOGGER (no bloqueante) */
  const fecha = new Date().toISOString().split("T")[0];
  const log = `[${fecha}] Alguien visitó ${req.url}\n`;

  try {
    await appendFile(LOG_FILE, log);
  } catch (error) {
    console.error("Error al escribir el log:", error);
  }

  /*  DIFERENCIAR RUTAS Y MÉTODOS */
  if (req.url === "/users" && req.method === "GET") {
    try {
      const data = await readFile(USERS_FILE, "utf-8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    } catch (error) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error al leer usuarios");
    }

  } else if (req.url === "/users" && req.method === "POST") {
    res.writeHead(405, { "Content-Type": "text/plain" });
    res.end("Todavía no aceptamos datos, solo lectura");

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Ruta no encontrada");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor Pro en el puerto ${PORT}`);
});
