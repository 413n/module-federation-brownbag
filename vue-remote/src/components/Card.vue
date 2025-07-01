<script setup lang="ts">
import { getLocalTimeZone, today } from "@internationalized/date";
import { RangeCalendar } from "@/components/ui/range-calendar";
import { type Ref, ref } from "vue";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { DateRange } from "reka-ui";

const start = today(getLocalTimeZone());
const end = start.add({ days: 7 });

const value = ref({
  start,
  end,
}) as Ref<DateRange>;
</script>

<template>
  <Card class="w-[400px]">
    <CardHeader>
      <CardTitle>Remote App - Vue</CardTitle>
      <CardDescription>Remote running on :5174</CardDescription>
    </CardHeader>
    <CardContent>
      <RangeCalendar v-model="value" class="rounded-md border" />
    </CardContent>
  </Card>
</template>
<style scoped>
@import "src/style.css";
</style>
