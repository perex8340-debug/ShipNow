const User = require('../models/user.model');

const PUBLIC_PROJECTION = 'name email role createdAt updatedAt';

class UserRepository {
  async getAll({ role } = {}) {
    const filter = role ? { role } : {};
    return User.find(filter).select(PUBLIC_PROJECTION).sort({ createdAt: -1 }).lean();
  }

  async getById(id) {
    return User.findById(id).select(PUBLIC_PROJECTION).lean();
  }

  async getByEmail(email) {
    return User.findOne({ email }).select(PUBLIC_PROJECTION).lean();
  }

  async create(data) {
    const user = await User.create(data);
    return User.findById(user._id).select(PUBLIC_PROJECTION).lean();
  }

  async updateById(id, data) {
    return User.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).select(PUBLIC_PROJECTION).lean();
  }

  async deleteById(id) {
    return User.findByIdAndDelete(id).select(PUBLIC_PROJECTION).lean();
  }
}

module.exports = new UserRepository();
