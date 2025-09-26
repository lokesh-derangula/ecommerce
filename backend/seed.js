const mongoose = require('mongoose');
const Product = require('./models/Product');
const dotenv = require('dotenv');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Bluetooth noise-cancelling headphones',
    price: 129.99,
    category: 'Electronics',
    stock: 50,
    images: [
      'https://res.cloudinary.com/dh5bivbyr/image/upload/v1758430747/VILINICE-Noise-Cancelling-Headphones-Wireless-Bluetooth-Over-Ear-Headphones-with-Microphone-Black-Q8_b994b99c-835f-42fc-8094-9f6be0f9273b.be59955399cdbd1c25011d4a4251ba9b_ligpwt.jpg',
      'https://res.cloudinary.com/dh5bivbyr/image/upload/v1758430811/EAH-A800_NonTextCarousels_01_2000x2000_aa2eef2b-7bd7-4800-936b-100d796ceb13_1800x_ry4uou.jpg'
    ]
  },
  {
    name: 'Gaming Mouse',
    description: 'RGB ergonomic mouse with 7 buttons',
    price: 59.99,
    category: 'Accessories',
    stock: 100,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758430858/61hzuoXwjqL_jm9npn.jpg']
  },
  {
    name: 'Black Shirt',
    description: 'cotton blended shirt',
    price: 20.99,
    category: 'clothing',
    stock: 50,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758430057/download_xg1ftc.jpg']
  },
  {
    name: '3 shirt combo',
    description: 'Multi colour shirts',
    price: 49.99,
    category: 'clothing',
    stock: 10,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758431414/39_ff37ecf6-e909-4be2-b26a-0c41e1f81337_ywxlqt.png']
  },
  {
    name: 'shoes',
    description: 'Branded White sneakers',
    price: 36.69,
    category: 'Foot wear',
    stock: 10,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758431437/il_570xN.5975306566_m2ea_h2yubf.jpg']
  },
  {
    name: 'Sun Glasses',
    description: 'Sun light Resistant',
    price: 25.00,
    category: 'Eye wear',
    stock: 30,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758560845/Dusk-Blackframewithdarktint_polarizedlenses_969c55e5-54b3-44bc-ad49-3c0eac2e49f5_1100x_r30w3s.jpg']
  },
  {
    name: 'I Phone 16 Pro',
    description: 'colour : Blue \nRAM: 128GB',
    price: 499.99,
    category: 'Mobile',
    stock: 70,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758560788/Apple-iPhone-16-Pro-hero-geo-240909-lp.jpg.news_app_ed_fm4nvc.jpg']
  },
  {
    name: 'Denim',
    description: 'Trendy denim for men',
    price: 39.99,
    category: 'clothing',
    stock: 10,
    images: ['https://res.cloudinary.com/dh5bivbyr/image/upload/v1758560816/KIC_131-3206-0029-278_prod1_xgo0mb.jpg']
  }
];

(async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Products seeded');
  process.exit();
})();
