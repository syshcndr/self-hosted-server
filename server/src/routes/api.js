const { Router } = require('express');
const router = Router();

router.get('/greeting', (req, res) => {
  res.json({ message: 'I Am Alive Master Suyash!' });
});

router.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

module.exports = router;
