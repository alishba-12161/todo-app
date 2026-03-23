import React from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_TODOS = gql`
query GetTodos {
  getTodos { id name description completed }
}`;

const ADD_TODO = gql`
mutation AddTodo($name: String!, $description: String) {
  addTodo(name: $name, description: $description) {
    id name description completed
  }
}`;

const TOGGLE_TODO = gql`
mutation ToggleTodo($id: ID!) {
  toggleTodo(id: $id) { id completed }
}`;

function TodoList() {
  const { loading, error, data } = useQuery(GET_TODOS);
  const [addTodo] = useMutation(ADD_TODO, { refetchQueries: [{ query: GET_TODOS }] });
  const [toggleTodo] = useMutation(TOGGLE_TODO);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      {data.getTodos.map(todo => (
        <div key={todo.id}>
          <span>{todo.name} - {todo.completed ? "Done" : "Pending"}</span>
          <button onClick={() => toggleTodo({ variables: { id: todo.id } })}>Toggle</button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;