<template>
    <h1>Mi primera app</h1>
    <hr>
    <MyCounter :value="1" />
    <MyCouterScript :value="2" />
    <MyCouterScript2 :value="3" />
</template>


<script lang="ts" setup>
import MyCounter from '@/components/MyCounter.vue';
import MyCouterScript from '@/components/MyCouterScript.vue';
import MyCouterScript2 from '@/components/my-counter-script/MyCouterScript2.vue';
</script>