const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://Liezel:RkYFk_XD3KM3%2EDPqa@liezel.sncgkfc.mongodb.net/mydb?appName=Liezel";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    // Ping to confirm connection
    await client.db("mydb").command({ ping: 1 });
    console.log("✅ Connected to MongoDB Atlas successfully!");
  } catch (err) {
    console.error("❌ Connection failed:", err);
  } finally {
    await client.close();
  }
}

run();
