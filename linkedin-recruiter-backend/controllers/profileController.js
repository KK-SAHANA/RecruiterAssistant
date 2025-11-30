// controllers/profileController.js
const Profile = require('../models/Profile');

async function createProfile(req, res) {
  try {
    const data = req.body;

    // Basic normalization: ensure skills is an array
    if (data.skills && !Array.isArray(data.skills)) {
      try {
        data.skills = JSON.parse(data.skills);
      } catch (e) {
        // if it's comma-separated string
        data.skills = String(data.skills).split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    const profile = await Profile.create({
      name: data.name || '',
      url: data.url || '',
      headline: data.headline || '',
      about: data.about || '',
      bio: data.bio || '',
      bioLine: data.bioLine || '',
      location: data.location || '',
      followerCount: data.followerCount ? parseInt(data.followerCount) : null,
      connectionCount: data.connectionCount ? parseInt(data.connectionCount) : null,
      skills: data.skills || []
    });

    res.status(201).json(profile);
  } catch (err) {
    console.error('Error creating profile:', err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { createProfile };
