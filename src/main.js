import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router';
import Counter from './components/Counter.vue';
import MultipleCounter from './components/MultipleCounter.vue';
import ListTodo from './components/ListTodo.vue';
import AddTodo from './components/AddTodo.vue';
import UpdateTodo from './components/UpdateTodo.vue';

const pinia = createPinia();

const router = createRouter({
    routes: [
        {
            path: "/counter",
            component: Counter
        },
        {
            path: "/multiple",
            component: MultipleCounter
        },
        {
            path: "/todolist",
            children: [
                {
                    path: "",
                    component: ListTodo
                },
                {
                    path: "add",
                    component: AddTodo
                },
                {
                    name: "todo-edit",
                    path: ":id/edit",
                    component: UpdateTodo,
                    props: true
                }
            ]
        }
    ],
    history: createWebHistory()
});

createApp(App).use(router).use(pinia).mount('#app')
