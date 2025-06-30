<script setup>
defineExpose({ name: "HelloWorld" });
</script>

<template>
  <div>Hello from Vue!</div>
</template>

<script>
import { defineCustomElement } from 'vue'
import HelloWorld from './HelloWorld.vue'

customElements.define('hello-world', defineCustomElement(HelloWorld))
</script>
