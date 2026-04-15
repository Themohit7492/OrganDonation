
const mongoose = require('mongoose');
const Donor = require('../donor'); 
const sampleDonors = require('./data');

async function initializeData() {
    try {
        await mongoose.connect('mongodb://localhost:27017/donorDB', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        
        console.log('Connected to MongoDB');
        
        await Donor.deleteMany({});
        console.log('Cleared existing data');
        
        await Donor.insertMany(sampleDonors);
        console.log('Sample data inserted successfully');
        
        await mongoose.connection.close();
        console.log('Connection closed');
        
    } catch (error) {
        console.error('Error:', error);
    }
}

initializeData();