import mongoose, { ObjectId } from "mongoose";

export interface ITodoModel extends Document {
  title: string;
  isCompleted: boolean;
  userId: ObjectId;
}
const todoSchema = new mongoose.Schema<ITodoModel>({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  isCompleted: {
    type: Boolean,
    default: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});
const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);
export default Todo;
