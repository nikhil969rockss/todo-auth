import mongoose, { ObjectId } from "mongoose";

interface ISessionModel extends Document {
  userId: ObjectId;
  createdAt: Date;
}
const sessionSchema = new mongoose.Schema<ISessionModel>({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  /* TTL: Time to Live  */
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24 * 7, //7 days
  },
});
const Session =
  mongoose.models.Session || mongoose.model("Session", sessionSchema);
export default Session;
