<script setup>
// 只在当前版本的首页和文档页显示：助手按当前版本的文档回答，历史版本页不放。
import { computed } from "vue";
import { useData } from "vitepress";
import AssistantPanel from "./AssistantPanel.vue";

const { theme, page } = useData();
const visible = computed(
  () =>
    Boolean(theme.value.assistantUrl) &&
    !page.value.isNotFound &&
    /^(?:index\.md$|docs\/)/.test(page.value.relativePath),
);
</script>

<template>
  <AssistantPanel v-if="visible" />
</template>
