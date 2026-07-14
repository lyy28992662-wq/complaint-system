<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-bold text-text">数据洞察中心</h2>
        <p class="text-sm text-text-light mt-1">客诉数据可视化分析与决策支持</p>
      </div>
      <div class="flex items-center gap-3">
        <div class="relative">
          <select class="appearance-none px-4 py-2 bg-white border border-border rounded-lg text-sm focus:border-aurora focus:outline-none">
            <option>今日</option>
            <option>本周</option>
            <option>本月</option>
            <option>本季度</option>
            <option>本年</option>
          </select>
          <ChevronDown class="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        <button class="px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors flex items-center gap-2">
          <Download class="w-4 h-4" />
          导出报告
        </button>
      </div>
    </div>

    <div class="grid grid-cols-4 gap-4">
      <div 
        v-for="(card, index) in kpiCards" 
        :key="card.title"
        class="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer animate-slide-up"
        :style="{ animationDelay: index * 50 + 'ms' }"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="text-text-light text-sm mb-1">{{ card.title }}</p>
            <div class="flex items-baseline gap-2">
              <span class="text-3xl font-bold text-text">{{ card.value }}</span>
              <span 
                :class="card.change >= 0 ? 'text-success' : 'text-danger'"
                class="text-xs flex items-center"
              >
                <TrendingUp v-if="card.change >= 0" class="w-3 h-3" />
                <TrendingDown v-else class="w-3 h-3" />
                {{ card.change >= 0 ? '+' : '' }}{{ card.change }}%
              </span>
            </div>
          </div>
          <div :class="card.iconBg" class="p-3 rounded-xl">
            <component :is="card.icon" :class="card.iconColor" class="w-6 h-6" />
          </div>
        </div>
        <div class="mt-4 h-8">
          <Sparkline :data="card.trend" :color="card.trendColor" />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-6">
      <div class="col-span-2 bg-white rounded-xl shadow-sm p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="font-semibold text-text">客诉趋势分析</h3>
          <div class="flex items-center gap-4">
            <button 
              v-for="period in periods" 
              :key="period"
              :class="selectedPeriod === period ? 'text-aurora bg-aurora/10' : 'text-text-light hover:text-text'"
              class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              @click="selectedPeriod = period"
            >
              {{ period }}
            </button>
          </div>
        </div>
        <div ref="trendChartRef" class="h-80"></div>
      </div>

      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="font-semibold text-text mb-6">故障类型分布</h3>
        <div ref="pieChartRef" class="h-64"></div>
        <div class="mt-4 space-y-3">
          <div 
            v-for="item in pieData" 
            :key="item.name"
            class="flex items-center justify-between"
          >
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: item.color }"></span>
              <span class="text-sm text-text">{{ item.name }}</span>
            </div>
            <span class="text-sm font-medium text-text">{{ item.value }}%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-6">
      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="font-semibold text-text mb-6">区域客诉分析</h3>
        <div class="bg-gradient-to-br from-amber/10 to-orange-50 rounded-xl p-4 mb-4">
          <p class="text-xs text-text-muted mb-1">客诉最多的区域</p>
          <p class="text-xl font-bold text-amber">{{ topRegion.name }}</p>
          <p class="text-sm text-text-light mt-1">{{ topRegion.count }} 件客诉</p>
        </div>
        <div class="space-y-3">
          <div 
            v-for="(region, index) in topRegions" 
            :key="index"
            class="flex items-center justify-between"
          >
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-bg-primary flex items-center justify-center text-xs font-bold text-text-muted">
                {{ index + 1 }}
              </span>
              <span class="text-sm text-text">{{ region.name }}</span>
            </div>
            <span class="text-sm font-medium text-aurora">{{ region.count }}</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm p-6">
        <h3 class="font-semibold text-text mb-6">智能分析建议</h3>
        <div class="space-y-4">
          <div 
            v-for="(suggestion, index) in suggestions" 
            :key="index"
            class="flex items-start gap-3 p-3 bg-bg-primary rounded-lg"
          >
            <div :class="suggestion.iconBg" class="p-2 rounded-lg">
              <component :is="suggestion.icon" class="w-4 h-4" />
            </div>
            <div>
              <p class="text-sm font-medium text-text">{{ suggestion.title }}</p>
              <p class="text-xs text-text-light mt-1">{{ suggestion.desc }}</p>
            </div>
          </div>
        </div>
        <button 
          class="w-full mt-4 px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors flex items-center justify-center gap-2"
          @click="showReportModal = true"
        >
          <FileText class="w-4 h-4" />
          查看完整分析报告
        </button>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm p-6">
      <h3 class="font-semibold text-text mb-6">客诉处理效率分析</h3>
      <div ref="efficiencyChartRef" class="h-60"></div>
    </div>
  </div>

  <div 
    v-if="showReportModal"
    class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6 animate-fade-in"
    @click.self="showReportModal = false"
  >
    <div class="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up">
      <div class="p-6 border-b border-border flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-aurora/10 flex items-center justify-center">
            <FileText class="w-5 h-5 text-aurora" />
          </div>
          <div>
            <h3 class="text-lg font-bold text-text">完整分析报告</h3>
            <p class="text-sm text-text-muted">生成时间：{{ new Date().toLocaleString('zh-CN') }}</p>
          </div>
        </div>
        <button 
          class="p-2 hover:bg-bg-hover rounded-lg transition-colors"
          @click="showReportModal = false"
        >
          <X class="w-5 h-5 text-text-muted" />
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-6">
        <div class="grid grid-cols-4 gap-4">
          <div class="bg-blue-50 rounded-xl p-4">
            <div class="flex items-center gap-2 text-blue-600 mb-2">
              <Calendar class="w-4 h-4" />
              <span class="text-xs font-medium">统计周期</span>
            </div>
            <p class="text-xl font-bold text-text">本周</p>
          </div>
          <div class="bg-green-50 rounded-xl p-4">
            <div class="flex items-center gap-2 text-green-600 mb-2">
              <Users class="w-4 h-4" />
              <span class="text-xs font-medium">覆盖区域</span>
            </div>
            <p class="text-xl font-bold text-text">20个城市</p>
          </div>
          <div class="bg-amber-50 rounded-xl p-4">
            <div class="flex items-center gap-2 text-amber-600 mb-2">
              <BarChart2 class="w-4 h-4" />
              <span class="text-xs font-medium">客诉总量</span>
            </div>
            <p class="text-xl font-bold text-text">2,847件</p>
          </div>
          <div class="bg-purple-50 rounded-xl p-4">
            <div class="flex items-center gap-2 text-purple-600 mb-2">
              <MapPin class="w-4 h-4" />
              <span class="text-xs font-medium">高发区域</span>
            </div>
            <p class="text-xl font-bold text-text">北京</p>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-6">
          <h4 class="font-semibold text-text mb-4">一、客诉趋势分析</h4>
          <div class="grid grid-cols-2 gap-6">
            <div>
              <p class="text-sm text-text-light mb-2">本周客诉量较上周增长 <span class="text-success font-medium">+12.5%</span></p>
              <p class="text-sm text-text-light">日均客诉量约 <span class="font-medium text-text">407件</span></p>
            </div>
            <div>
              <p class="text-sm text-text-light mb-2">一次解决率 <span class="text-success font-medium">89.2%</span>，达标</p>
              <p class="text-sm text-text-light">平均处理时长 <span class="text-aurora font-medium">2.3小时</span></p>
            </div>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-6">
          <h4 class="font-semibold text-text mb-4">二、故障类型分布</h4>
          <div class="space-y-3">
            <div v-for="item in pieData" :key="item.name" class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="w-3 h-3 rounded-full" :style="{ backgroundColor: item.color }"></span>
                <span class="text-sm text-text">{{ item.name }}</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-32 h-2 bg-border rounded-full overflow-hidden">
                  <div 
                    class="h-full rounded-full" 
                    :style="{ width: item.value + '%', backgroundColor: item.color }"
                  ></div>
                </div>
                <span class="text-sm font-medium text-text w-12 text-right">{{ item.value }}%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-6">
          <h4 class="font-semibold text-text mb-4">三、区域分布分析</h4>
          <div class="grid grid-cols-2 gap-6">
            <div>
              <p class="text-xs text-text-muted mb-3">客诉量TOP5城市</p>
              <div class="space-y-2">
                <div 
                  v-for="(region, index) in topRegions" 
                  :key="index"
                  class="flex items-center justify-between p-2 bg-white rounded-lg"
                >
                  <div class="flex items-center gap-2">
                    <span class="w-6 h-6 rounded-full bg-aurora/10 flex items-center justify-center text-xs font-bold text-aurora">
                      {{ index + 1 }}
                    </span>
                    <span class="text-sm text-text">{{ region.name }}</span>
                  </div>
                  <span class="text-sm font-medium text-text">{{ region.count }}件</span>
                </div>
              </div>
            </div>
            <div class="bg-amber/5 rounded-xl p-4">
              <p class="text-xs text-text-muted mb-2">重点关注区域</p>
              <p class="text-lg font-bold text-amber mb-2">{{ topRegion.name }}</p>
              <p class="text-sm text-text-light">客诉量最高，建议加强售后服务团队配置，优化故障响应流程。</p>
            </div>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-6">
          <h4 class="font-semibold text-text mb-4">四、智能优化建议</h4>
          <div class="space-y-4">
            <div 
              v-for="(suggestion, index) in suggestions" 
              :key="index"
              class="flex items-start gap-3 p-4 bg-white rounded-xl"
            >
              <div :class="suggestion.iconBg" class="p-2 rounded-lg flex-shrink-0">
                <component :is="suggestion.icon" class="w-4 h-4" />
              </div>
              <div>
                <p class="text-sm font-medium text-text">{{ suggestion.title }}</p>
                <p class="text-xs text-text-light mt-1">{{ suggestion.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 border-t border-border flex items-center justify-between">
        <button 
          class="px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors"
          @click="showReportModal = false"
        >
          关闭
        </button>
        <button class="px-6 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors flex items-center gap-2">
          <Download class="w-4 h-4" />
          导出报告
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import { ChevronDown, Download, TrendingUp, TrendingDown, 
  MessageSquare, Clock, CheckCircle, AlertTriangle,
  Sparkles, Zap, Target, FileText, X, Calendar, MapPin, Users, BarChart2
} from 'lucide-vue-next'
import Sparkline from '@/components/Sparkline.vue'

const trendChartRef = ref(null)
const pieChartRef = ref(null)
const efficiencyChartRef = ref(null)
const selectedPeriod = ref('本周')
const showReportModal = ref(false)

const periods = ['今日', '本周', '本月', '本季度']

const kpiCards = [
  { 
    title: '客诉总量', 
    value: '2,847', 
    change: 12.5, 
    icon: MessageSquare, 
    iconBg: 'bg-blue-50', 
    iconColor: 'text-blue-500',
    trendColor: '#3B82F6',
    trend: [65, 78, 90, 81, 95, 105, 120]
  },
  { 
    title: '平均处理时长', 
    value: '2.3h', 
    change: -8.2, 
    icon: Clock, 
    iconBg: 'bg-aurora/10', 
    iconColor: 'text-aurora',
    trendColor: '#00D4AA',
    trend: [4.2, 3.8, 3.5, 3.1, 2.8, 2.5, 2.3]
  },
  { 
    title: '一次解决率', 
    value: '89.2%', 
    change: 3.1, 
    icon: CheckCircle, 
    iconBg: 'bg-green-50', 
    iconColor: 'text-green-500',
    trendColor: '#10B981',
    trend: [82, 84, 85, 86, 87, 88, 89.2]
  },
  { 
    title: '高紧急占比', 
    value: '12.8%', 
    change: -5.3, 
    icon: AlertTriangle, 
    iconBg: 'bg-red-50', 
    iconColor: 'text-red-500',
    trendColor: '#EF4444',
    trend: [20, 18, 17, 16, 15, 14, 12.8]
  }
]

const pieData = [
  { name: '电池故障', value: 35, color: '#00D4AA' },
  { name: '屏幕问题', value: 25, color: '#FF8C42' },
  { name: '软件闪退', value: 20, color: '#3B82F6' },
  { name: '网络连接', value: 12, color: '#8B5CF6' },
  { name: '其他', value: 8, color: '#9CA3AF' }
]

const topRegion = { name: '北京', count: 356 }

const topRegions = [
  { name: '北京', count: 356 },
  { name: '上海', count: 312 },
  { name: '深圳', count: 289 },
  { name: '广州', count: 245 },
  { name: '杭州', count: 203 }
]

const analysisSuggestion = '北京地区客诉量最高，建议加强该区域的售后服务团队配置，优化故障响应流程，减少客户等待时间。'

const suggestions = [
  { 
    title: '电池故障客诉上升', 
    desc: '近7天电池故障类客诉增长23%，建议关注供应链质量', 
    icon: Sparkles, 
    iconBg: 'bg-amber-100 text-amber-600' 
  },
  { 
    title: '上海区域压力较大', 
    desc: '上海地区工单量较上周增加15%，建议增派客服人力', 
    icon: Zap, 
    iconBg: 'bg-blue-100 text-blue-600' 
  },
  { 
    title: '一次解决率达标', 
    desc: '本周一次解决率达89.2%，超出目标值4.2个百分点', 
    icon: Target, 
    iconBg: 'bg-green-100 text-green-600' 
  }
]

let trendChart = null
let pieChart = null
let efficiencyChart = null

const initTrendChart = () => {
  if (!trendChartRef.value) return
  trendChart = echarts.init(trendChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#374151' }
    },
    legend: {
      data: ['客诉量', '解决率', '平均时长'],
      bottom: 0,
      textStyle: { color: '#6B7280' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      axisLine: { lineStyle: { color: '#E5E7EB' } },
      axisLabel: { color: '#9CA3AF' }
    },
    yAxis: [
      { type: 'value', name: '客诉量', axisLabel: { color: '#9CA3AF' }, splitLine: { lineStyle: { color: '#F3F4F6' } } },
      { type: 'value', name: '解决率(%)', axisLabel: { color: '#9CA3AF' }, splitLine: { show: false } }
    ],
    series: [
      {
        name: '客诉量',
        type: 'line',
        smooth: true,
        data: [420, 380, 450, 520, 480, 580, 617],
        lineStyle: { color: '#00D4AA', width: 3 },
        itemStyle: { color: '#00D4AA' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,212,170,0.2)' },
            { offset: 1, color: 'rgba(0,212,170,0.05)' }
          ])
        }
      },
      {
        name: '解决率',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        data: [85, 87, 86, 88, 89, 90, 89.2],
        lineStyle: { color: '#FF8C42', width: 3 },
        itemStyle: { color: '#FF8C42' }
      }
    ]
  }
  trendChart.setOption(option)
}

const initPieChart = () => {
  if (!pieChartRef.value) return
  pieChart = echarts.init(pieChartRef.value)
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}%',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#374151' }
    },
    series: [
      {
        type: 'pie',
        radius: ['55%', '80%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: pieData
      }
    ]
  }
  pieChart.setOption(option)
}

const initEfficiencyChart = () => {
  if (!efficiencyChartRef.value) return
  efficiencyChart = echarts.init(efficiencyChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#E5E7EB',
      textStyle: { color: '#374151' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      axisLine: { lineStyle: { color: '#E5E7EB' } },
      axisLabel: { color: '#9CA3AF' }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#9CA3AF' },
      splitLine: { lineStyle: { color: '#F3F4F6' } }
    },
    series: [
      {
        name: '处理量',
        type: 'bar',
        data: [45, 30, 120, 280, 240, 180, 100],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#00D4AA' },
            { offset: 1, color: '#00BFA5' }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      },
      {
        name: '积压量',
        type: 'line',
        smooth: true,
        data: [15, 20, 45, 30, 25, 18, 10],
        lineStyle: { color: '#FF8C42', width: 2 },
        itemStyle: { color: '#FF8C42' }
      }
    ]
  }
  efficiencyChart.setOption(option)
}

onMounted(() => {
  nextTick(() => {
    initTrendChart()
    initPieChart()
    initEfficiencyChart()
  })
  window.addEventListener('resize', handleResize)
})

const handleResize = () => {
  trendChart?.resize()
  pieChart?.resize()
  efficiencyChart?.resize()
}

watch(selectedPeriod, () => {
  nextTick(() => {
    initTrendChart()
  })
})
</script>