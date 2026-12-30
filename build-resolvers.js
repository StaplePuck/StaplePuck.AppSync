const fs = require("fs");
const path = require("path");

const SRC = path.join(__dirname, "dist", "resolvers");
const DEST = path.join(__dirname, "appsync");

function copyResolvers() {
  if (!fs.existsSync(DEST)) fs.mkdirSync(DEST);

  fs.readdirSync(SRC, { recursive: true }).forEach(file => {
    if (file.endsWith(".js")) {
      const srcPath = path.join(SRC, file);
      const destPath = path.join(DEST, file);
      const destDir = path.dirname(destPath);

      fs.mkdirSync(destDir, { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

copyResolvers();
