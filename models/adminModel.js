const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: {
        validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: "Invalid email format",
      },
    },
    password: {
      type: String,
      required: true,
    },
    // image: {
    //   type: String,
    //   required: true,
    // },
    refreshToken: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);


// only unique feild can have index
adminSchema.index({ email: 1 });

adminSchema.methods.comparePassword = async function (adminPass) {
  return await bcrypt.compare(adminPass, this.password);
};

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
