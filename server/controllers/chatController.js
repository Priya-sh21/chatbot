import Chat from "../models/chat.js";

// API Controller for chat functionalities

export const createChat = async (req, res) => {
    try {
        const userId = req.user._id;
        
        const chatData = {
            userId,
            messages: [],
            name: "New Chat",
            userName: req.user.name
        }
        await Chat.create(chatData);
        res.json({ success: true, message: "Chat created successfully" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// API controller for getting all chats

export const getChats = async (req, res) => {
    try {
        const userId = req.user._id;
        const chats = await Chat.find({ userId }).sort({ updatedAt: -1 });
        res.json({ success: true, chats });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }};

// API controller for deleting a message 
export const deleteChat = async (req, res) => {
    try {
        const {chatId} = req.params.id;
        const userId = req.body
        await Chat.deleteOne({ _id: chatId, userId })
        res.json({ success: true, message: "Chat deleted successfully" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }};
