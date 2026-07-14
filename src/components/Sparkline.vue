<template>
  <svg :width="width" :height="height" class="overflow-visible">
    <defs>
      <linearGradient :id="'gradient-' + gradientId" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" :style="{ stopColor: color, stopOpacity: 0.3 }" />
        <stop offset="100%" :style="{ stopColor: color, stopOpacity: 0.05 }" />
      </linearGradient>
    </defs>
    <path :d="areaPath" :fill="'url(#gradient-' + gradientId + ')'" />
    <path :d="linePath" fill="none" :stroke="color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <circle 
      v-for="(point, index) in points" 
      :key="index"
      :cx="point.x" 
      :cy="point.y" 
      :r="index === points.length - 1 ? 4 : 0"
      :fill="color"
    />
  </svg>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true
  },
  color: {
    type: String,
    default: '#00D4AA'
  },
  width: {
    type: Number,
    default: 200
  },
  height: {
    type: Number,
    default: 40
  }
})

const gradientId = ref(Math.random().toString(36).substr(2, 9))

const points = computed(() => {
  const padding = 4
  const min = Math.min(...props.data)
  const max = Math.max(...props.data)
  const range = max - min || 1
  const stepX = (props.width - padding * 2) / (props.data.length - 1)
  
  return props.data.map((value, index) => ({
    x: padding + index * stepX,
    y: padding + (max - value) / range * (props.height - padding * 2)
  }))
})

const linePath = computed(() => {
  if (points.value.length < 2) return ''
  return points.value.reduce((path, point, index) => 
    path + (index === 0 ? `M ${point.x} ${point.y}` : ` L ${point.x} ${point.y}`), ''
  )
})

const areaPath = computed(() => {
  if (points.value.length < 2) return ''
  const padding = 4
  const line = linePath.value
  const lastX = points.value[points.value.length - 1].x
  const firstX = points.value[0].x
  return `${line} L ${lastX} ${props.height - padding} L ${firstX} ${props.height - padding} Z`
})
</script>