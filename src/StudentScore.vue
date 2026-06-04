<template>
    <div>
        <h1>Student Score</h1>
        <h2>Total Score: {{ totalScore }}</h2>
        <h2>Average Score: {{ average }}</h2>
        <h2>Status: {{ examStatus }}</h2>
    </div>
</template>

<script setup>
import { computed, ref } from "vue";

const studentName = ref([
    { subject: "English", score: 90 },
    { subject: "English", score: 20 },
    { subject: "English", score: 70 }
]);

const passMark = ref(50);

const totalScore = computed(() => {
    let total = 0;
    studentName.value.forEach(item => {
        total += item.score;
    });
    return total;
})

const average = computed(() => {
    return totalScore.value === 0 ? 0 : totalScore.value / studentName.value.length;
})

const examStatus = computed(() => {
    if (average.value >= passMark.value) {
        return "Passed";
    }
    return "Failed";
})
</script>

<style lang="scss" scoped></style>