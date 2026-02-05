const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/liquor-store', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    image: String,
    description: String,
    inStock: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

const products = [
    // Beers
    { name: 'Kingfisher', category: 'Beer', price: 180, image: 'kingfisher1.jpg', description: 'Premium Indian Beer', inStock: true },
    { name: 'Budweiser', category: 'Beer', price: 220, image: 'budweiser1.jpg', description: 'Classic American Beer', inStock: true },
    { name: 'Heineken', category: 'Beer', price: 260, image: 'heineken.avif', description: 'Dutch Premium Beer', inStock: true },
    { name: 'Bira 91', category: 'Beer', price: 250, image: 'bira.jpeg', description: 'Indian Craft Beer', inStock: true },
    { name: 'Tuborg', category: 'Beer', price: 180, image: 'tuborg.jpeg', description: 'Premium Lager Beer', inStock: true },
    { name: 'Carlsberg', category: 'Beer', price: 230, image: 'carlsberg.jpeg', description: 'Danish Premium Beer', inStock: true },

    // Whisky
    { name: 'Royal Stag', category: 'Whisky', price: 750, image: 'royalstag.jpeg', description: 'Indian Whisky', inStock: true },
    { name: 'Blenders Pride', category: 'Whisky', price: 1200, image: 'blenders pride.jpeg', description: 'Premium Indian Whisky', inStock: true },
    { name: 'Imperial Blue Whisky', category: 'Whisky', price: 800, image: 'imperial.jpeg', description: 'Smooth Whisky', inStock: true },
    { name: 'Black Dog Reserve', category: 'Whisky', price: 4000, image: 'black dog.jpeg', description: 'Premium Reserve Whisky', inStock: true },
    { name: 'Antiquity Blue Whisky', category: 'Whisky', price: 2000, image: 'antiquity.jpg', description: 'Luxury Whisky', inStock: true },
    { name: 'Paul John Brilliance Whisky', category: 'Whisky', price: 6230, image: 'Paul John Brilliance.jpeg', description: 'Premium Indian Single Malt', inStock: true },

    // Scotch
    { name: 'Johnnie Walker Black', category: 'Scotch', price: 3200, image: 'johnnie walkar black.jpeg', description: 'Premium Scotch Whisky', inStock: true },
    { name: 'Chivas Regal', category: 'Scotch', price: 3800, image: 'chivas regal.jpeg', description: 'Luxury Blended Scotch', inStock: true },
    { name: 'The Glenwalk Scotch', category: 'Scotch', price: 1600, image: 'the glenwalk scotch.jpeg', description: 'Single Malt Scotch', inStock: true },
    { name: 'Johnnie Walker Red Label', category: 'Scotch', price: 2830, image: 'johnnie walker red label.jpeg', description: 'Iconic Blended Scotch', inStock: true },
    { name: 'Ballantine\'s', category: 'Scotch', price: 5650, image: 'Ballantine\'s.jpeg', description: 'Premium Scotch Whisky', inStock: true },
    { name: 'Teacher\'s Highland Cream', category: 'Scotch', price: 2030, image: 'Teacher\'s Highland Cream.jpeg', description: 'Blended Scotch Whisky', inStock: true },

    // Rum
    { name: 'Bacardi', category: 'Rum', price: 1500, image: 'bacardi.jpeg', description: 'White Rum', inStock: true },
    { name: 'Captain Morgan', category: 'Rum', price: 1800, image: 'captain morgan.jpeg', description: 'Spiced Rum', inStock: true },
    { name: 'Old Monk', category: 'Rum', price: 900, image: 'old monk.jpeg', description: 'Dark Rum', inStock: true },
    { name: 'Malibu', category: 'Rum', price: 1600, image: 'malibu.jpeg', description: 'Coconut Rum', inStock: true },
    { name: 'Ronrico', category: 'Rum', price: 1400, image: 'ronrico.jpeg', description: 'Light Rum', inStock: true },
    { name: 'Havana Club', category: 'Rum', price: 2000, image: 'havana club.jpeg', description: 'Cuban Rum', inStock: true }
];

const seedDatabase = async () => {
    try {
        await Product.deleteMany({});
        await Product.insertMany(products);
        console.log('Database seeded successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
