import ChatModel from "../models/chat.model.js";
import jwt from "jsonwebtoken";
import MessageModel from "../models/message.model.js";

export const createChat = async (req, res) => {
  try {
    const { userId } = req.body;
    const myId = req.userId;
    let chat = await ChatModel.findOne({
      isGroupChat: false,
      participants: {
        $all: [myId, userId],
      },
    });
    if (chat) {
      return res.status(200).json({
        chat,
      });
    }
    chat = await ChatModel.create({
      participants: [userId, myId],
      isGroupChat: false,
    });
    res.status(201).json({
      message: "Chat created",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getchat = async (req, res) => {
  let AllChats = await ChatModel.find({
    participants: {
      $all: [req.userId],
    },
  });
  res.status(200).json({
    message: "all chat fetched",
    AllChats,
  });
};


