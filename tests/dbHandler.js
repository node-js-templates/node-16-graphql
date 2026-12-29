import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import { User } from '../schema/user/index.js';
import { Realestate } from '../schema/realestate/index.js';
import { Booking } from '../schema/booking/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let mongod;

const updateDbWithRealestates = async (data) => {
  const richUser = await User.findOne({
    email: 'exampleuser@hotmail.com',
  });
  data.realestates.forEach((realestate) => {
    realestate.owner = richUser._id;
  });
  await Realestate.create(data.realestates);
  const richUsersRealestates = await Realestate.find({ owner: richUser._id });
  richUser.ownedRealestates = richUsersRealestates.map(
    (realestate) => realestate._id
  );
  await richUser.save();
};

const getUserByEmail = async (email) => await User.findOne({ email }).lean();

const getRealestateByTitle = async (title) =>
  await Realestate.findOne({ title }).lean();

const updateDbWithBookings = async (data) => {
  const testUser = await getUserByEmail('testuser@yahoo.com');
  const anotherUser = await getUserByEmail('anotheremail@gmail.com');
  data.bookings.forEach((booking) => {
    booking.user = testUser._id;
  });
  data.bookings[0].user = anotherUser._id;

  const realestateDowntown = await getRealestateByTitle(
    'Cozy Studio in Downtown'
  );
  data.bookings[0].realestate = realestateDowntown._id;
  const realestateLuxuriousHouse = await getRealestateByTitle(
    'Luxurious 3-Bedroom House'
  );
  data.bookings[1].realestate = realestateLuxuriousHouse._id;
  const realestateBungalow = await getRealestateByTitle(
    'Charming Bungalow with Garden'
  );
  data.bookings[2].realestate = realestateBungalow._id;

  await Booking.create(data.bookings);
};

const imporDefaultData = async () => {
  const data = JSON.parse(
    fs.readFileSync(`${__dirname}/test-data.json`, 'utf-8')
  );
  await User.create(data.users);
  await updateDbWithRealestates(data);
  await updateDbWithBookings(data);
};

const getBookingById = async (id) => await Booking.findById(id).lean();
const getUserById = async (id) => await User.findById(id).lean();
const getRealestateById = async (id) => await Realestate.findById(id).lean();

const getOneBooking = async () =>
  await Booking.findOne({}).populate('user').populate('realestate').lean();

const connect = async () => {
  mongod = await MongoMemoryServer.create();
  const uri = await mongod.getUri();

  await mongoose.connect(uri, {
    dbName: 'verifyGraphQLSprint',
  });

  await imporDefaultData();
};

const closeDatabase = async () => {
  if (mongod) {
    await mongod.stop();
    mongod = undefined;
  }

  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
};

const clearDatabase = async () => {
  const { collections } = mongoose.connection;

  Object.keys(collections).forEach(async (key) => {
    const collection = collections[key];
    await collection.deleteMany();
  });
};

export default {
  imporDefaultData,
  connect,
  closeDatabase,
  clearDatabase,
  getUserByEmail,
  getRealestateByTitle,
  getBookingById,
  getUserById,
  getRealestateById,
  getOneBooking,
};
