import express from 'express';

const router = express.Router();

// Dummy Login Route
router.post('/login', (req, res) => {
  const { studentId, password } = req.body;

  // In a real app we'd verify with MongoDB here
  if (studentId && password) {
    // Return dummy user data linked to the proposal details
    res.json({
      success: true,
      user: {
        id: studentId,
        name: studentId === '2418628' ? 'Maitri Goyal' : 'Awesome Student',
        role: 'student'
      }
    });
  } else {
    res.status(400).json({ success: false, message: 'Please provide valid credentials' });
  }
});

export default router;
