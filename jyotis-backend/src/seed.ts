import mongoose from 'mongoose';
import Service from './models/Service';
import User from './models/User';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jyotis_db";

const services = [
  {
    title: "श्राद्ध तथा पितृ सम्बन्धी सेवा",
    description: "Shraddha and Ancestral Services",
    icon: "https://cdn-icons-png.flaticon.com/512/7406/7406910.png",
    children: [
      { name: "वार्षिक श्राद्ध", description: "Annual Shraddha", price: 5100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
      { name: "सोह्र श्राद्ध", description: "Sorha Shraddha", price: 3100, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
      { name: "तर्पण सेवा", description: "Tarpan Service", price: 1100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
    ],
  },
  {
    title: "पर्व–व्रत तथा विशेष पूजाहरू",
    description: "Festivals and Special Pujas",
    icon: "https://cdn-icons-png.flaticon.com/512/2555/2555013.png",
    children: [
      { name: "एकादशी व्रत पूजा", description: "Ekadashi Vrat Puja", price: 2100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
      { name: "जनै पूर्णिमा पूजा", description: "Janai Purnima Puja", price: 1500, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
      { name: "महाशिवरात्रि", description: "Maha Shivaratri Puja", price: 5100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
      { name: "हरितालिका तीज पूजा", description: "Teej Puja", price: 3100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
    ],
  },
  {
    title: "गृह तथा व्यापार पूजा",
    description: "Home and Business Puja",
    icon: "https://cdn-icons-png.flaticon.com/512/609/609803.png",
    children: [
      { name: "वास्तु शान्ति", description: "Vastu Shanti", price: 11000, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
      { name: "गृह प्रवेश पूजा", description: "Griha Pravesh", price: 15000, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
      { name: "व्यवसाय आरम्भ पूजा", description: "Business Opening", price: 7100, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
    ],
  },
  {
    title: "संस्कार सेवा",
    description: "Sanskar Services",
    icon: "https://cdn-icons-png.flaticon.com/512/3655/3655586.png",
    children: [
      { name: "अन्नप्राशन", description: "Pasni / Rice Feeding", price: 3100, image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400" },
      { name: "नामकरण", description: "Naming Ceremony", price: 2100, image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400" },
      { name: "उपनयन / ब्रतबन्ध", description: "Bratabandha", price: 15000, image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400" },
    ],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Service.deleteMany({});
    console.log('Cleared existing services');

    await Service.insertMany(services);
    console.log('Seeded services successfully');

    await User.deleteMany({});
    console.log('Cleared existing users');

    const adminUser = new User({
      email: 'admin@jyotis.com',
      password: 'admin123', // Will be hashed by pre-save hook
      role: 'admin',
    });

    await adminUser.save();
    console.log('Seeded admin user successfully');

    mongoose.connection.close();
  } catch (error: any) {
    console.error('Error seeding database:', error.message);
    if (error.errors) {
      console.error('Validation errors:', JSON.stringify(error.errors, null, 2));
    }
    process.exit(1);
  }
};

seedDB();
