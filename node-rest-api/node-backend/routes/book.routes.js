const express = require('express');
const bookRoute = express.Router();
let Census = require('../model/Book');
 
// Get all census records
bookRoute.route('/').get((req, res) => {
  Census.find((error, data) => {
    if (error) {
      return next(error)
    } else {
      res.json(data);
    }
  })
})
 
// Add a census record
bookRoute.route('/add-census').post((req, res) => {
  Census.create(req.body).then(() => {
    console.log('Census record added successfully.');
    res.status(200);
  })
  .catch((error) => {
    console.error(`Could not save census record: ${error}`);
  })
})
 
// Get a single census record
bookRoute.route('/get-census/:id').get((req, res) => {
  Census.findById(req.params.id, (error, data) => {
    if (error) {
      return next(error)
    } else {
      res.json(data);
    }
  })
})
 
// Update a census record
bookRoute.route('/update-census/:id').put((req, res) => {
  Census.findByIdAndUpdate(req.params.id, {
    $set: req.body
  }, (error, data) => {
    if (error) {
      return next(error);
    } else {
      res.json(data);
      console.log('Census record updated successfully.');
    }
  })
})
 
// Delete a census record
bookRoute.route('/delete-census/:id').delete((req, res) => {
  Census.findByIdAndDelete(req.params.id).then(() => {
    console.log('Census record deleted successfully.');
    res.status(200);
  })
  .catch((error) => {
    console.error(`Could not delete census record: ${error}`);
  })
})
 
module.exports = bookRoute;