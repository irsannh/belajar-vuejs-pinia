<script setup>
import { useTodoList } from '../todoListStore';

const todoList = useTodoList();
</script>

<template>
    <h1>List Todo</h1>
    <router-link to="/todolist/add">Add Todo</router-link>
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="todo in todoList.todos" :key="todo.id">
                <td>{{ todo.id }}</td>
                <td>{{ todo.name }}</td>
                <td>
                    <router-link :to="{name: 'todo-edit', params: {id: todo.id}}">Edit</router-link>
                    <button @click="todoList.remove(todo.id)">Delete</button>
                </td>
            </tr>
        </tbody>
    </table>
</template>