<template>
    <section>
        <h3>Couter: {{ counter }}</h3>
        <h3>Square: {{ squareCounter }}</h3>
        <div>
            <button @click="counter++">+1</button>
            <button @click="counter--">-1</button>
        </div>
    </section>
</template>

<script lang="ts" setup>
import { userCouter } from '../composables/useCounter';
const props = defineProps<{ value: number }>()
// const { counter, squareCounter } = userCouter(props.value);
const { counter, squareCounter } = userCouter(10);
// import { computed, ref } from 'vue';

/* const props = defineProps({
    value: { type: Number, required: true }
}) */

// const props = defineProps<{ value: number }>()

/* interface Props {
    value: number
}
const props = defineProps<Props>() */

/* 
const counter = ref(props.value);
const squareCounter = computed(() => counter.value * counter.value) */
</script>