const mongoose = require("mongoose");

let connection;

const getMongoConnection = async () => {
  if (!connection) {
    try {
      // URI de conexión (sin usuario/contraseña porque usas root sin clave)
      const Uri = "mongodb://localhost:27017/backblog";

      connection = await mongoose.connect(Uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });

      console.log("✅ Conectado exitosamente a MongoDB");
    } catch (err) {
      console.error("❌ Error al conectar a MongoDB:", err);
      throw err;
    }
  }
  return connection;
};

module.exports = getMongoConnection;
