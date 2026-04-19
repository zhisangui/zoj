<template>
  <div
    class="contribution-heatmap w-full overflow-x-auto custom-scrollbar pb-2"
  >
    <div class="min-w-max flex flex-col gap-2">
      <!-- Months Header -->
      <div class="flex text-xs text-text-secondary ml-8">
        <div
          v-for="(month, index) in months"
          :key="index"
          class="flex-1"
          :style="{ minWidth: `${month.weeks * 14}px` }"
        >
          {{ month.name }}
        </div>
      </div>

      <div class="flex gap-2">
        <!-- Days of Week -->
        <div
          class="flex flex-col gap-[3px] text-[10px] text-text-secondary mt-1 w-6 text-right pr-1"
        >
          <div class="h-[11px]"></div>
          <div class="h-[11px] leading-[11px]">一</div>
          <div class="h-[11px]"></div>
          <div class="h-[11px] leading-[11px]">三</div>
          <div class="h-[11px]"></div>
          <div class="h-[11px] leading-[11px]">五</div>
          <div class="h-[11px]"></div>
        </div>

        <!-- Grid -->
        <div class="flex gap-[3px]">
          <div
            v-for="(week, weekIndex) in grid"
            :key="weekIndex"
            class="flex flex-col gap-[3px]"
          >
            <div
              v-for="(day, dayIndex) in week"
              :key="dayIndex"
              class="w-[11px] h-[11px] rounded-[2px] transition-colors duration-200 relative group"
              :class="getColorClass(day.count)"
              :data-date="day.date"
            >
              <!-- Tooltip -->
              <div
                v-if="day.date"
                class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-bg-primary text-text-primary text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-10 shadow-lg border border-glass-border transition-opacity"
              >
                {{ day.count }} 次提交于 {{ day.date }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Legend -->
      <div
        class="flex items-center justify-end gap-2 text-xs text-text-secondary mt-2"
      >
        <span>少</span>
        <div class="flex gap-[3px]">
          <div
            class="w-[11px] h-[11px] rounded-[2px] bg-bg-primary border border-glass-border/50"
          ></div>
          <div class="w-[11px] h-[11px] rounded-[2px] bg-emerald-200"></div>
          <div class="w-[11px] h-[11px] rounded-[2px] bg-emerald-300"></div>
          <div class="w-[11px] h-[11px] rounded-[2px] bg-emerald-400"></div>
          <div class="w-[11px] h-[11px] rounded-[2px] bg-emerald-500"></div>
        </div>
        <span>多</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import dayjs from "dayjs";

interface DayData {
  date: string;
  count: number;
}

// Mock data generation
const generateMockData = () => {
  const data: Record<string, number> = {};
  const today = dayjs();
  for (let i = 0; i < 365; i++) {
    const date = today.subtract(i, "day").format("YYYY-MM-DD");
    // Randomly generate some contributions
    if (Math.random() > 0.5) {
      data[date] = Math.floor(Math.random() * 10);
    } else {
      data[date] = 0;
    }
  }
  return data;
};

const contributionData = ref<Record<string, number>>(generateMockData());

const grid = ref<DayData[][]>([]);
const months = ref<{ name: string; weeks: number }[]>([]);

const initGrid = () => {
  const today = dayjs();
  // Start from 52 weeks ago, Sunday
  const startDate = today.subtract(52, "week").startOf("week");

  const newGrid: DayData[][] = [];
  const newMonths: { name: string; weeks: number }[] = [];

  let currentMonth = -1;
  let weeksInCurrentMonth = 0;

  for (let w = 0; w < 53; w++) {
    const week: DayData[] = [];
    for (let d = 0; d < 7; d++) {
      const currentDate = startDate.add(w * 7 + d, "day");

      // Stop if we are past today
      if (currentDate.isAfter(today)) {
        week.push({ date: "", count: 0 });
        continue;
      }

      const dateStr = currentDate.format("YYYY-MM-DD");
      week.push({
        date: dateStr,
        count: contributionData.value[dateStr] || 0,
      });

      // Track months for header (only check on Sundays to avoid splitting weeks)
      if (d === 0) {
        const month = currentDate.month();
        if (month !== currentMonth) {
          if (currentMonth !== -1) {
            newMonths.push({
              name: currentDate.subtract(1, "month").format("M月"),
              weeks: weeksInCurrentMonth,
            });
          }
          currentMonth = month;
          weeksInCurrentMonth = 1;
        } else {
          weeksInCurrentMonth++;
        }
      }
    }
    newGrid.push(week);
  }

  // Add the last month
  if (weeksInCurrentMonth > 0) {
    newMonths.push({
      name: today.format("M月"),
      weeks: weeksInCurrentMonth,
    });
  }

  grid.value = newGrid;
  months.value = newMonths;
};

const getColorClass = (count: number) => {
  if (count === 0) return "bg-bg-primary border border-glass-border/50";
  if (count <= 2) return "bg-emerald-200";
  if (count <= 5) return "bg-emerald-300";
  if (count <= 8) return "bg-emerald-400";
  return "bg-emerald-500";
};

onMounted(() => {
  initGrid();
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 6px;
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
