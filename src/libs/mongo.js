const mongoose = require("mongoose");

let connection;

const getMongoConnection = async () => {
  if (!connection) {
    try {
      const Uri = "mongodb+srv://yeyemejia18_db_user:yeison123@mongoo.y4y8grz.mongodb.net/backblog?retryWrites=true&w=majority";

      connection = await mongoose.connect(Uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });

      console.log("✅ Conectado exitosamente a MongoDB Atlas");
    } catch (err) {
      console.error("❌ Error al conectar a MongoDB Atlas:", err.message);
      throw err;
    }
  }
  return connection;
};

module.exports = getMongoConnection;
