<script setup>
// 右下角的助手按钮与面板。助手是单独的网站，用 iframe 嵌入它的 /embed 页；
// 第一次点开才加载，收起时只隐藏，对话不丢。消息约定见 README「助手面板」。
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import { useData } from "vitepress";

const READY_TIMEOUT = 10000;
const MESSAGE = "done-coding-assistant:";

const { theme, isDark } = useData();
const home = theme.value.assistantUrl;
const { origin } = new URL(home);

const open = ref(false);
const maximized = ref(false);
const src = ref("");
const status = ref("loading");
const launcher = ref();
const closer = ref();
const frame = ref();
let timer;

const label = computed(() => (open.value ? "收起助手" : "打开助手"));
const themeName = () => (isDark.value ? "dark" : "light");

const show = () => {
  open.value = true;
  if (!src.value) {
    src.value = new URL(`embed?theme=${themeName()}`, home).href;
    timer = setTimeout(() => {
      status.value = "failed";
    }, READY_TIMEOUT);
  }
};
const hide = () => {
  open.value = false;
  maximized.value = false;
  launcher.value?.focus();
};
const toggle = () => (open.value ? hide() : show());
// 逐级退出：放大时先还原，再收起
const back = () => {
  if (maximized.value) {
    maximized.value = false;
  } else {
    hide();
  }
};

const sendTheme = () =>
  frame.value?.contentWindow?.postMessage(
    { type: `${MESSAGE}theme`, theme: themeName() },
    origin,
  );

const onMessage = (event) => {
  if (
    event.origin !== origin ||
    !frame.value ||
    event.source !== frame.value.contentWindow
  ) {
    return;
  }
  if (event.data?.type === `${MESSAGE}ready`) {
    clearTimeout(timer);
    status.value = "ready";
    // 加载期间可能切换过明暗
    sendTheme();
  } else if (event.data?.type === `${MESSAGE}close` && open.value) {
    back();
  }
};
const onKeydown = (event) => {
  // 站内搜索等浮层自己处理 Esc，只在焦点位于助手内时收起
  if (
    event.key === "Escape" &&
    open.value &&
    event.target instanceof Element &&
    event.target.closest(".assistant")
  ) {
    back();
  }
};

watch(isDark, () => {
  if (status.value === "ready") {
    sendTheme();
  }
});
watch(open, async (value) => {
  if (value) {
    // 再次打开时要等 v-show 把面板显示出来，隐藏的元素不能获得焦点
    await nextTick();
    closer.value?.focus();
  }
});
onMounted(() => {
  window.addEventListener("message", onMessage);
  window.addEventListener("keydown", onKeydown);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  window.removeEventListener("message", onMessage);
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <div class="assistant" :class="{ open, maximized }">
    <section
      v-if="src"
      v-show="open"
      id="assistant-panel"
      class="assistant-panel"
      role="dialog"
      aria-label="done-coding 助手"
    >
      <header>
        <strong>done-coding 助手</strong>
        <span class="assistant-actions">
          <button
            type="button"
            class="assistant-maximize"
            :aria-label="maximized ? '还原' : '放大'"
            :title="maximized ? '还原' : '放大'"
            @click="maximized = !maximized"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                v-if="maximized"
                d="M20 10h-6V4M4 14h6v6M14 10l6-6M10 14l-6 6"
              />
              <path v-else d="M14 4h6v6M10 20H4v-6M20 4l-6 6M4 20l6-6" />
            </svg>
          </button>
          <button
            ref="closer"
            type="button"
            aria-label="关闭助手"
            title="关闭"
            @click="hide"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </span>
      </header>
      <div class="assistant-body">
        <iframe
          ref="frame"
          :src="src"
          title="done-coding 助手"
          allow="clipboard-write"
          :class="{ ready: status === 'ready' }"
        />
        <p v-if="status !== 'ready'" class="assistant-status" role="status">
          <template v-if="status === 'loading'">正在打开助手…</template>
          <template v-else>
            没能在这里打开助手。
            <a :href="home" target="_blank" rel="noopener">在新标签页打开</a>
          </template>
        </p>
      </div>
    </section>
    <button
      ref="launcher"
      type="button"
      class="assistant-launcher"
      :aria-label="label"
      :title="label"
      :aria-expanded="open"
      :aria-controls="src ? 'assistant-panel' : undefined"
      @click="toggle"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path v-if="open" d="M6 9l6 6 6-6" />
        <template v-else>
          <path
            d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-2.9A7.5 7.5 0 1 1 20 11.5z"
          />
          <path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" />
        </template>
      </svg>
    </button>
  </div>
</template>

<style scoped>
/* 层级低于顶栏、移动端侧栏与站内搜索，它们打开时盖住按钮 */
.assistant {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 25;
}
svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.assistant-launcher {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
  border-radius: 50%;
  box-shadow: var(--vp-shadow-3);
  transition: background-color 0.2s;
}
.assistant-launcher:hover {
  background: var(--vp-button-brand-hover-bg);
}
button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.assistant-panel {
  position: absolute;
  right: 0;
  bottom: 64px;
  display: flex;
  flex-direction: column;
  width: 400px;
  height: min(640px, calc(100vh - var(--vp-nav-height) - 104px));
  overflow: hidden;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  box-shadow: var(--vp-shadow-4);
}
header {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  padding: 0 8px 0 16px;
  font-size: 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.assistant-actions {
  display: flex;
}
header button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  color: var(--vp-c-text-2);
  border-radius: 8px;
}
header button:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
}
header svg {
  width: 18px;
  height: 18px;
}
.assistant-body {
  position: relative;
  flex: 1;
  min-height: 0;
}
iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  visibility: hidden;
}
iframe.ready {
  visibility: visible;
}
.assistant-status {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.assistant-status a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

/* 放大只改尺寸，不移动节点，iframe 不会重载 */
.assistant.maximized {
  z-index: 70;
}
.assistant.maximized .assistant-launcher {
  display: none;
}
.assistant.maximized .assistant-panel {
  position: fixed;
  inset: 0;
  width: auto;
  height: 100dvh;
  border: 0;
  border-radius: 0;
}

@media (max-width: 639px) {
  /* 手机上展开就是全屏 */
  .assistant-maximize {
    display: none;
  }
  .assistant {
    right: 16px;
    bottom: calc(16px + env(safe-area-inset-bottom));
  }
  .assistant.open {
    z-index: 70;
  }
  .assistant.open .assistant-launcher {
    display: none;
  }
  .assistant-panel {
    position: fixed;
    inset: 0;
    width: auto;
    height: 100dvh;
    padding-bottom: env(safe-area-inset-bottom);
    border: 0;
    border-radius: 0;
  }
}

@media print {
  .assistant {
    display: none;
  }
}
</style>

<style>
/* 铺满时锁住背后页面的滚动 */
html:has(.assistant.maximized) {
  overflow: hidden;
}
@media (max-width: 639px) {
  html:has(.assistant.open) {
    overflow: hidden;
  }
}
</style>
