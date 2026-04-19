<template>
  <TransitionRoot :show="isOpen" as="template" @after-leave="query = ''">
    <Dialog as="div" class="relative z-50" @close="closePalette">
      <TransitionChild
        as="template"
        enter="ease-out duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div
          class="fixed inset-0 bg-bg-primary/80 backdrop-blur-sm transition-opacity"
        />
      </TransitionChild>

      <div class="fixed inset-0 z-10 overflow-y-auto p-4 sm:p-6 md:p-20">
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0 scale-95"
          enter-to="opacity-100 scale-100"
          leave="ease-in duration-200"
          leave-from="opacity-100 scale-100"
          leave-to="opacity-0 scale-95"
        >
          <DialogPanel
            class="mx-auto max-w-xl transform divide-y divide-glass-border overflow-hidden rounded-xl bg-bg-primary shadow-2xl ring-1 ring-glass-border transition-all"
          >
            <Combobox @update:modelValue="onSelect">
              <div class="relative">
                <Search
                  class="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-text-secondary"
                  aria-hidden="true"
                />
                <ComboboxInput
                  class="h-12 w-full border-0 bg-transparent pl-11 pr-4 text-text-primary placeholder:text-text-secondary focus:ring-0 sm:text-sm outline-none"
                  placeholder="搜索题目、页面或命令..."
                  @change="query = $event.target.value"
                />
              </div>

              <ComboboxOptions
                v-if="filteredItems.length > 0"
                static
                class="max-h-80 scroll-py-2 overflow-y-auto py-2 text-sm text-text-primary custom-scrollbar"
              >
                <ComboboxOption
                  v-for="item in filteredItems"
                  :key="item.id"
                  :value="item"
                  as="template"
                  v-slot="{ active }"
                >
                  <li
                    :class="[
                      'cursor-default select-none px-4 py-2 flex items-center gap-3 transition-colors',
                      active && 'bg-bg-card-hover text-accent',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      class="h-5 w-5 flex-none"
                      :class="active ? 'text-accent' : 'text-text-secondary'"
                      aria-hidden="true"
                    />
                    <div class="flex-auto">
                      <span class="block truncate">{{ item.name }}</span>
                      <span
                        v-if="item.description"
                        class="block truncate text-xs"
                        :class="
                          active ? 'text-accent/70' : 'text-text-secondary'
                        "
                      >
                        {{ item.description }}
                      </span>
                    </div>
                    <span
                      v-if="item.shortcut"
                      class="ml-3 flex-none text-xs font-mono text-text-secondary border border-glass-border rounded px-1.5 py-0.5"
                    >
                      {{ item.shortcut }}
                    </span>
                  </li>
                </ComboboxOption>
              </ComboboxOptions>

              <div
                v-if="query !== '' && filteredItems.length === 0"
                class="px-6 py-14 text-center text-sm sm:px-14"
              >
                <Search
                  class="mx-auto h-6 w-6 text-text-secondary"
                  aria-hidden="true"
                />
                <p class="mt-4 font-semibold text-text-primary">未找到结果</p>
                <p class="mt-2 text-text-secondary">
                  我们找不到任何匹配 "{{ query }}" 的内容。
                </p>
              </div>
            </Combobox>
          </DialogPanel>
        </TransitionChild>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import {
  Dialog,
  DialogPanel,
  TransitionChild,
  TransitionRoot,
  Combobox,
  ComboboxInput,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/vue";
import {
  Search,
  BookOpen,
  Trophy,
  User,
  Settings,
  Home,
  History,
  Code,
} from "lucide-vue-next";

const router = useRouter();
const isOpen = ref(false);
const query = ref("");

const items = [
  { id: 1, name: "首页", description: "返回仪表盘", icon: Home, url: "/" },
  {
    id: 2,
    name: "题库",
    description: "浏览所有题目",
    icon: BookOpen,
    url: "/problems",
    shortcut: "G P",
  },
  {
    id: 3,
    name: "提交记录",
    description: "查看历史提交",
    icon: History,
    url: "/submissions",
  },
  {
    id: 5,
    name: "个人中心",
    description: "查看个人资料",
    icon: User,
    url: "/profile",
  },
  {
    id: 6,
    name: "设置",
    description: "修改个人设置",
    icon: Settings,
    url: "/profile/settings",
  },
  // Mock some problems
  {
    id: 7,
    name: "两数之和",
    description: "简单 • 数组、哈希表",
    icon: Code,
    url: "/problems/1",
  },
  {
    id: 8,
    name: "反转链表",
    description: "简单 • 链表",
    icon: Code,
    url: "/problems/2",
  },
  {
    id: 9,
    name: "LRU 缓存",
    description: "中等 • 哈希表、双向链表",
    icon: Code,
    url: "/problems/3",
  },
];

const filteredItems = computed(() =>
  query.value === ""
    ? items
    : items.filter((item) => {
        return (
          item.name.toLowerCase().includes(query.value.toLowerCase()) ||
          (item.description &&
            item.description.toLowerCase().includes(query.value.toLowerCase()))
        );
      })
);

const onSelect = (item: any) => {
  if (item && item.url) {
    router.push(item.url);
  }
  closePalette();
};

const openPalette = () => {
  isOpen.value = true;
};

const closePalette = () => {
  isOpen.value = false;
  query.value = "";
};

const handleKeydown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    isOpen.value = !isOpen.value;
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
});

defineExpose({
  openPalette,
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 4px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: var(--text-secondary);
}
</style>
