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
      {
        title: "वार्षिक श्राद्ध",
        nepaliTitle: "वार्षिक श्राद्ध",
        category: "Ancestral",
        description: "Annual Shraddha",
        price: 5100,
        image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400",
        duration: "2-3 hours",
        location: "Home/Temple",
        participants: "Family members",
        featured: true
      },
      {
        title: "सोह्र श्राद्ध",
        nepaliTitle: "सोह्र श्राद्ध",
        category: "Ancestral",
        description: "Sorha Shraddha",
        price: 3100,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400",
        duration: "3-4 hours",
        location: "Home/Temple",
        participants: "Family members",
        featured: false
      },
      {
        title: "तर्पण सेवा",
        nepaliTitle: "तर्पण सेवा",
        category: "Ancestral",
        description: "Tarpan Service",
        price: 1100,
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400",
        duration: "1 hour",
        location: "River bank/Home",
        participants: "Individual",
        featured: false
      },
    ],
  },
  {
    title: "पर्व–व्रत तथा विशेष पूजाहरू",
    description: "Festivals and Special Pujas",
    icon: "https://cdn-icons-png.flaticon.com/512/2555/2555013.png",
    children: [
      {
        title: "एकादशी व्रत पूजा",
        nepaliTitle: "एकादशी व्रत पूजा",
        category: "Festivals",
        description: "Ekadashi Vrat Puja",
        price: 2100,
        image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400",
        duration: "2 hours",
        location: "Home",
        participants: "Family",
        featured: false
      },
      {
        title: "जनै पूर्णिमा पूजा",
        nepaliTitle: "जनै पूर्णिमा पूजा",
        category: "Festivals",
        description: "Janai Purnima Puja",
        price: 1500,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400",
        duration: "1-2 hours",
        location: "Home",
        participants: "Family",
        featured: false
      },
      {
        title: "महाशिवरात्रि",
        nepaliTitle: "महाशिवरात्रि",
        category: "Festivals",
        description: "Maha Shivaratri Puja",
        price: 5100,
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400",
        duration: "3-4 hours",
        location: "Temple/Home",
        participants: "Devotees",
        featured: true
      },
      {
        title: "हरितालिका तीज पूजा",
        nepaliTitle: "हरितालिका तीज पूजा",
        category: "Festivals",
        description: "Teej Puja",
        price: 3100,
        image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400",
        duration: "3-4 hours",
        location: "Home/Temple",
        participants: "Women",
        featured: true
      },
    ],
  },
  {
    title: "गृह तथा व्यापार पूजा",
    description: "Home and Business Puja",
    icon: "https://cdn-icons-png.flaticon.com/512/609/609803.png",
    children: [
      {
        title: "वास्तु शान्ति",
        nepaliTitle: "वास्तु शान्ति",
        category: "Home",
        description: "Vastu Shanti",
        price: 11000,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400",
        duration: "3-4 hours",
        location: "Property site",
        participants: "Family/Business members",
        featured: true
      },
      {
        title: "गृह प्रवेश पूजा",
        nepaliTitle: "गृह प्रवेश पूजा",
        category: "Home",
        description: "Griha Pravesh",
        price: 15000,
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400",
        duration: "4-5 hours",
        location: "New Home",
        participants: "Family",
        featured: false
      },
      {
        title: "व्यवसाय आरम्भ पूजा",
        nepaliTitle: "व्यवसाय आरम्भ पूजा",
        category: "Business",
        description: "Business Opening",
        price: 7100,
        image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400",
        duration: "2-3 hours",
        location: "Business site",
        participants: "Business owners",
        featured: false
      },
    ],
  },
  {
    title: "संस्कार सेवा",
    description: "Sanskar Services",
    icon: "https://cdn-icons-png.flaticon.com/512/3655/3655586.png",
    children: [
      {
        title: "अन्नप्राशन",
        nepaliTitle: "अन्नप्राशन",
        category: "Sanskar",
        description: "Pasni / Rice Feeding",
        price: 3100,
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400",
        duration: "2-3 hours",
        location: "Home/Banquet",
        participants: "Family & Guests",
        featured: false
      },
      {
        title: "नामकरण",
        nepaliTitle: "नामकरण",
        category: "Sanskar",
        description: "Naming Ceremony",
        price: 2100,
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400",
        duration: "1-2 hours",
        location: "Home",
        participants: "Family",
        featured: false
      },
      {
        title: "उपनयन / ब्रतबन्ध",
        nepaliTitle: "उपनयन / ब्रतबन्ध",
        category: "Sanskar",
        description: "Bratabandha",
        price: 15000,
        image: "https://images.unsplash.com/photo-1604608672516-f1b9b1b1b1b1?w=400",
        duration: "Full day",
        location: "Home/Temple",
        participants: "Family & Guests",
        featured: true
      },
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
