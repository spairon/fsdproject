// seed.js
// This script inserts realistic demo students, gigs, requirements, proposals, completed orders,
// and reviews into your local MongoDB "CampusGigs" database so you can explore and test right away.
// Run it anytime using: npm run seed (from the backend folder).

const path = require('path');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const User = require('./models/User');
const Gig = require('./models/Gig');
const Requirement = require('./models/Requirement');
const Proposal = require('./models/Proposal');
const Order = require('./models/Order');
const Review = require('./models/Review');

dotenv.config({ path: path.join(__dirname, '.env') });

const seedDatabase = async () => {
  const connected = await connectDB();
  if (!connected) {
    console.error('Cannot seed database because MongoDB is not connected.');
    process.exit(1);
  }

  try {
    // Clear existing demo collections so running "npm run seed" stays clean and repeatable
    await Promise.all([
      User.deleteMany({}),
      Gig.deleteMany({}),
      Requirement.deleteMany({}),
      Proposal.deleteMany({}),
      Order.deleteMany({}),
      Review.deleteMany({}),
    ]);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 1. Create 5 demo students with varied colleges, departments, and skills
    const demoStudents = await User.insertMany([
      {
        name: 'Aarav Sharma',
        email: 'aarav@campus.edu',
        password: hashedPassword,
        college: 'National Institute of Technology',
        department: 'Computer Science',
        year: '3rd Year',
        bio: 'Full-stack MERN student developer helping clubs and classmates build clean websites and React apps.',
        skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'HTML & CSS'],
      },
      {
        name: 'Priya Nair',
        email: 'priya@campus.edu',
        password: hashedPassword,
        college: 'National Institute of Technology',
        department: 'Visual Communication',
        year: '2nd Year',
        bio: 'Creative designer crafting college fest logos, event posters, and clean Figma UI mockups.',
        skills: ['Figma', 'Canva', 'Logo Design', 'UI/UX', 'Poster Design'],
      },
      {
        name: 'Rohan Verma',
        email: 'rohan@campus.edu',
        password: hashedPassword,
        college: 'City Engineering College',
        department: 'Information Technology',
        year: '4th Year',
        bio: 'Video editor and motion designer for college reels, cultural fests, and YouTube intros.',
        skills: ['Video Editing', 'Premiere Pro', 'Reels', 'After Effects'],
      },
      {
        name: 'Sneha Kulkarni',
        email: 'sneha@campus.edu',
        password: hashedPassword,
        college: 'City Engineering College',
        department: 'Electronics & Communication',
        year: '3rd Year',
        bio: 'I organize seminar slides, technical documentation, and Python lab assignment tutoring.',
        skills: ['Python', 'PowerPoint', 'Technical Writing', 'Tutoring'],
      },
      {
        name: 'Kabir Mehta',
        email: 'kabir@campus.edu',
        password: hashedPassword,
        college: 'St. Xavier Institute',
        department: 'BBA Marketing',
        year: '2nd Year',
        bio: 'Campus event organizer & content writer looking for designers and web developers for fest events.',
        skills: ['Content Writing', 'Social Media', 'Copywriting', 'Event Pitch'],
      },
    ]);

    const [aarav, priya, rohan, sneha, kabir] = demoStudents;

    // 2. Create demo Gigs
    const demoGigs = await Gig.insertMany([
      {
        title: 'Responsive College Club Website in React',
        description:
          'I will build a clean, mobile-friendly landing page or event registration site for your student club or hackathon using React and CSS.',
        category: 'Web Development',
        price: 600,
        deliveryDays: 4,
        skills: ['React', 'HTML & CSS', 'JavaScript'],
        freelancer: aarav._id,
      },
      {
        title: 'Modern Club Logo & Event Poster Pack',
        description:
          'Get 2 original logo concepts plus an Instagram-ready event announcement poster designed in Figma and Canva.',
        category: 'Graphic Design',
        price: 350,
        deliveryDays: 2,
        skills: ['Figma', 'Logo Design', 'Canva'],
        freelancer: priya._id,
      },
      {
        title: 'Campus Fest Aftermovie & Reels Editing',
        description:
          'Fast-paced 60-second Instagram Reel or fest promo video with beat-synced cuts, captions, and color grading.',
        category: 'Video Editing',
        price: 450,
        deliveryDays: 3,
        skills: ['Video Editing', 'Premiere Pro', 'Reels'],
        freelancer: rohan._id,
      },
      {
        title: 'Clean Seminar PPT & Project Report Formatting',
        description:
          'I will turn your rough notes into a polished 15-slide PowerPoint presentation with clean diagrams and consistent fonts.',
        category: 'Presentation & Notes',
        price: 250,
        deliveryDays: 2,
        skills: ['PowerPoint', 'Technical Writing'],
        freelancer: sneha._id,
      },
      {
        title: '1-on-1 Python & Data Structures Help',
        description:
          'Stuck on a Python lab or DSA concept? I will walk through your code step-by-step and help you understand how it works.',
        category: 'Tutoring & Coding Help',
        price: 200,
        deliveryDays: 1,
        skills: ['Python', 'Tutoring'],
        freelancer: sneha._id,
      },
      {
        title: 'SEO Blog Posts & Fest Sponsor Pitch Deck Copy',
        description:
          'Clear, persuasive copywriting for student startup websites, club newsletters, and sponsorship proposals.',
        category: 'Content Writing',
        price: 300,
        deliveryDays: 2,
        skills: ['Content Writing', 'Copywriting'],
        freelancer: kabir._id,
      },
    ]);

    // 3. Create demo Open Requirements posted by clients
    await Requirement.insertMany([
      {
        title: 'Need a TechFest 2026 Registration Page',
        description:
          'Our coding club needs a clean single-page event website with schedule, speaker cards, and FAQ section.',
        category: 'Web Development',
        budget: 700,
        deadlineDays: 5,
        skills: ['React', 'HTML & CSS'],
        status: 'open',
        client: kabir._id,
      },
      {
        title: 'Looking for Canva/Figma Designer for Workshop Flyers',
        description:
          'Need 3 matching Instagram square flyers for our upcoming Robotics Bootcamp.',
        category: 'Graphic Design',
        budget: 400,
        deadlineDays: 2,
        skills: ['Figma', 'Canva', 'Poster Design'],
        status: 'open',
        client: aarav._id,
      },
      {
        title: 'Need 45-Second Promo Reel for Music Society Auditions',
        description:
          'We have raw phone clips from last semester—need someone to edit them into an energetic audition teaser.',
        category: 'Video Editing',
        budget: 500,
        deadlineDays: 3,
        skills: ['Video Editing', 'Reels'],
        status: 'open',
        client: priya._id,
      },
    ]);

    // 4. Create a completed sample Order & Review so student profiles display real ratings
    const completedOrder = await Order.create({
      title: demoGigs[1].title,
      description: demoGigs[1].description,
      orderType: 'gig',
      gig: demoGigs[1]._id,
      client: kabir._id,
      freelancer: priya._id,
      price: 350,
      status: 'completed',
      submissionNote: 'Uploaded high-res PNG, SVG logo files, and editable Canva poster link.',
      submissionLink: 'https://campusgigs.demo/deliverables/club-logo',
    });

    await Review.create({
      order: completedOrder._id,
      reviewer: kabir._id,
      reviewee: priya._id,
      rating: 5,
      comment: 'Super fast delivery and our marketing club loved the poster style!',
    });

    const completedDevOrder = await Order.create({
      title: demoGigs[0].title,
      description: demoGigs[0].description,
      orderType: 'gig',
      gig: demoGigs[0]._id,
      client: priya._id,
      freelancer: aarav._id,
      price: 600,
      status: 'completed',
      submissionNote: 'Built responsive React site with clean mobile layout.',
      submissionLink: 'https://campusgigs.demo/deliverables/club-site',
    });

    await Review.create({
      order: completedDevOrder._id,
      reviewer: priya._id,
      reviewee: aarav._id,
      rating: 5,
      comment: 'Very clean code and easy to work with on campus.',
    });

    console.log('Seeded CampusGigs local MongoDB successfully!');
    console.log('Demo student accounts (all use password: password123):');
    demoStudents.forEach((student) => {
      console.log(` - ${student.name} (${student.email}) | Skills: ${student.skills.join(', ')}`);
    });
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
