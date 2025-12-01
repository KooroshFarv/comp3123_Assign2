const mongoose = require('mongoose')

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  department: String,
  position: String,
  salary: Number,
  profileImage: String,
})

module.exports = mongoose.model('Employee', employeeSchema)