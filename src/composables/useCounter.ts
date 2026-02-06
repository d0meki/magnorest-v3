import { computed, ref } from "vue";

export const userCouter = (initialValue: number = 5) => {
  const counter = ref(initialValue);
  //   const squareCounter = computed(() => counter.value * counter.value);

  return {
    counter,

    //read-only
    squareCounter: computed(() => counter.value * counter.value),
  };
};
