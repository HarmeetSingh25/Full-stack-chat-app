import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "user",

      required: true,
    },

    chat: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Chat",

      required: true,
    },

    messageText: {
      type: String,
    },

    image: {
      type: String,
    },

    readBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],
  },
  { timestamps: true },
);

const MessageModel = mongoose.model("Message", messageSchema);

export default MessageModel;
