const express = require('express');
const mongoose = require('mongoose')
const router = express.Router();
const todoSchema = require('../schemas/todoSchema')

const Todo = new mongoose.model("Todo", todoSchema)

// GET ACTIVE TODOs
router.get('/active', async (req, res) => {
  try { 
    const todo = new Todo();
     const data = await todo.findActive();
    res.status(200).json({
      message: 'Active todos were found successfully',
      result: data,
    });
  }catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
})
// GET INACTIVE TODOs
router.get('/inactive', async (req, res) => {
  try { 
    const todo = new Todo();
     const data = await todo.findInactive()
    res.status(200).json({
      message: 'Inactive todos were found successfully',
      result: data,
    });
  }catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
})

// Find REST in todos
router.get('/rest', async (req, res) => {
  try {
    const data = await Todo.findByJs()
    return res.status(200).json({
      data: data
    })
  } catch (err) {
    return res.status(500).json({
      message: err.message || "Internal server problem"
    })
  }
});

//Get Todos by language
router.get('/language', async (req, res) => {
  try {
    const data = await Todo.find()
      .byLanguage('next.js')
      
    return res.status(200).json({
      data: data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || 'Internal server problem',
    });
  }
});

// get find by title || text index
router.get('/text-index', async (req, res) => {
  try {
    const data = await Todo.find({
      $text: { $search: req.query.title },
    })
    return res.status(200).json({
      total_qury: data.length,
      data: data,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || 'Internal server problem',
    });
  }
});

// GET ALL THE TODOs
router.get('/', async (req, res) => {
  try {
    const allData = await Todo.find();
    const result = await Todo.find({ status: 'active' })
      // spacific object delete
      .select(' -__v -date')
      .limit(40)
      .exec();
    res.status(200).json({
      message: 'Todos were found successfully',
      all_data: allData.length,
      query_items: result.length,
      result: result,
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
});

//GET A TODO by ID
router.get('/:id', async (req, res) => {
    try {
      const fullData = await Todo.find({ _id: req.params.id })
      res.status(200).json({
        message: 'Todo item get successfully',
        result: fullData
      });
    } catch (err) {
      res.status(500).json({
        error: 'There was a server side error',
      });
    }
})

//POST A TODO
router.post('/', async (req, res) => {
  try {
    const newTodo = new Todo(req.body);
    await newTodo.save();
    res.status(200).json({
      message: 'Todo was inserted successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
});


//POST MULTIPlE TODO
router.post('/all', async (req, res) => {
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
});

//PUT TODO
router.put('/:id', async (req, res) => {
  try {
    await Todo.updateOne({ _id: req.params.id }, {
      $set: 
      {
        status: "active"
      }
     });
    res.status(200).json({
      message: 'Todo was updated successfully',
    });
  } catch (err) {
    res.status(500).json({
      error: 'There was a server side error',
    });
  }
});
//PUT TODO
router.put('/:id', async (req, res) => {
  try {
    await Todo.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          status: "active"
        }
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
});

//DELETE TODO
router.delete('/:id', async (req, res) => {
    try {
      const del = await Todo.deleteOne({ _id: req.params.id })
       res.status(200).json({
         message: 'Todo was deleted successfully',
         delete: del,
       });
    } catch (err) {
      res.status(500).json({
        error: 'There was a server side error'
       
      });
    }
})

module.exports = router;