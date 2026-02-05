import { createServer } from "node:http";

// Datos de usuarios (escaladores)
const users = [
  { nombre: "Adam Ondra", email: "adam@climb.ing" },
  { nombre: "Janja Garnbret", email: "janja@climb.ing" }
];

const server = createServer((req, res) => {
  //  Ruta de inicio
  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Bienvenido al servidor!");

  //  Ruta /users
  } else if (req.url === "/users" && req.method === "GET") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(users));

  //  Manejo de error 404
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Ruta no encontrada");
  }
});

// Puerto
server.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

