<script setup>
import { useRouter } from 'vue-router';
import { useTodoList } from '../todoListStore';
import { ref } from 'vue';

const { id } = defineProps(["id"]);
const todoList = useTodoList();
const router = useRouter();

const name = ref(todoList.get(Number(id)).name);

function updateTodo() {
    todoList.update(Number(id), name.value);
    router.push("/todolist");
}
</script>

<template>
    <div>
        <h1>Edit Todo</h1>
        <input type="text" v-model="name" placeholder="Enter Todo Name" />
        <button @click="updateTodo">Update</button>
    </div>
</template>