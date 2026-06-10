const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Census = new Schema({
    number_of_people: { type: Number },
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zip_code:{type: String},
    year: { type: String },
    census_taker_name: { type: String },
}, {
    collection: 'books'
});

module.exports = mongoose.model('Book', BookSchema);
