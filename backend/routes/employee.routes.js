const express = require("express");
const Employee = require("../models/Employee");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload"); 

const router = express.Router();


router.post(
  "/employees",
  auth,
  upload.single("profileImage"),   
  async (req, res) => {
    try {
      const data = req.body;

      if (req.file) {
        data.profileImage = "/uploads/" + req.file.filename;
      }

      const employee = await Employee.create(data);
      res.json(employee);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);


router.get("/employees", auth, async (req, res) => {
  try {
    const query = {};
    if (req.query.department) query.department = req.query.department;
    if (req.query.position) query.position = req.query.position;

    const employees = await Employee.find(query);
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/employees/:id", auth, async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  if (!emp) return res.status(404).json({ message: "Not found" });
  res.json(emp);
});


router.put(
  "/employees/:id",
  auth,
  upload.single("profileImage"),   
  async (req, res) => {
    try {
      const data = req.body;

      if (req.file) {
        data.profileImage = "/uploads/" + req.file.filename;
      }

      const emp = await Employee.findByIdAndUpdate(req.params.id, data, {
        new: true,
      });

      res.json(emp);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  }
);


router.delete("/employees/:id", auth, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;