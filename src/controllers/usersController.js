const usersService = require("../services/usersService");

exports.getMe = async (req, res, next) => {
  try {
    const user = await usersService.getById(req.user.sub);
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const user = await usersService.getById(req.params.id);
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.list = async (req, res, next) => {
  try {
    const users = await usersService.list();
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const id = req.params.id === "me" ? req.user.sub : req.params.id;
    const user = await usersService.update(id, req.body);
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const id = req.params.id;
    const out = await usersService.remove(id);
    res.json(out);
  } catch (err) {
    next(err);
  }
};
