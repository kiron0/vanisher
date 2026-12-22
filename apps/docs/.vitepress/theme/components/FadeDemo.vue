<script setup lang="ts">
import { computed, ref } from "vue";

const PERIOD_DAYS = 30;
const daysLeft = ref(18);

const opacity = computed(() => daysLeft.value / PERIOD_DAYS);
const deadlineLabel = computed(() => {
  if (daysLeft.value === 0) return "Deadline reached";
  return daysLeft.value === 1 ? "1 day left" : `${daysLeft.value} days left`;
});
</script>

<template>
  <div class="fade-demo">
    <div class="invoice" :style="{ opacity }" aria-hidden="true">
      <div class="heading">
        <span class="number">Invoice 0142</span>
        <span class="due">Due 31 Dec 2030</span>
      </div>
      <dl class="lines">
        <div>
          <dt>Website design</dt>
          <dd>$3,200</dd>
        </div>
        <div>
          <dt>Hosting, 12 months</dt>
          <dd>$480</dd>
        </div>
      </dl>
      <div class="total">
        <span>Total</span>
        <span>$3,680</span>
      </div>
    </div>

    <div class="control">
      <div class="readout">
        <label for="fade-demo-days">{{ deadlineLabel }}</label>
        <output for="fade-demo-days">opacity {{ opacity.toFixed(2) }}</output>
      </div>
      <input
        id="fade-demo-days"
        v-model.number="daysLeft"
        class="slider"
        :style="{ '--filled': `${opacity * 100}%` }"
        type="range"
        min="0"
        :max="PERIOD_DAYS"
        step="1"
        :aria-valuetext="`${deadlineLabel}, opacity ${opacity.toFixed(2)}`"
      />
    </div>
  </div>
</template>

<style scoped>
.fade-demo {
  width: 100%;
  max-width: 416px;
  margin: 0 auto;
  text-align: left;
}

.invoice {
  padding: 24px;
  border: 1px solid rgba(31, 27, 22, 0.12);
  border-radius: 12px;
  background: #fffdf9;
  color: #1f1b16;
  font-size: 15px;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.heading {
  display: flex;
  flex-direction: column;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(31, 27, 22, 0.12);
}

.number {
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
}

.due {
  color: #5e554a;
}

.lines {
  margin: 0;
  padding: 20px 0;
}

.lines div,
.total,
.readout {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.lines div + div {
  margin-top: 8px;
}

.lines dd {
  margin: 0;
}

.total {
  padding-top: 20px;
  border-top: 1px solid rgba(31, 27, 22, 0.12);
  font-weight: 500;
}

.control {
  margin-top: 24px;
}

.readout {
  margin-bottom: 8px;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  line-height: 20px;
}

.readout output {
  color: var(--vp-c-text-2);
}

.slider {
  display: block;
  width: 100%;
  height: 24px;
  margin: 0;
  appearance: none;
  background: transparent;
  cursor: grab;
}

.slider::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(
    to right,
    #f97015 var(--filled),
    var(--vp-c-border) var(--filled)
  );
}

.slider::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border: 0;
  border-radius: 50%;
  background: #f97015;
  appearance: none;
}

.slider::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--vp-c-border);
}

.slider::-moz-range-progress {
  height: 4px;
  border-radius: 2px;
  background: #f97015;
}

.slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: #f97015;
}

.slider:active {
  cursor: grabbing;
}

.slider:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .invoice {
    transition: none;
  }
}
</style>
