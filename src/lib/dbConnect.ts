import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = process.env.MONGODB_URI as string; 
const dbName = process.env.DB_NAME as string;

if (!uri) {
  throw new Error('অনুগ্রহ করে আপনার .env ফাইলে MONGODB_URI যুক্ত করুন');
}

let cachedClient: MongoClient | null = null;

const getClient = async () => {
  if (cachedClient) {
    return cachedClient;
  }

  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  });

  await client.connect();
  cachedClient = client;
  return client;
};

export const dbConnect = async (collectionName: string) => {
  const client = await getClient();
  const db = client.db(dbName);
  return db.collection(collectionName);
};

export const collections = {
  users: "users"
};