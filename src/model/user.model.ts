import mongoose, { Document } from "mongoose";
import bcrypt from "bcrypt";

interface IUserSchema extends Document {
  fullname: string;
  email: string;
  password: string;
}

const userSchema = new mongoose.Schema<IUserSchema>(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
      minlength: [3, "Full name must be at least 3 characters long"],
      maxlength: [50, "Full name must be at most 50 characters long"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);
userSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

userSchema.methods.comparePassword = async function (password: any) {
  return await bcrypt.compare(this.password, password);
};

userSchema.methods.generateToken = function () {
  //NOTE:if needed jsonwebtoken
};

const Todo = mongoose.models.Todo || mongoose.model("Todo", userSchema);
export default Todo;
