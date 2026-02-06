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

<script lang="ts">
import { userCouter } from '@/composables/useCounter';
import { computed, defineComponent, ref } from 'vue';
export default defineComponent({
    props: {
        value: {
            type: Number,
            required: true
        }
    },
    setup(props) {
        // const counter = ref(props.value);
        // const squareCounter = computed(() => counter.value * counter.value)
        // const props = defineProps<{ value: number }>()
        // const { counter, squareCounter } = userCouter(props.value);
        const { counter, squareCounter } = userCouter(props.value);

        return {
            counter,
            squareCounter
        }
    }
})
</script>