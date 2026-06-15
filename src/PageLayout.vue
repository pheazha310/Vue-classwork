<template>
    <div class="page">
        <header class="page-header">
            <slot>
                Header Slot
            </slot>

        </header>

        <main class="page-main">
            <slot />
        </main>

        <footer class="page-footer">
            <slot name="footer" />
        </footer>

    </div>
</template>

<script setup>

</script>

<style lang="scss" scoped>

</style>