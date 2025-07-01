<script setup>
import "@/style.css";
defineExpose({ name: "Card" });
</script>

<template>
  <div>Hello from Vue!</div>
</template>

<script>
import { defineCustomElement } from "vue";
import Card from "./Card.vue";

customElements.define("vue-card", defineCustomElement(Card));
</script>
