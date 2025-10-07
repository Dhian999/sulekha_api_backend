const { Op, fn, col, where: sqWhere } = require('sequelize');
const { buildDateFilter, parseSkills } = require('../utils');
const {userSchema} = require('../utils/validation');
const Student = require('../models/Student');

const createUser = async (req, res, next) => {
  try {
    const avatarUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const skills = parseSkills(req.body.skills);
    const languages = req.body.languages.split(",").map(lang => lang.trim()) || [];
    console.log("Languages:", languages);
    const data = { ...req.body, avatarUrl, skills, languages };

    const { error, value } = userSchema.validate(data, { abortEarly: false });
    if (error) {
      return next({
        status: 400,
        message: error.details.map(d => d.message).join(", ")
      });
    }

    const student = await Student.create(value);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const avatarUrl = req.file ? `/uploads/${req.file.filename}` : undefined;
    const skills = parseSkills(req.body.skills);
    const languages = req.body.languages.split(",").map(lang => lang.trim()) || [];
    const data = {
      ...req.body,
      ...(avatarUrl !== undefined && { avatarUrl }),
      skills,
      languages
    };

    const updateSchema = userSchema.fork(
      ['avatarUrl', 'skills'],
      field => field.optional()
    );

    const { error, value } = updateSchema.validate(data, { abortEarly: false });
    if (error) {
      return next({
        status: 400,
        message: error.details.map(d => d.message).join(", ")
      });
    }

    const [updated] = await Student.update(value, { where: { id } });
    if (!updated) return next({ status: 404, message: "User not found" });

    const student = await Student.findByPk(id);
    res.json(student);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const deleted = await Student.destroy({ where: { id } });
    if (!deleted) return next({ status: 404, message: "User not found" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 50,
      sortBy = "createdAt",
      order = "DESC",
      search,
      gender,
      role,
      status,
      dateFilter,
      dateFrom,
      dateTo,
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (search) {
      const s = search.toLowerCase();
      where[Op.or] = [
        sqWhere(fn("LOWER", col("name")), { [Op.like]: `%${s}%` }),
        sqWhere(fn("LOWER", col("email")), { [Op.like]: `%${s}%` }),
        sqWhere(fn("LOWER", col("phone")), { [Op.like]: `%${s}%` }),
      ];
    }

    if (gender) where.gender = gender;
    if (role) where.role = role;
    if (status !== undefined) where.status = status === "true";

    const dateCondition = buildDateFilter(dateFilter, dateFrom, dateTo);
    if (dateCondition) where.dateOfJoining = dateCondition;

    const { count, rows } = await Student.findAndCountAll({
      where,
      order: [[sortBy, order]],
      limit: Number(limit),
      offset: Number(offset),
    });

    res.json({
      total: count,
      page: Number(page),
      limit: Number(limit),
      data: rows
    });
  } catch (err) {
    next(err);
  }
};

const getUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    const student = await Student.findByPk(id);
    if (!student) return next({ status: 404, message: "User not found" });
    res.json(student);
  } catch (err) {
    next(err);
  }
};

module.exports = { createUser, updateUser, deleteUser, getUsers, getUser };
