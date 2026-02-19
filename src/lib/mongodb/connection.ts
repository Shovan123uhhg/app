import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME;

if (!MONGODB_URI) {
  console.error('MONGODB_URI environment variable is not defined');
  throw new Error('Please define the MONGODB_URI environment variable');
}

if (!MONGODB_DB_NAME) {
  console.error('MONGODB_DB_NAME environment variable is not defined');
  throw new Error('Please define the MONGODB_DB_NAME environment variable');
}

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) {
    console.log('Already connected to MongoDB');
    return;
  }

  try {
    console.log('Attempting to connect to MongoDB...');
    const connection = await mongoose.connect(MONGODB_URI!, {
      dbName: MONGODB_DB_NAME!,
    });

    isConnected = true;
    console.log('Connected to MongoDB successfully');

    return connection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    console.error('Error details:', JSON.stringify(error, null, 2));
    throw error;
  }
}
