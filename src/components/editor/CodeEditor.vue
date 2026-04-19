<template>
  <div ref="editorContainer" class="w-full h-full"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import * as monaco from "monaco-editor";
import loader from "@monaco-editor/loader";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  language: {
    type: String,
    default: "java",
  },
  theme: {
    type: String,
    default: "vs-dark",
  },
  readonly: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const editorContainer = ref<HTMLElement | null>(null);
let editor: monaco.editor.IStandaloneCodeEditor | null = null;

onMounted(async () => {
  if (!editorContainer.value) return;

  // Configure loader to use local monaco-editor if needed, or CDN
  // loader.config({ paths: { vs: '/node_modules/monaco-editor/min/vs' } });

  const monacoInstance = await loader.init();

  editor = monacoInstance.editor.create(editorContainer.value, {
    value: props.modelValue,
    language: props.language,
    theme: props.theme,
    readOnly: props.readonly,
    automaticLayout: true,
    minimap: { enabled: false },
    fontSize: 14,
    fontFamily: "var(--font-mono)",
    scrollBeyondLastLine: false,
    padding: { top: 16, bottom: 16 },
  });

  editor.onDidChangeModelContent(() => {
    const value = editor?.getValue();
    if (value !== props.modelValue) {
      emit("update:modelValue", value);
    }
  });
});

watch(
  () => props.modelValue,
  (newValue) => {
    if (editor && newValue !== editor.getValue()) {
      editor.setValue(newValue);
    }
  }
);

watch(
  () => props.language,
  (newLang) => {
    if (editor) {
      const model = editor.getModel();
      if (model) {
        monaco.editor.setModelLanguage(model, newLang);
      }
    }
  }
);

watch(
  () => props.theme,
  (newTheme) => {
    if (editor) {
      monaco.editor.setTheme(newTheme);
    }
  }
);

onUnmounted(() => {
  if (editor) {
    editor.dispose();
  }
});
</script>
