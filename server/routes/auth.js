const express = require('express');
const router = express.Router();
const User = require('../models/User');
const LoginAlert = require('../models/LoginAlert');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Basit bir auth kontrolü (Normalde bcrypt ile şifrelenmiş şifreler kontrol edilir)
    const user = await User.findOne({ username, password });
    
    if (user) {
      // Check for new device
      const userAgent = req.headers['user-agent'] || 'Bilinmeyen Cihaz';
      const ipAddress = req.ip || 'Bilinmeyen IP';
      
      let isNewDevice = false;
      if (!user.knownDevices.includes(userAgent)) {
        isNewDevice = true;
        user.knownDevices.push(userAgent);
        await user.save();
        
        // Create an alert
        await LoginAlert.create({
          user: user._id,
          deviceInfo: userAgent,
          ipAddress: ipAddress
        });
      }

      // Şifreyi gönderilen cevaptan çıkaralım
      const userWithoutPassword = { id: user._id, username: user.username, role: user.role };
      res.json({ success: true, user: userWithoutPassword, isNewDevice });
    } else {
      res.status(401).json({ success: false, message: 'Geçersiz kullanıcı adı veya şifre' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Sunucu hatası', error: error.message });
  }
});

// POST /api/auth/register (Sadece Admin ekleyebilir demiştik, ama ilk admini oluşturmak için bir tane gizli rota)
router.post('/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Kullanıcı adı zaten var' });
    }
    
    const newUser = new User({ username, password, role });
    await newUser.save();
    
    res.json({ success: true, message: 'Kullanıcı oluşturuldu' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Sunucu hatası', error: error.message });
  }
});



// GET /api/auth/alerts
router.get('/alerts', async (req, res) => {
  try {
    // In a real app we would check if req is from an admin
    const alerts = await LoginAlert.find()
      .populate('user', 'username role')
      .sort({ createdAt: -1 })
      .limit(50);
      
    res.json({ success: true, alerts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Sunucu hatası', error: error.message });
  }
});
module.exports = router;
