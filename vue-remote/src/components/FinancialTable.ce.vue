<script setup>
defineExpose({ name: "FinancialTable" });
</script>

<template>
  <div>Hello from Vue!</div>
</template>

<script>
import { defineCustomElement } from "vue";
import FinancialTable from "./FinancialTable.vue";

customElements.define(
  "vue-financial-table",
  defineCustomElement(FinancialTable),
);
</script>
