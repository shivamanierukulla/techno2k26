require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const Event = require('../models/Event');
const Sponsor = require('../models/Sponsor');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Admin.deleteMany({});
    await Event.deleteMany({});
    await Sponsor.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Seed Admin
    const admin = new Admin({
      name: 'TechnoVista Admin',
      email: 'admin@technovista.com',
      password: 'admin123',
      role: 'superadmin'
    });
    await admin.save();
    console.log('👤 Admin created: admin@technovista.com / admin123');

    // Seed Events
    const events = [
      {
        title: 'CodeSprint',
        planet: 'Mercury',
        description: 'An intense competitive programming contest that tests your algorithmic thinking and coding speed. Solve complex problems under time pressure and prove your coding prowess against the best minds.',
        date: '31 July 2026',
        time: '10:00 AM - 1:00 PM',
        venue: 'Computer Lab 1, Block A',
        teamSize: 'Individual',
        prizePool: '₹8,000',
        eligibility: 'All college students',
        rules: ['Individual participation only', 'Languages allowed: C, C++, Java, Python', '3 hours duration', 'Internet access prohibited', 'Use of AI tools is strictly prohibited'],
        coordinators: [{ name: 'Rahul Sharma', phone: '9876543210', email: 'rahul@vnrvjiet.in' }],
        day: 1, order: 1, isActive: true
      },
      {
        title: 'DataVerse',
        planet: 'Venus',
        description: 'Dive into the world of data analytics and visualization. Analyze real-world datasets, extract meaningful insights, and present your findings through compelling visual narratives.',
        date: '31 July 2026',
        time: '2:00 PM - 5:00 PM',
        venue: 'Seminar Hall 2, Block B',
        teamSize: '2-3 members',
        prizePool: '₹6,000',
        eligibility: 'All college students',
        rules: ['Team of 2-3 members', 'Dataset will be provided on spot', 'Tools: Python, R, Tableau, Excel', 'Presentation required', 'Plagiarism leads to disqualification'],
        coordinators: [{ name: 'Priya Patel', phone: '9876543211', email: 'priya@vnrvjiet.in' }],
        day: 1, order: 2, isActive: true
      },
      {
        title: 'AI Arena',
        planet: 'Earth',
        description: 'Build intelligent solutions using machine learning and artificial intelligence. Tackle real-world problems with AI, from NLP to computer vision, and showcase your model\'s superiority.',
        date: '31 July 2026',
        time: '10:00 AM - 5:00 PM',
        venue: 'AI Lab, Block C',
        teamSize: '2-4 members',
        prizePool: '₹10,000',
        eligibility: 'All college students',
        rules: ['Team of 2-4 members', 'Pre-trained models allowed', 'Must present working demo', 'Code must be original', 'Judging on accuracy, innovation, presentation'],
        coordinators: [{ name: 'Aditya Kumar', phone: '9876543212', email: 'aditya@vnrvjiet.in' }],
        day: 1, order: 3, isActive: true
      },
      {
        title: 'HackForge',
        planet: 'Mars',
        description: 'A 24-hour hackathon where innovation meets endurance. Build complete solutions from scratch, push your limits, and forge something extraordinary under pressure.',
        date: '31 July - 1 August 2026',
        time: '10:00 AM (Day 1) - 10:00 AM (Day 2)',
        venue: 'Main Auditorium, Block A',
        teamSize: '3-5 members',
        prizePool: '₹15,000',
        eligibility: 'All college students',
        rules: ['Team of 3-5 members', '24 hours non-stop coding', 'Any tech stack allowed', 'Working prototype required', 'Judging: Innovation, Feasibility, Impact, Demo'],
        coordinators: [{ name: 'Sai Kiran', phone: '9876543213', email: 'saikiran@vnrvjiet.in' }],
        day: 1, order: 4, isActive: true
      },
      {
        title: 'Blogathon',
        planet: 'Jupiter',
        description: 'Express your technical knowledge through the art of writing. Craft insightful, well-researched technical blogs on cutting-edge topics in data science and technology.',
        date: '1 August 2026',
        time: '10:00 AM - 1:00 PM',
        venue: 'Library Conference Room',
        teamSize: 'Individual',
        prizePool: '₹4,000',
        eligibility: 'All college students',
        rules: ['Individual participation', 'Topic will be given on spot', 'Minimum 800 words', 'Original content only', 'Plagiarism check will be performed'],
        coordinators: [{ name: 'Meghana Reddy', phone: '9876543214', email: 'meghana@vnrvjiet.in' }],
        day: 2, order: 1, isActive: true
      },
      {
        title: 'DesignX',
        planet: 'Saturn',
        description: 'Where creativity meets functionality. Design stunning UI/UX prototypes that solve real user problems. Show the world that great design is invisible yet impactful.',
        date: '1 August 2026',
        time: '2:00 PM - 5:00 PM',
        venue: 'Design Studio, Block D',
        teamSize: '1-2 members',
        prizePool: '₹5,000',
        eligibility: 'All college students',
        rules: ['Team of 1-2 members', 'Tools: Figma, Adobe XD, Sketch', 'Problem statement provided on spot', 'Interactive prototype required', 'Judging: Aesthetics, Usability, Innovation'],
        coordinators: [{ name: 'Ananya Singh', phone: '9876543215', email: 'ananya@vnrvjiet.in' }],
        day: 2, order: 2, isActive: true
      },
      {
        title: 'Quiz Nexus',
        planet: 'Uranus',
        description: 'The ultimate test of your technical knowledge across domains. From algorithms to AI, from databases to deep learning — prove you know it all in this thrilling quiz competition.',
        date: '1 August 2026',
        time: '10:00 AM - 12:00 PM',
        venue: 'Seminar Hall 1, Block A',
        teamSize: '2 members',
        prizePool: '₹4,000',
        eligibility: 'All college students',
        rules: ['Team of 2 members', 'Multiple rounds: Written, Rapid Fire, Buzzer', 'No electronic devices', 'Decision of judges is final', 'Topics: CS, DS, AI, ML, General Tech'],
        coordinators: [{ name: 'Vikram Joshi', phone: '9876543216', email: 'vikram@vnrvjiet.in' }],
        day: 2, order: 3, isActive: true
      },
      {
        title: 'Cyber Quest',
        planet: 'Neptune',
        description: 'Navigate through layers of cybersecurity challenges. From cryptography to network security, test your ethical hacking skills in this capture-the-flag style competition.',
        date: '2 August 2026',
        time: '10:00 AM - 2:00 PM',
        venue: 'Network Lab, Block C',
        teamSize: '2-3 members',
        prizePool: '₹7,000',
        eligibility: 'All college students',
        rules: ['Team of 2-3 members', 'CTF format with multiple levels', 'No attacking competition infrastructure', 'Tools provided on lab systems', 'Points based ranking'],
        coordinators: [{ name: 'Karthik Nair', phone: '9876543217', email: 'karthik@vnrvjiet.in' }],
        day: 3, order: 1, isActive: true
      },
      {
        title: 'Startup Pitch',
        planet: 'Planet X',
        description: 'Present your groundbreaking startup idea to a panel of industry experts and investors. Turn your vision into a venture with compelling pitches and innovative business models.',
        date: '2 August 2026',
        time: '2:00 PM - 5:00 PM',
        venue: 'Main Auditorium, Block A',
        teamSize: '2-4 members',
        prizePool: '₹8,000',
        eligibility: 'All college students',
        rules: ['Team of 2-4 members', '10-minute pitch + 5-minute Q&A', 'Presentation slides mandatory', 'Business model canvas required', 'Judging: Innovation, Market Viability, Presentation'],
        coordinators: [{ name: 'Sneha Gupta', phone: '9876543218', email: 'sneha@vnrvjiet.in' }],
        day: 3, order: 2, isActive: true
      },
      {
        title: 'Fun Fiesta',
        planet: 'Moon',
        description: 'Take a break from the intense competitions and enjoy fun-filled tech games, puzzles, and recreational activities. Because innovation also needs a dose of fun!',
        date: '2 August 2026',
        time: '4:00 PM - 6:00 PM',
        venue: 'Open Ground, Main Campus',
        teamSize: 'Individual / Team',
        prizePool: '₹3,000',
        eligibility: 'All participants',
        rules: ['Open to all registered participants', 'Multiple mini-games', 'Points accumulation', 'Fun activities and prizes', 'No registration fee for this event'],
        coordinators: [{ name: 'Ravi Teja', phone: '9876543219', email: 'ravi@vnrvjiet.in' }],
        day: 3, order: 3, isActive: true
      }
    ];

    await Event.insertMany(events);
    console.log(`🎉 ${events.length} events seeded`);

    // Seed Sponsors
    const sponsors = [
      { sponsorName: 'TechCorp Solutions', logo: '', website: 'https://techcorp.example.com', tier: 'title' },
      { sponsorName: 'DataFlow Analytics', logo: '', website: 'https://dataflow.example.com', tier: 'gold' },
      { sponsorName: 'CloudNine Systems', logo: '', website: 'https://cloudnine.example.com', tier: 'gold' },
      { sponsorName: 'NeuralWave AI', logo: '', website: 'https://neuralwave.example.com', tier: 'silver' },
      { sponsorName: 'ByteForge Labs', logo: '', website: 'https://byteforge.example.com', tier: 'silver' },
      { sponsorName: 'QuantumLeap Tech', logo: '', website: 'https://quantumleap.example.com', tier: 'bronze' }
    ];

    await Sponsor.insertMany(sponsors);
    console.log(`🏢 ${sponsors.length} sponsors seeded`);

    console.log('\n✅ Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
