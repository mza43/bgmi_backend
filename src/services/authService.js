const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config");

const signToken = (user) =>
  jwt.sign({ sub: user._id, roles: user.roles }, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN,
  });

exports.register = async ({ email, password, name }) => {
  if (!email || !password)
    throw Object.assign(new Error("email and password required"), {
      status: 400,
    });
  const existing = await User.findOne({ email });
  if (existing)
    throw Object.assign(new Error("email already in use"), { status: 409 });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash, name });
  const token = signToken(user);
  return {
    token,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      roles: user.roles,
    },
  };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user)
    throw Object.assign(new Error("invalid credentials"), { status: 401 });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok)
    throw Object.assign(new Error("invalid credentials"), { status: 401 });
  const token = signToken(user);
  return {
    token,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      roles: user.roles,
    },
  };
};

exports.getMe = async (sub) => {
  const user = await User.findById(sub).select("-passwordHash");
  if (!user) throw Object.assign(new Error("not found"), { status: 404 });
  return user;
};
