const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');
const User = require('../models/User');

// Force DNS resolution for Atlas SRV
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Load variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const email = process.argv[2];

if (!email) {
  console.log('❌ Please provide the user email. Usage: node config/makeAdmin.js jane@example.com');
  process.exit(1);
}

const makeAdmin = async () => {
  try {
    console.log(`🔄 Connecting to database to promote user ${email} to admin...`);
    await mongoose.connect(process.env.MONGO_URI);
    
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { isAdmin: true },
      { new: true }
    );
    
    if (user) {
      console.log(`🎉 Success! User ${user.name} (${user.email}) is now an Administrator!`);
    } else {
      console.log(`❌ User not found with email: ${email}`);
    }
    process.exit(0);
  } catch (error) {
    console.error(`❌ DB Error: ${error.message}`);
    process.exit(1);
  }
};

makeAdmin();
