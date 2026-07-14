<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-bold text-text">数据总览看板</h2>
        <p class="text-sm text-text-light mt-1">{{ currentDate }}</p>
      </div>
      <div class="flex items-center gap-3">
        <select class="px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none">
          <option>今日</option>
          <option>本周</option>
          <option>本月</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-4 gap-6">
      <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-sm text-text-light mb-1">实时客诉涌入</p>
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-bold text-text">{{ animatedTodayTickets }}</span>
              <span class="text-xs text-success flex items-center">
                <TrendingUp class="w-3 h-3 mr-1" />
                +15%
              </span>
            </div>
            <p class="text-xs text-text-muted mt-1">较昨日</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-aurora/10 to-aurora/5 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Activity class="w-6 h-6 text-aurora" />
          </div>
        </div>
        <div class="h-8">
          <svg class="w-full h-full" viewBox="0 0 100 32">
            <path 
              :d="sparklinePath" 
              fill="none" 
              stroke="#00D4AA" 
              stroke-width="2" 
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-sm text-text-light mb-1">待处理紧急度分布</p>
            <div class="flex items-center gap-4">
              <div class="relative w-16 h-16">
                <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="16" stroke="#E5E7EB" stroke-width="4" fill="none" />
                  <circle 
                    cx="18" cy="18" r="16" 
                    stroke="#38B09D" stroke-width="4" fill="none" 
                    :stroke-dasharray="circumference"
                    :stroke-dashoffset="lowOffset"
                    stroke-linecap="round"
                  />
                  <circle 
                    cx="18" cy="18" r="16" 
                    stroke="#FF9F1C" stroke-width="4" fill="none" 
                    :stroke-dasharray="circumference"
                    :stroke-dashoffset="mediumOffset"
                    stroke-linecap="round"
                    transform="rotate(108 18 18)"
                  />
                  <circle 
                    cx="18" cy="18" r="16" 
                    stroke="#E63946" stroke-width="4" fill="none" 
                    :stroke-dasharray="circumference"
                    :stroke-dashoffset="highOffset"
                    stroke-linecap="round"
                    transform="rotate(216 18 18)"
                  />
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="text-sm font-bold text-text">{{ stats.pendingHighPriority }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="space-y-2 mt-2">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-success"></span>
            <span class="text-xs text-text-muted">低 60%</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-warning"></span>
            <span class="text-xs text-text-muted">中 25%</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-danger animate-pulse"></span>
            <span class="text-xs text-text-muted">高 15%</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-sm text-text-light mb-1">平均响应时长</p>
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-bold text-text">4.2</span>
              <span class="text-sm text-text-muted">min</span>
            </div>
            <p class="text-xs text-success mt-1 flex items-center">
              <TrendingDown class="w-3 h-3 mr-1" />
              较昨日 ↓ 12%
            </p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-success/10 to-success/5 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Clock class="w-6 h-6 text-success" />
          </div>
        </div>
        <div class="mt-4">
          <div class="flex items-center justify-between text-xs text-text-muted mb-1">
            <span>目标 5min</span>
            <span>达标率 87%</span>
          </div>
          <div class="h-2 bg-border rounded-full overflow-hidden">
            <div class="h-full w-[87%] bg-gradient-to-r from-success to-aurora rounded-full"></div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="text-sm text-text-light mb-1">SOP 自动拦截率</p>
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-bold text-aurora">67%</span>
              <span class="text-sm text-text-muted">拦截成功</span>
            </div>
            <p class="text-xs text-text-muted mt-1">今日已自助闭环 143 件</p>
          </div>
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Shield class="w-6 h-6 text-secondary" />
          </div>
        </div>
        <div class="mt-4 flex items-center gap-3">
          <div class="flex-1">
            <div class="flex items-center justify-between text-xs text-text-muted mb-1">
              <span>自助闭环</span>
              <span>143</span>
            </div>
            <div class="h-1.5 bg-border rounded-full overflow-hidden">
              <div class="h-full w-[67%] bg-aurora rounded-full"></div>
            </div>
          </div>
          <div class="flex-1">
            <div class="flex items-center justify-between text-xs text-text-muted mb-1">
              <span>人工介入</span>
              <span>70</span>
            </div>
            <div class="h-1.5 bg-border rounded-full overflow-hidden">
              <div class="h-full w-[33%] bg-text-muted rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-6">
      <div class="col-span-2 bg-white rounded-xl p-6 shadow-sm">
        <div class="flex items-center justify-between mb-6">
          <h3 class="font-semibold text-text">7天工单趋势</h3>
          <div class="flex items-center gap-4">
            <span class="flex items-center gap-2 text-xs">
              <span class="w-3 h-0.5 bg-success rounded"></span>
              低紧急
            </span>
            <span class="flex items-center gap-2 text-xs">
              <span class="w-3 h-0.5 bg-warning rounded"></span>
              中紧急
            </span>
            <span class="flex items-center gap-2 text-xs">
              <span class="w-3 h-0.5 bg-danger rounded"></span>
              高紧急
            </span>
          </div>
        </div>
        <div id="trendChart" class="h-64"></div>
      </div>

      <div class="bg-white rounded-xl p-6 shadow-sm">
        <h3 class="font-semibold text-text mb-6">故障类型分布</h3>
        <div id="pieChart" class="h-64"></div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm p-6">
      <div class="flex items-center justify-between mb-6">
        <h3 class="font-semibold text-text">全国客诉分布地图</h3>
        <div class="flex items-center gap-2 text-xs text-text-muted">
          <span>少</span>
          <div class="flex gap-0.5">
            <span class="w-4 h-4 rounded-full bg-aurora/30"></span>
            <span class="w-4 h-4 rounded-full bg-aurora/50"></span>
            <span class="w-4 h-4 rounded-full bg-aurora/70"></span>
            <span class="w-4 h-4 rounded-full bg-aurora"></span>
            <span class="w-4 h-4 rounded-full bg-amber"></span>
          </div>
          <span>多</span>
        </div>
      </div>
      <div id="mapChart" class="h-[500px]"></div>
    </div>

    <div class="bg-white rounded-xl shadow-sm">
      <div class="p-6 border-b border-border">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-text">实时待处理客诉智能队列</h3>
          <button class="text-aurora text-sm hover:text-aurora-dark transition-colors flex items-center gap-1">
            查看全部
            <ChevronRight class="w-4 h-4" />
          </button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-bg-primary sticky top-0">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">工单ID</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">客户订单号</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">故障类型</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">自动定级</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">质保状态</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">提交时间</th>
              <th class="px-6 py-4 text-left text-sm font-medium text-text-light">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="(ticket, index) in displayedTickets.slice(0, 5)" 
              :key="ticket.id"
              :class="{ 'bg-danger/5': ticket.priority === 'high' }"
              class="border-b border-border hover:bg-bg-hover transition-colors animate-slide-up"
              :style="{ animationDelay: index * 50 + 'ms' }"
            >
              <td class="px-6 py-4">
                <span class="font-medium text-text font-mono">{{ ticket.id }}</span>
                <span v-if="ticket.status === 'pending'" class="ml-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse inline-block"></span>
              </td>
              <td class="px-6 py-4 text-text-light">{{ ticket.orderNo }}</td>
              <td class="px-6 py-4 text-text">{{ ticket.faultType }}</td>
              <td class="px-6 py-4">
                <span 
                  :class="priorityClass(ticket.priority)"
                  class="px-2.5 py-1 rounded-full text-xs font-medium"
                >
                  {{ priorityText(ticket.priority) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <span :class="ticket.warrantyStatus === '在保' ? 'text-success' : 'text-warning'" class="font-medium">
                  {{ ticket.warrantyStatus }}
                </span>
              </td>
              <td class="px-6 py-4 text-text-light text-sm">{{ ticket.submitTime }}</td>
              <td class="px-6 py-4">
                <button class="text-aurora hover:text-aurora-dark text-sm font-medium">查看详情</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, nextTick } from 'vue'
import chinaMap from '@/assets/map/china.json'
import { Activity, Clock, Shield, TrendingUp, TrendingDown, ChevronRight } from 'lucide-vue-next'
import { tickets, statistics } from '@/data/mockData'

const trendChart = ref(null)
const pieChart = ref(null)
const mapChart = ref(null)
const stats = ref(statistics)
const animatedTodayTickets = ref(0)

const circumference = 2 * Math.PI * 16

const lowOffset = computed(() => circumference * (1 - 0.6))
const mediumOffset = computed(() => circumference * (1 - 0.25))
const highOffset = computed(() => circumference * (1 - 0.15))

const sparklineData = [3, 5, 4, 8, 6, 9, 7]
const sparklinePath = computed(() => {
  const max = Math.max(...sparklineData)
  const min = Math.min(...sparklineData)
  const range = max - min || 1
  const width = 100
  const height = 32
  const points = sparklineData.map((val, i) => {
    const x = (i / (sparklineData.length - 1)) * width
    const y = height - ((val - min) / range) * (height - 4) - 2
    return `${x},${y}`
  })
  return `M${points.join(' L')}`
})

const currentDate = new Date().toLocaleDateString('zh-CN', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  weekday: 'long'
})

const displayedTickets = computed(() => {
  return tickets.filter(t => t.status === 'pending' || t.status === 'processing')
})

const mapData = [
  { name: '北京', value: 356, coord: [116.46, 39.92] },
  { name: '上海', value: 312, coord: [121.48, 31.22] },
  { name: '广州', value: 245, coord: [113.23, 23.16] },
  { name: '深圳', value: 289, coord: [114.07, 22.62] },
  { name: '成都', value: 187, coord: [104.06, 30.57] },
  { name: '杭州', value: 203, coord: [120.19, 30.26] },
  { name: '武汉', value: 156, coord: [114.31, 30.52] },
  { name: '南京', value: 142, coord: [118.78, 32.04] },
  { name: '重庆', value: 134, coord: [106.54, 29.59] },
  { name: '西安', value: 118, coord: [108.95, 34.27] },
  { name: '天津', value: 98, coord: [117.2, 39.13] },
  { name: '苏州', value: 167, coord: [120.62, 31.32] },
  { name: '郑州', value: 89, coord: [113.65, 34.76] },
  { name: '长沙', value: 124, coord: [112.94, 28.23] },
  { name: '青岛', value: 76, coord: [120.33, 36.07] },
  { name: '厦门', value: 65, coord: [118.06, 24.27] },
  { name: '沈阳', value: 72, coord: [123.38, 41.8] },
  { name: '合肥', value: 58, coord: [117.27, 31.86] },
  { name: '昆明', value: 45, coord: [102.73, 24.84] },
  { name: '大连', value: 52, coord: [121.62, 38.92] }
]

const priorityClass = (priority) => {
  const classes = {
    high: 'bg-danger/10 text-danger',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-success/10 text-success'
  }
  return classes[priority] || ''
}

const priorityText = (priority) => {
  const texts = {
    high: '高优先级',
    medium: '中优先级',
    low: '低优先级'
  }
  return texts[priority] || ''
}

const animateNumber = (target) => {
  const duration = 1000
  const startTime = Date.now()
  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    animatedTodayTickets.value = Math.round(target * eased)
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }
  requestAnimationFrame(animate)
}

const initCharts = () => {
  const $echarts = window.echarts
  console.log('initCharts running, echarts available:', !!$echarts)
  const trendChartEl = document.getElementById('trendChart')
  const pieChartEl = document.getElementById('pieChart')
  const mapChartEl = document.getElementById('mapChart')
  console.log('trendChartEl:', !!trendChartEl, 'pieChartEl:', !!pieChartEl, 'mapChartEl:', !!mapChartEl)
  if (!trendChartEl || !pieChartEl || !mapChartEl) {
    console.log('Waiting for DOM elements...')
    setTimeout(initCharts, 200)
    return
  }
  console.log('Initializing charts...')
  try {
  const trendChartInstance = $echarts.init(trendChartEl)
  trendChartInstance.setOption({
    tooltip: { 
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#333' },
      padding: [12, 16],
      borderRadius: 8
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: { 
      type: 'category', 
      data: stats.value.trendData.days,
      axisLine: { lineStyle: { color: '#E5E7EB' } },
      axisLabel: { color: '#999', fontSize: 12 },
      axisTick: { show: false }
    },
    yAxis: { 
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#999', fontSize: 12 },
      splitLine: { lineStyle: { color: '#F3F4F6', type: 'dashed' } }
    },
    series: [
      { 
        name: '低紧急', 
        type: 'line', 
        data: stats.value.trendData.low, 
        smooth: true,
        lineStyle: { color: '#38B09D', width: 2 },
        itemStyle: { color: '#38B09D' },
        areaStyle: {
          color: new $echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(56, 176, 157, 0.15)' },
            { offset: 1, color: 'rgba(56, 176, 157, 0.02)' }
          ])
        }
      },
      { 
        name: '中紧急', 
        type: 'line', 
        data: stats.value.trendData.medium, 
        smooth: true,
        lineStyle: { color: '#FF9F1C', width: 2 },
        itemStyle: { color: '#FF9F1C' },
        areaStyle: {
          color: new $echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255, 159, 28, 0.15)' },
            { offset: 1, color: 'rgba(255, 159, 28, 0.02)' }
          ])
        }
      },
      { 
        name: '高紧急', 
        type: 'line', 
        data: stats.value.trendData.high, 
        smooth: true,
        lineStyle: { color: '#E63946', width: 2 },
        itemStyle: { color: '#E63946' },
        areaStyle: {
          color: new $echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(230, 57, 70, 0.15)' },
            { offset: 1, color: 'rgba(230, 57, 70, 0.02)' }
          ])
        }
      }
    ]
  })

  const pieChartInstance = $echarts.init(pieChartEl)
  pieChartInstance.setOption({
    tooltip: { 
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#333' },
      padding: [12, 16],
      borderRadius: 8
    },
    legend: { 
      orient: 'vertical', 
      right: '5%', 
      top: 'center',
      textStyle: { color: '#666', fontSize: 12 },
      itemGap: 12
    },
    series: [{
      type: 'pie',
      radius: ['45%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 8, borderWidth: 2, borderColor: '#fff' },
      label: { show: false },
      emphasis: { 
        label: { show: true, fontSize: 14, fontWeight: 'bold' },
        itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.2)' }
      },
      data: stats.value.faultTypeData.map((item, index) => ({
        ...item,
        itemStyle: { color: ['#E63946', '#FF9F1C', '#38B09D', '#4CC2E8'][index] }
      }))
    }]
  })

  if (mapChartEl) {
    const mapChartInstance = $echarts.init(mapChartEl)
    $echarts.registerMap('china', chinaMap)
    mapChartInstance.setOption({
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        if (params.seriesType === 'scatter') {
          return `<div style="font-weight:bold;margin-bottom:4px;">${params.name}</div>
                  <div style="color:#00D4AA;">客诉量: ${params.value[2]} 件</div>`
        }
        return params.name
      },
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#374151' }
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.2,
      label: {
        show: true,
        fontSize: 10,
        color: '#6B7280'
      },
      itemStyle: {
        areaColor: '#F9FAFB',
        borderColor: '#E5E7EB',
        borderWidth: 1
      },
      emphasis: {
        itemStyle: {
          areaColor: '#E8F5E9'
        }
      }
    },
    series: [
      {
        type: 'scatter',
        coordinateSystem: 'geo',
        data: mapData.map(item => ({
          name: item.name,
          value: [item.coord[0], item.coord[1], item.value],
          symbolSize: Math.sqrt(item.value) * 1.5,
          itemStyle: {
            color: item.value > 250 ? '#FF8C42' : item.value > 150 ? '#00D4AA' : '#81C784',
            borderColor: '#fff',
            borderWidth: 2,
            shadowBlur: 10,
            shadowColor: item.value > 250 ? 'rgba(255,140,66,0.4)' : 'rgba(0,212,170,0.4)'
          }
        })),
        emphasis: {
          scale: true,
          itemStyle: {
            shadowBlur: 20,
            shadowColor: 'rgba(0,212,170,0.6)'
          }
        }
      },
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        data: mapData.filter(item => item.value > 250).map(item => ({
          name: item.name,
          value: [item.coord[0], item.coord[1], item.value]
        })),
        symbolSize: 20,
        showEffectOn: 'render',
        rippleEffect: {
          brushType: 'stroke'
        },
        itemStyle: {
          color: '#FF8C42',
          shadowBlur: 10,
          shadowColor: 'rgba(255,140,66,0.5)'
        },
        zlevel: 1
      }
    ]
  })

    window.addEventListener('resize', () => {
      trendChartInstance.resize()
      pieChartInstance.resize()
      mapChartInstance.resize()
    })
  } else {
    window.addEventListener('resize', () => {
      trendChartInstance.resize()
      pieChartInstance.resize()
    })
  }
  } catch(e) {
    console.error('Chart init error:', e)
  }
}

onMounted(() => {
  animateNumber(stats.value.todayTickets)
  const checkAndInit = () => {
    if (document.getElementById('trendChart') && document.getElementById('mapChart')) {
      initCharts()
    } else {
      setTimeout(checkAndInit, 100)
    }
  }
  setTimeout(checkAndInit, 300)
})
</script>