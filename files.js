import { writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const FILE_PATH = "users.json";

// Nuevo usuario a agregar
const nuevoUsuario = {
  nombre: "Janja Garnbret",
  email: "janja@climb.ing"
};

async function agregarUsuario() {
  let usuarios = [];

  // 🔒 Seguridad: verificar si el archivo existe
  if (existsSync(FILE_PATH)) {
    try {
      const data = await readFile(FILE_PATH, "utf-8");
      usuarios = JSON.parse(data);
    } catch (error) {
      console.error("Error al leer el archivo:", error);
      return;
    }
  }

  // ➕ Añadir (no borrar)
  usuarios.push(nuevoUsuario);

  // 💾 Guardar lista completa
  try {
    await writeFile(FILE_PATH, JSON.stringify(usuarios, null, 2));
    console.log("Usuario agregado correctamente ✅");
  } catch (error) {
    console.error("Error al guardar el archivo:", error);
  }
}

// Ejecutar función
agregarUsuario();
