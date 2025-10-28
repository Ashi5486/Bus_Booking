import mongoose from "mongoose";

const busSchema = new mongoose.Schema({
  busId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  fare: {
    type: Number,
    required: true,
  },
});

const Bus = mongoose.model("Bus", busSchema);
export default Bus;
