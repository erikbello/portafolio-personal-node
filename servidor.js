// Importa el módulo HTTP de Node.js, permite crear servidores web
const http = require('http');

// Importa el módulo File System, sirve para leer archivos del disco duro
const fs = require('fs');

// Importa el módulo Path, ayuda a manejar rutas de archivos correctamente
const path = require('path');

// Define el puerto donde va a escuchar el servidor
const PORT = 3000;

// Crea el servidor HTTP
// req representa la petición del navegador
// res representa la respuesta que enviará el servidor
const server = http.createServer((req, res) => {

  // Construye la ruta completa del archivo solicitado
  // __dirname indica la carpeta donde está este archivo
  // 'public' es la carpeta donde están los archivos visibles
  // Si la URL es '/', carga index.html, si no, carga el archivo solicitado
  let filePath = path.join(
    __dirname,
    'public',
    req.url === '/' ? 'index.html' : req.url
  );

  // Obtiene la extensión del archivo (.html, .css, .js, etc.)
  const extname = path.extname(filePath);

  // Define el tipo de contenido por defecto como HTML
  let contentType = 'text/html';

  // Evalúa la extensión del archivo para asignar el Content-Type correcto
  switch (extname) {

    // Si el archivo es CSS, indica que es una hoja de estilos
    case '.css':
      contentType = 'text/css';
      break;

    // Si el archivo es JavaScript, indica que es código JS
    case '.js':
      contentType = 'text/javascript';
      break;

    // Si el archivo es una imagen PNG
    case '.png':
      contentType = 'image/png';
      break;

    // Si el archivo es una imagen JPG
    case '.jpg':
      contentType = 'image/jpeg';
      break;

    // Si el archivo es HTML
    case '.html':
      contentType = 'text/html';
      break;
  }

  // Lee el archivo solicitado desde el disco duro
  fs.readFile(filePath, (err, content) => {

    // Si ocurre un error (archivo no encontrado)
    if (err) {

      // Envía una respuesta HTTP con código 404 (no encontrado)
      res.writeHead(404, { 'Content-Type': 'text/html' });

      // Envía el mensaje de error al navegador
      res.end('<h1>404 - Página no encontrada</h1>');

    } else {

      // Si el archivo existe, envía código 200 (correcto)
      // junto con el tipo de contenido correspondiente
      res.writeHead(200, { 'Content-Type': contentType });

      // Envía el contenido del archivo al navegador
      res.end(content);
    }
  });

});

// Inicia el servidor y lo pone a escuchar en el puerto definido
server.listen(PORT, () => {

  // Muestra un mensaje en consola indicando que el servidor está activo
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
