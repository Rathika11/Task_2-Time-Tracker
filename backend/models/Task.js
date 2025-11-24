import mongoose from "mongoose";

const TimeEntrySchema = new mongoose.Schema({
  start: { type: Date, required: true },
  end: { type: Date },
  durationSec: { type: Number, default: 0 }
});

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  timeEntries: { type: [TimeEntrySchema], default: [] },
  totalSeconds: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Task", TaskSchema);
