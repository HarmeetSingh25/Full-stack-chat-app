import MessageModel from "../models/message.model.js";

export const sendmessage = async (req, res) => {
  try {
    const senderID = req.userId;
    if (!senderID) {
      return res.status(401).json({
        message: "Login again",
      });
    }

    const { messageText, chatId } = req.body;

    if (!messageText || !chatId) {
      return res.status(400).json({
        message: "chatId and message required",
      });
    }
    const chatExist = await ChatModel.findById(chatId);
    if (!chatExist) {
      return res.status(400).json({
        message: "Chat not found ",
      });
    }

    const message = await MessageModel.create({
      sender: senderID,
      chat: chatId,
      messageText,
    });
    res.status(201).json({
      message: "message send",
      senderID,
      message,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getMessage = async (req, res) => {
  try {
    const { chatId } = req.params;

    const OldChat = await MessageModel.find({
      chat: chatId,
    }).sort({ createdAt: 1 });

    res.status(200).json({
      message: "chat fetched",
      OldChat,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};
