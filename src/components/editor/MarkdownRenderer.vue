<template>
  <div
    class="markdown-body prose prose-invert max-w-none"
    v-html="renderedContent"
  ></div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js";
import "highlight.js/styles/atom-one-dark.css";

const props = defineProps({
  content: {
    type: String,
    default: "",
  },
});

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return (
          '<pre class="hljs"><code>' +
          hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
          "</code></pre>"
        );
      } catch (__) {
        // ignore error
      }
    }
    return (
      '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + "</code></pre>"
    );
  },
});

const renderedContent = computed(() => {
  return md.render(props.content);
});
</script>

<style>
.markdown-body pre {
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: 1rem;
  overflow-x: auto;
}
.markdown-body code {
  font-family: var(--font-mono);
  font-size: 0.875em;
}
.markdown-body p code {
  background-color: var(--color-bg-secondary);
  padding: 0.2em 0.4em;
  border-radius: var(--radius-sm);
}
</style>
