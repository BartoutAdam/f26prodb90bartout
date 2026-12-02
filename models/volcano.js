const mongoose = require('mongoose');

const volcanoSchema = new mongoose.Schema({
  volcano_name: {
    type: String,
    minlength: [2, 'Volcano name must be at least 2 characters.']
  },
  country: String,
  elevation: Number
});

module.exports = mongoose.model('Volcano', volcanoSchema);