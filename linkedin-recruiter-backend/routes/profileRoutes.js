const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

router.post("/", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    let profile = await Profile.findOne({ where: { url } });

    if (!profile) {
      profile = await Profile.create({ url });
    }

    res.status(201).json(profile);

  } catch (err) {
    console.error("POST ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    res.json(profiles);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

router.put("/:url", async (req, res) => {
  try {
    const { url } = req.params;
    const data = req.body;

    const profile = await Profile.findOne({ where: { url } });

    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    await profile.update(data);

    res.json({ message: "Profile updated successfully!", profile });

  } catch (err) {
    console.error("PUT ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
