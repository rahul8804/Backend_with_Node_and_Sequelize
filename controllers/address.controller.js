

// controllers/address.controller.js

exports.createAddress = async (req, res) => {
  try {
    const address = await Address.create({
      ...req.body,
      userId: req.userId
    });
    res.status(201).json(address);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyAddresses = async (req, res) => {
  try {
    const addresses = await Address.findAll({
      where: { userId: req.userId }
    });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAddress = async (req, res) => {
  try {
    await Address.update(req.body, {
      where: { id: req.params.id, userId: req.userId }
    });
    res.json({ message: 'Address updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteAddress = async (req, res) => {
  try {
    await Address.destroy({
      where: { id: req.params.id, userId: req.userId }
    });
    res.json({ message: 'Address deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.setDefaultAddress = async (req, res) => {
  try {
    await Address.update(
      { isDefault: false },
      { where: { userId: req.userId } }
    );

    await Address.update(
      { isDefault: true },
      { where: { id: req.params.id, userId: req.userId } }
    );

    res.json({ message: 'Default address set' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};