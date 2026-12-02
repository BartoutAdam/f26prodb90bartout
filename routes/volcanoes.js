const express = require('express');
const router = express.Router();
const volcano = require('../controllers/volcano');

function secured(req, res, next) {
  if (req.user) {
    return next();
  }
  return res.redirect('/login');
}

router.get('/', volcano.volcano_view_all_Page);
router.get('/create', secured, volcano.volcano_create_Page);
router.get('/delete', secured, volcano.volcano_delete_Page);
router.get('/update', secured, volcano.volcano_update_Page);
router.get('/delete', volcano.volcano_delete_Page);

module.exports = router;