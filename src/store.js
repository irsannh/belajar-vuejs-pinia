import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCounter = defineStore("counter", () => {
    const counter = ref(0);

    function increment() {
        counter.value++;
    }

    function reset() {
        counter.value = 0;
    }

    const doubled = computed(() => {
        console.info("Computed Value");
        return counter.value * 2;
    });
    
    return {
        counter: counter,
        increment: increment,
        reset: reset,
        doubled: doubled
    }
});