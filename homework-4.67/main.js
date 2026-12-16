"use strict";

const todosKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

const todos = [];

const getNewTodoId = (todos) =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todosKeys.id]), 0) + 1;

const createTodo = (todos, nameTask) => {
  const newTodo = {
    [todosKeys.id]: getNewTodoId(todos),
    [todosKeys.text]: nameTask,
    [todosKeys.is_completed]: false,
  };
  todos.push(newTodo);
  return newTodo;
};

function createManyTodos(x) {
  for (let i = 0; i < x; i++) {
    createTodo(todos, "Новая задача!");
  }
}

createManyTodos(7);

const errTodoNotFound = (todoId) => `Todo with id ${todoId} not found!`;

const completeTodoById = (todos, todoId) => {
  const todo = todos.find((item) => item[todosKeys.id] === todoId);
  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todosKeys.is_completed] = !todo[todosKeys.is_completed];
  return todo;
};

const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex((todo) => todo[todosKeys.id] === todoId);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todos.splice(todoIndex, 1);
  return todos;
};

console.log(todos);
deleteTodoById(todos, 1);
console.log(todos);
