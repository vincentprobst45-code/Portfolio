const mongoose = require('mongoose');
const Mail = require('../Models/Mail');

exports.createMail = (req, res, next) => {
  const mail = new Mail({
    name: req.body.name,
    subject: req.body.subject,
    content: req.body.content
  });
  mail.save().then(
    () => {
      res.status(201).json({
        message: 'Mail saved successfully!'
      });
    }
  ).catch(
    (error) => {
      res.status(400).json({
        error: error
      });
    }
  );
};
