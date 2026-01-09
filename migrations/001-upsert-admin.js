// Sample migration: upsert an admin user
require('dotenv').config();
const bcrypt = require('bcryptjs');

module.exports = {
  async up(db, client) {
    const email = process.env.MIGRATION_ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.MIGRATION_ADMIN_PW || process.env.ADMIN_PW || 'password';
    const passwordHash = await bcrypt.hash(password, 10);
    await db.collection('users').updateOne(
      { email },
      { $set: { email, passwordHash, name: 'Admin', roles: ['admin'] } },
      { upsert: true }
    );
  },

  async down(db, client) {
    const email = process.env.MIGRATION_ADMIN_EMAIL || 'admin@example.com';
    await db.collection('users').deleteOne({ email });
  }
};
  },
};
