// Creates the studentDB database with a students collection
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

async function main() {
  const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const db = client.db('studentDB');

    // MongoDB creates the database when its first collection is created
    const existing = await db.listCollections({ name: 'students' }).toArray();
    if (existing.length === 0) {
      await db.createCollection('students');
      console.log('Created studentDB with the students collection');
    } else {
      console.log('studentDB.students already exists');
    }

    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name).join(', '));
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error('Setup failed:', err.message);
  process.exitCode = 1;
});
