import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
 unique: true

    },

    password: {
      type: String,
      required: true,
    },

    profilePic: {
      type: String,
      default:"https://ik.imagekit.io/tdrfppdxb/chat-App/UserProfiles/150fa8800b0a0d5633abc1d1c4db3d87.jpg"
    },
  },
  { timestamps: true },
);

const UserModel = mongoose.model("users", userSchema);
export default UserModel;
