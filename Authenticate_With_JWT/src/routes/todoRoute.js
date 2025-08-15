// dependencies
const express = require('express');
const router = express.Router();

// constroller dependencies
const { activeTodo, inactiveTodo, findWord, getLanguage, allTodo, getTodoById, createTodo, createMultipleTodo, updateTodo1, updateTodo2, deleteTodo } = require('../controller/todoController.js');


// middleware dependencies for route protacted
const checkLogin = require('../middleware/chechLogin.js');

/* -------• ALL GET ROUTE •-------- */

// GET ALL THE TODOs
router.get('/', allTodo);
// GET ACTIVE TODOs
router.get('/active', checkLogin, activeTodo);
// GET INACTIVE TODOs
router.get('/inactive', inactiveTodo);
// Find REST word in todos
router.get('/rest', findWord);
//Get Todos by language
router.get('/language', getLanguage);
//GET A TODO by ID
router.get('/:id', getTodoById);

/* -------• ALL POST ROUTE •-------- */

//POST A TODO
router.post('/create-todo', checkLogin,createTodo);
//POST MULTIPlE TODO
router.post('/create-multiple', createMultipleTodo);

/* -------• ALL PUT ROUTE •-------- */

//PUT TODO method - 01
router.put('/:id', updateTodo1);
//PUT TODO method - 02
router.put('/:id', updateTodo2);

/* -------• ALL DELETE ROUTE •-------- */

//DELETE TODO
router.delete('/:id', deleteTodo);

module.exports = router;
