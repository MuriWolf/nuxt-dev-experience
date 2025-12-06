<template>
    <div>
        <h1>{{ addPrefix("Here's my list:", "value") }}</h1>
        <div v-for="value in [1,2,3,4,5,6,7,8,9,10]">{{ add(value, value+1) }}</div>
    </div>
</template>

<script setup>
    import { addPrefix } from '@/utils/string';

    /**
     * Função que soma dois valores.
     * @param {number} n1 
     * @param {number} n2 
     * @returns {number} Resultado da soma
     */
    function add(n1, n2) {
        return n1 + n2
    }

    calculateOrderTotal()
</script>