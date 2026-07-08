const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoUri = process.env.MONGODB_URI;

console.log('Connecting to MongoDB...');
mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB connected successfully!');
    seedInitialData();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// College Schema Definition - set strict: false to query all existing DB fields
const collegeSchema = new mongoose.Schema({}, { strict: false, collection: 'colleges' });
collegeSchema.index({ id: 1 });
collegeSchema.index({ _id: 1 });

const College = mongoose.model('College', collegeSchema);

// Helper function to safely map user's pre-existing MongoDB fields to frontend expected fields
function mapCollege(c) {
  if (!c) return null;
  const doc = c.toObject ? c.toObject() : c;
  
  // Parse college name from slug (e.g. indira-college-of-engineering-8 -> Indira College Of Engineering)
  let parsedName = doc.name;
  if (!parsedName && doc.slug) {
    const cleanSlug = doc.slug.replace(/-\d+$/, ''); // Remove trailing id suffixes
    parsedName = cleanSlug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
  if (!parsedName) parsedName = 'Unnamed College';

  // Parse location (format clean commas)
  let parsedLocation = doc.location;
  if (!parsedLocation) {
    parsedLocation = doc.registeredSortAddress || doc.campusSortAddress || 'Location not specified';
  }
  parsedLocation = String(parsedLocation).replace(/\s*,\s*/g, ', ').trim();

  // Parse logo image (prefix with production domain if relative path)
  let parsedLogo = doc.logo;
  if (!parsedLogo && doc.logoimage) {
    parsedLogo = doc.logoimage.startsWith('http') 
      ? doc.logoimage 
      : `https://admissionx.com${doc.logoimage}`;
  }
  if (!parsedLogo) {
    parsedLogo = 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/IIT_Delhi_Pin_Logo.svg/180px-IIT_Delhi_Pin_Logo.svg.png';
  }

  return {
    id: String(doc.id || doc._id),
    name: parsedName,
    location: parsedLocation,
    rating: String(doc.rating || '4.5'),
    reviewsCount: String(doc.totalRatingUser || doc.reviewsCount || '10+'),
    fees: doc.fees || '₹ 1.8L',
    placement: doc.placement || '85%',
    image: doc.bannerimage || doc.image || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80',
    logo: parsedLogo,
    email: doc.email || 'admissions@university.edu.in',
    phone: doc.phone || '+91-11-49000000',
    courses: doc.courses || ["B.Tech Computer Science", "BBA", "BCA"],
    established: doc.established || '2000',
    type: doc.type || 'Private',
    students: doc.students || '10,000+',
    desc: doc.desc || `${parsedName} is a top tier educational institution located in ${parsedLocation}.`
  };
}

// Initial Mock Colleges for Auto-Seeding
const initialColleges = [
  {
    id: '1',
    name: 'IIT Delhi',
    location: 'New Delhi, India',
    rating: '4.8',
    reviewsCount: '2.3K',
    fees: '₹ 2.2L',
    placement: '94%',
    image: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/IIT_Delhi_Pin_Logo.svg/180px-IIT_Delhi_Pin_Logo.svg.png'
  },
  {
    id: '2',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    rating: '4.7',
    reviewsCount: '1.6K',
    fees: '₹ 4.5L',
    placement: '92%',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/BITS_Pilani-Logo.svg/180px-BITS_Pilani-Logo.svg.png'
  },
  {
    id: '3',
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    rating: '4.6',
    reviewsCount: '2.1K',
    fees: '₹ 3.2L',
    placement: '90%',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Vellore_Institute_of_Technology_logo_2017.svg/180px-Vellore_Institute_of_Technology_logo_2017.svg.png'
  },
  {
    id: '4',
    name: 'Amity University',
    location: 'Noida, Uttar Pradesh',
    rating: '4.4',
    reviewsCount: '980',
    fees: '₹ 3.8L',
    placement: '88%',
    image: 'https://images.unsplash.com/photo-1605902811132-2d473517f9ab?w=500&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Amity_University_logo.png/180px-Amity_University_logo.png'
  },
  {
    id: '5',
    name: 'Christ University',
    location: 'Bangalore, India',
    rating: '4.5',
    reviewsCount: '1.2K',
    fees: '₹ 2.8L',
    placement: '89%',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=300&q=80',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fd/IIT_Delhi_Pin_Logo.svg/180px-IIT_Delhi_Pin_Logo.svg.png'
  }
];

// Helper to seed initial data if the database is empty
async function seedInitialData() {
  try {
    const count = await College.countDocuments();
    if (count === 0) {
      console.log('Seeding initial college documents into MongoDB...');
      await College.insertMany(initialColleges);
      console.log('Seeding completed successfully!');
    } else {
      console.log(`Database already has ${count} college entries. Skipping seed.`);
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

// REST Routes

// GET: Fetch all colleges with search filtering and count limiting (removes load delay)
app.get('/api/colleges', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || '';
    const ids = req.query.ids || '';
    
    let query = {};
    
    // Batch query support
    if (ids) {
      const idArray = ids.split(',').filter(Boolean);
      const queryConditions = [
        { id: { $in: idArray } }
      ];
      
      const objectIds = idArray
        .filter(id => mongoose.isValidObjectId(id))
        .map(id => new mongoose.Types.ObjectId(id));
        
      if (objectIds.length > 0) {
        queryConditions.push({ _id: { $in: objectIds } });
      }
      
      query.$or = queryConditions;
      const colleges = await College.find(query);
      return res.status(200).json(colleges.map(mapCollege));
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { courses: { $regex: search, $options: 'i' } }
      ];
    }
    
    const colleges = await College.find(query).limit(limit);
    res.status(200).json(colleges.map(mapCollege));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET: Fetch a single college by ID
app.get('/api/colleges/:id', async (req, res) => {
  try {
    // Search by string id, numeric id, or mongoose ObjectId _id
    const queryConditions = [
      { id: req.params.id },
    ];
    
    // If it's a numeric string, query numeric id as well
    if (!isNaN(Number(req.params.id))) {
      queryConditions.push({ id: Number(req.params.id) });
    }
    
    // If it's a valid hex ObjectId, query _id using proper Types.ObjectId casting
    if (mongoose.isValidObjectId(req.params.id)) {
      queryConditions.push({ _id: new mongoose.Types.ObjectId(req.params.id) });
    }

    const college = await College.findOne({ $or: queryConditions });
    if (!college) {
      return res.status(404).json({ message: 'College not found' });
    }
    res.status(200).json(mapCollege(college));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST: Add a new college
app.post('/api/colleges', async (req, res) => {
  try {
    const newCollege = new College(req.body);
    const savedCollege = await newCollege.save();
    res.status(201).json(savedCollege);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Start Express App
app.listen(PORT, () => {
  console.log(`Express server is running on http://localhost:${PORT}`);
});
