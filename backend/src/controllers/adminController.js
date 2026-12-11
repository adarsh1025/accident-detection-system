const User = require("../models/User");
const Contact = require("../models/Contact");
const Alert = require("../models/Alert");
const Location = require("../models/Location");

const getAllUsersData = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } })
      .select("-password")
      .sort({ createdAt: -1 });

    const usersWithDetails = await Promise.all(
      users.map(async (user) => {
        const contactsCount = await Contact.countDocuments({ user: user._id });
        const alertsCount = await Alert.countDocuments({ user: user._id });
        const lastLocation = await Location.findOne({ user: user._id }).sort({
          createdAt: -1,
        });

        return {
          _id: user._id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
          contactsCount,
          alertsCount,
          lastLocation,
        };
      }),
    );

    res.status(200).json({
      totalUsers: usersWithDetails.length,
      users: usersWithDetails,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSingleUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const contacts = await Contact.find({ user: user._id });
    const alerts = await Alert.find({ user: user._id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({ user, contacts, alerts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllUsersData, getSingleUserDetails };
