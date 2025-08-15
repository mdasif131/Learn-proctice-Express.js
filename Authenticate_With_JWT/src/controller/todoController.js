const mongoose = require('mongoose');
const todoSchema = require('../models/todoSchema');
const { populate } = require('dotenv');

const Todo = new mongoose.model('Todo', todoSchema);

/* ------- ALL GET-------- */

// get all todo
const allTodo = async (req, res) => {
  try {
    const result = await Todo.find({}).populate("user")
    res.status(200).json({
      message: 'Todos were found successfully',
      query_items: result.length,
      result: result,
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};
// active todos
const activeTodo = async (req, res) => {
  try {
    const todo = new Todo();
    const data = await todo.findActive();
    res.status(200).json({
      message: 'Active todos were found successfully',
      result: data,
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};
// inactive todos
const inactiveTodo =  async (req, res) => {
    try {
      const todo = new Todo();
      const data = await todo.findInactive();
      res.status(200).json({
        message: 'Inactive todos were found successfully',
        result: data,
      });
    } catch (err) {
      res.status(500).json({
        error: 'There was a server side error',
      });
    }
  };
// Find word "rest" in todos
const findWord = async (req, res) => {
  try {
    const data = await Todo.findByJs();
    return res.status(200).json({
      data: data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || 'Internal server problem',
    });
  }
};
// get todos by language
const getLanguage = async (req, res) => {
  try {
    const data = await Todo.find().byLanguage('js');
    return res.status(200).json({
      data: data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || 'Internal server problem',
    });
  }
};
// get a todo by ID
const getTodoById = async (req, res) => {
  try {
    const fullData = await Todo.find({ _id: req.params.id });
    res.status(200).json({
      message: 'Todo item get successfully',
      result: fullData,
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};

/* ------- ALL POST-------- */

// Post a todo
const createTodo = async (req, res) => {
  try {
    const newTodo = new Todo({
      ...req.body,
      user: req.userId,
    });
    await newTodo.save();
    res.status(200).json({
      message: 'Todo was inserted successfully',
    });
  } catch (err) {
    res.status(500).json({
      message: 'There was a server side error',
      error: err.message,

    });
  }
};

// Post multiple todo
const createMultipleTodo = async (req, res) => {
  try {
    await Todo.insertMany(req.body);
    res.status(200).json({
      message: 'Todos were inserted successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};

/* ------- ALL PUT -------- */

// Update Todo method - 01
const updateTodo1 = async (req, res) => {
  try {
    await Todo.updateOne(
      { _id: req.params.id },
      {
        $set: {
          status: 'active',
        },
      }
    );
    res.status(200).json({
      message: 'Todo was updated successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};
// Update Todo method - 02
const updateTodo2 = async (req, res) => {
  try {
    await Todo.findByIdAndUpdate(req.params.id, {
      $set: {
        status: 'active',
      },
    });
    res.status(200).json({
      message: 'Todo was updated successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};

/* -------• DELETE ROUTE •-------- */

const deleteTodo = async (req, res) => {
  try {
    const del = await Todo.deleteOne({ _id: req.params.id });
    res.status(200).json({
      message: 'Todo was deleted successfully',
      delete: del,
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
};
module.exports={activeTodo, inactiveTodo, findWord, getLanguage, allTodo, getTodoById, createTodo, createMultipleTodo, updateTodo1,updateTodo2, deleteTodo}