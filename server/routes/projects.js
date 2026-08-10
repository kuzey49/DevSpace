const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET /api/projects (Tüm projeleri veya kullanıcının projelerini getirir)
router.get('/', async (req, res) => {
  try {
    const { userId, role } = req.query;
    
    let query = {};
    // Sadece developer ise, yalnızca kendi projelerini görsün. Admin ve mod her şeyi görür.
    if (role === 'developer' && userId) {
      query = { submittedBy: userId };
    }
    
    const projects = await Project.find(query).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Sunucu hatası', error: error.message });
  }
});

// POST /api/projects (Yeni proje ekleme)
router.post('/', async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();
    res.json({ success: true, project: savedProject });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Proje eklenemedi', error: error.message });
  }
});

// PUT /api/projects/:id (Proje statüsünü güncelleme - Approve/Deny vs)
router.put('/:id', async (req, res) => {
  try {
    const { status, actionBy } = req.body;
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      { status, actionBy },
      { new: true }
    );
    res.json({ success: true, project: updatedProject });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Proje güncellenemedi', error: error.message });
  }
});

// DELETE /api/projects/:id (Projeyi silme - Sadece admin yapabilmeli)
router.delete('/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Proje silindi' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Proje silinemedi', error: error.message });
  }
});

module.exports = router;
