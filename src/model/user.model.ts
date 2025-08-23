import mongoose, { Document, Model } from "mongoose";
import bcrypt from "bcrypt";

export interface IUserSchema extends Document {
  fullname: string;
  email: string;
  password: string;
  image: string;
  comparePassword(password: string): Promise<boolean>;
}

interface IUserModel extends Model<IUserSchema> {
  hashPassword(password: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUserSchema, IUserModel>(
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
    image: {
      type: String,
      default: "https://i.ibb.co/4pDNDk1/avatar.png",
    },
  },
  {
    timestamps: true,
  },
);
userSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};

userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateToken = function () {
  //NOTE:if needed jsonwebtoken
};

const User =
  (mongoose.models.User as IUserModel) || mongoose.model("User", userSchema);

export default User;
