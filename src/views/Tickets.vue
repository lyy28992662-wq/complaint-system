<template>
  <div class="flex h-[calc(100vh-8rem)] gap-4">
    <div class="w-[320px] bg-white rounded-xl shadow-sm flex flex-col">
      <div class="p-4 border-b border-border">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-text">客诉列表</h3>
          <span class="text-xs text-text-muted">{{ filteredTickets.length }} 条</span>
        </div>
        <div class="flex gap-2">
          <button
            v-for="filter in filters"
            :key="filter.value"
            :class="activeFilter === filter.value 
              ? 'bg-aurora text-white' 
              : 'bg-bg-primary text-text-light hover:bg-bg-hover'"
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
            @click="activeFilter = filter.value"
          >
            {{ filter.label }}
            <span v-if="filter.count" class="ml-1 opacity-70">{{ filter.count }}</span>
          </button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-3 space-y-2">
        <div
          v-for="(ticket, index) in filteredTickets"
          :key="ticket.id"
          :class="selectedTicket?.id === ticket.id 
            ? 'bg-aurora/5 ring-1 ring-aurora/30' 
            : 'hover:bg-bg-hover cursor-pointer'"
          class="p-3 rounded-xl transition-all animate-slide-up"
          :style="{ animationDelay: index * 30 + 'ms' }"
          @click="selectTicket(ticket)"
        >
          <div class="flex items-start gap-3">
            <div :class="priorityBarClass(ticket.priority)" class="w-1 h-10 rounded-full flex-shrink-0"></div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="font-medium text-text text-sm truncate">{{ ticket.customerName }}</span>
                <span class="text-xs text-text-muted font-mono">{{ ticket.orderNo }}</span>
              </div>
              <p class="text-xs text-text-light line-clamp-2 mb-2">{{ ticket.description }}</p>
              <div class="flex items-center justify-between">
                <span :class="statusClass(ticket.status)" class="px-2 py-0.5 rounded-full text-xs">
                  {{ statusText(ticket.status) }}
                </span>
                <span class="text-xs text-text-muted">{{ formatTime(ticket.submitTime) }}</span>
              </div>
            </div>
            <div v-if="ticket.images.length > 0" class="flex-shrink-0">
              <ImageIcon class="w-4 h-4 text-text-muted" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex-1 bg-white rounded-xl shadow-sm flex flex-col overflow-hidden">
      <div v-if="selectedTicket" class="flex-1 flex flex-col overflow-hidden">
        <div class="p-4 border-b border-border bg-bg-primary/50">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="font-bold text-text font-mono">{{ selectedTicket.id }}</span>
              <span :class="priorityBadgeClass(selectedTicket.priority)" class="px-2.5 py-1 rounded-full text-xs font-medium">
                {{ priorityText(selectedTicket.priority) }}
              </span>
            </div>
            <div class="flex items-center gap-2 text-xs text-text-muted">
              <Clock class="w-3 h-3" />
              <span>已处理 {{ processingTime }}</span>
            </div>
          </div>
        </div>

        <div class="flex-1 flex flex-col overflow-hidden">
          <div class="p-4 border-b border-border flex-shrink-0">
            <h4 class="text-sm font-semibold text-text mb-4 flex items-center gap-2">
              <MessageSquare class="w-4 h-4 text-aurora" />
              客诉原始信息
            </h4>
            <div class="bg-bg-primary rounded-xl p-4">
              <div class="flex items-start gap-3 mb-4">
                <div class="w-8 h-8 rounded-full bg-aurora/10 flex items-center justify-center flex-shrink-0">
                  <User class="w-4 h-4 text-aurora" />
                </div>
                <div>
                  <p class="text-sm font-medium text-text">{{ selectedTicket.customerName }}</p>
                  <p class="text-xs text-text-muted">{{ selectedTicket.submitTime }}</p>
                </div>
              </div>
              <p class="text-sm text-text-light bg-white rounded-lg p-3 mb-4">{{ selectedTicket.description }}</p>
              <div v-if="selectedTicket.images.length > 0" class="flex gap-2">
                <div
                  v-for="(img, index) in selectedTicket.images"
                  :key="index"
                  class="w-16 h-16 bg-bg-hover rounded-lg flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <ImageIcon class="w-6 h-6 text-text-muted" />
                </div>
              </div>
              <div v-if="selectedTicket.ocrResult" class="mt-4 p-3 bg-success/5 border border-success/20 rounded-lg">
                <p class="text-xs text-success font-medium">OCR铭牌识别结果</p>
                <p class="text-sm text-text mt-1">{{ selectedTicket.ocrResult }}</p>
              </div>
            </div>
          </div>

          <div class="flex-1 flex flex-col overflow-hidden min-h-0 bg-bg-primary/30">
            <div class="flex border-b border-border bg-white">
              <button
                v-for="tab in aiTabs"
                :key="tab.value"
                :class="activeAiTab === tab.value 
                  ? 'text-aurora border-b-2 border-aurora' 
                  : 'text-text-light hover:text-text'"
                class="px-4 py-3 text-sm font-medium transition-colors"
                @click="activeAiTab = tab.value"
              >
                <component :is="tab.icon" class="w-4 h-4 inline-block mr-2" />
                {{ tab.label }}
              </button>
            </div>
            <div class="flex-1 overflow-y-auto p-6">
              <div class="flex gap-6">
                <div class="w-14 flex flex-col items-center">
                  <div
                    v-for="(step, index) in aiSteps"
                    :key="step.id"
                    class="relative"
                  >
                    <div
                      :class="getStepClass(step.id)"
                      class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                    >
                      <span v-if="step.id <= currentAiStep">{{ index + 1 }}</span>
                      <Loader2 v-else class="w-5 h-5 animate-spin" />
                    </div>
                    <div 
                      v-if="index < aiSteps.length - 1"
                      :class="step.id <= currentAiStep ? 'bg-aurora' : 'bg-border'"
                      class="w-0.5 h-8 my-1"
                    ></div>
                  </div>
                </div>
                <div class="flex-1">
                  <div v-if="activeAiTab === 'extraction'" class="bg-white rounded-xl p-6">
                    <div class="flex items-center justify-between mb-4">
                      <h5 class="text-sm font-semibold text-text">结构化抽取结果</h5>
                      <button class="text-xs text-aurora hover:text-aurora-dark flex items-center gap-1">
                        <Copy class="w-3 h-3" />
                        复制JSON
                      </button>
                    </div>
                    <div class="grid grid-cols-2 gap-y-4 gap-x-6">
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">订单号</span>
                        <span class="text-sm text-text font-mono">{{ selectedTicket?.orderNo }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">产品型号</span>
                        <span class="text-sm text-text font-mono">{{ selectedTicket?.deviceModel }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">批次SN码</span>
                        <span class="text-sm text-text font-mono">{{ selectedTicket?.snCode }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">客户名称</span>
                        <span class="text-sm text-text font-mono">{{ selectedTicket?.customerName }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">故障类型</span>
                        <span class="text-sm text-text font-mono">{{ selectedTicket?.faultType }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="text-xs text-text-muted w-20">紧急等级</span>
                        <span class="text-sm text-text font-mono">{{ priorityText(selectedTicket?.priority) }}</span>
                      </div>
                    </div>
                  </div>

                  <div v-if="activeAiTab === 'routing'" class="space-y-4">
                    <div class="grid grid-cols-3 gap-4">
                      <div 
                        v-for="metric in businessMetrics" 
                        :key="metric.label"
                        class="bg-bg-primary rounded-xl p-4 text-center"
                      >
                        <div class="text-2xl font-bold" :class="metric.color">{{ metric.value }}</div>
                        <div class="text-xs text-text-muted mt-1">{{ metric.label }}</div>
                      </div>
                    </div>
                    <div class="bg-bg-primary rounded-xl p-4">
                      <h5 class="text-sm font-semibold text-text mb-4">业务影响评估</h5>
                      <div ref="radarChart" class="h-56"></div>
                    </div>
                    <div class="bg-bg-primary rounded-xl p-4">
                      <h5 class="text-sm font-semibold text-text mb-4">智能路由结果</h5>
                      <div class="flex items-center gap-6">
                        <div class="flex-1 text-center">
                          <div class="w-14 h-14 rounded-full bg-aurora/20 flex items-center justify-center mx-auto mb-2">
                            <span class="text-sm font-bold text-aurora">AI</span>
                          </div>
                          <p class="text-sm font-medium text-text">人工智能</p>
                          <p class="text-xs text-text-muted mt-1">智能分析</p>
                        </div>
                        <div class="flex flex-col items-center gap-1">
                          <ChevronRight class="w-5 h-5 text-aurora" />
                          <span class="text-xs text-aurora font-medium">匹配</span>
                        </div>
                        <div class="flex-1 text-center">
                          <div class="w-14 h-14 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-2">
                            <span class="text-xs font-bold text-secondary">{{ selectedTicket.assignedTo }}</span>
                          </div>
                          <p class="text-sm font-medium text-text">处理部门</p>
                          <p class="text-xs text-text-muted mt-1">{{ selectedTicket.assignedTo }}</p>
                        </div>
                      </div>
                      <div class="mt-4 p-3 bg-white rounded-lg">
                        <div class="flex items-center justify-between text-xs mb-2">
                          <span class="text-text-muted">匹配置信度</span>
                          <span class="text-aurora font-medium">92.5%</span>
                        </div>
                        <div class="h-2 bg-border rounded-full overflow-hidden">
                          <div class="h-full w-[92.5%] bg-gradient-to-r from-aurora to-aurora-dark rounded-full"></div>
                        </div>
                      </div>
                      <div class="mt-3 flex gap-2">
                        <span class="px-2 py-1 bg-aurora/10 text-aurora text-xs rounded">硬件故障</span>
                        <span class="px-2 py-1 bg-warning/10 text-warning text-xs rounded">在保期内</span>
                        <span class="px-2 py-1 bg-danger/10 text-danger text-xs rounded">高优先级</span>
                      </div>
                    </div>
                  </div>

                  <div v-if="activeAiTab === 'sop'" class="space-y-4">
                    <div class="flex gap-4">
                      <div class="w-40 bg-bg-primary rounded-xl p-3">
                        <h5 class="text-xs font-semibold text-text mb-2">匹配SOP文档</h5>
                        <ul class="space-y-1">
                          <li
                            v-for="sop in matchedSOPs"
                            :key="sop.id"
                            :class="selectedSOP?.id === sop.id ? 'bg-aurora/10 text-aurora' : 'text-text-light hover:bg-bg-hover'"
                            class="px-2 py-1.5 rounded-lg text-xs cursor-pointer transition-colors"
                            @click="selectedSOP = sop"
                          >
                            {{ sop.title }}
                          </li>
                        </ul>
                      </div>
                      <div class="flex-1 bg-bg-primary rounded-xl p-4">
                        <div v-if="selectedSOP" class="space-y-3">
                          <h5 class="text-sm font-semibold text-text">{{ selectedSOP.title }}</h5>
                          <p class="text-sm text-text-light">{{ selectedSOP.content }}</p>
                          <div v-if="selectedSOP.attachments.length > 0" class="flex gap-2">
                            <span
                              v-for="file in selectedSOP.attachments"
                              :key="file"
                              class="text-xs bg-white px-2 py-1 rounded"
                            >
                              {{ file }}
                            </span>
                          </div>
                        </div>
                        <div v-else class="h-full flex items-center justify-center text-text-muted text-sm">
                          请选择SOP文档
                        </div>
                      </div>
                    </div>
                    <button class="w-full py-2 bg-aurora/10 text-aurora rounded-lg text-sm font-medium hover:bg-aurora/20 transition-colors flex items-center justify-center gap-2">
                      <Send class="w-4 h-4" />
                      一键下发至客户
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="p-4 border-t border-border bg-bg-primary/50">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-aurora/10 flex items-center justify-center">
                <User class="w-4 h-4 text-aurora" />
              </div>
              <span class="text-sm text-text">当前处理人：管理员</span>
            </div>
            <div class="flex items-center gap-3">
              <button class="px-4 py-2 border border-amber text-amber rounded-lg text-sm font-medium hover:bg-amber/5 transition-colors">
                人工复核
              </button>
              <button class="px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors glow-aurora">
                确认出单
              </button>
              <button class="px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors">
                转派
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <FileText class="w-16 h-16 text-text-muted mx-auto mb-4" />
          <p class="text-text-light">请选择一条客诉查看详情</p>
        </div>
      </div>
    </div>

    <div class="w-[380px] bg-white rounded-xl shadow-sm flex flex-col">
      <div class="p-4 border-b border-border">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-text">工单出单面板</h3>
          <span class="text-xs bg-aurora/10 text-aurora px-2 py-0.5 rounded-full">自动生成</span>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <div class="bg-bg-primary rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <h5 class="text-xs font-semibold text-text-muted">工单预览</h5>
            <button class="text-xs text-aurora hover:text-aurora-dark">展开</button>
          </div>
          <div class="space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <span class="text-text-muted w-20">工单编号</span>
              <span class="text-text font-mono">{{ selectedTicket?.id }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-text-muted w-20">客户</span>
              <span class="text-text">{{ selectedTicket?.customerName }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-text-muted w-20">产品型号</span>
              <span class="text-text">{{ selectedTicket?.deviceModel }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-text-muted w-20">紧急度</span>
              <span :class="priorityBadgeClass(selectedTicket?.priority)" class="px-2 py-0.5 rounded-full text-xs">
                {{ priorityText(selectedTicket?.priority) }}
              </span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-text-muted w-20">质保状态</span>
              <span :class="selectedTicket?.warrantyStatus === '在保' ? 'text-success' : 'text-warning'">
                {{ selectedTicket?.warrantyStatus }}
              </span>
            </div>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <h5 class="text-xs font-semibold text-text-muted">自动回复预览</h5>
            <button class="text-xs text-aurora hover:text-aurora-dark flex items-center gap-1">
              <Edit3 class="w-3 h-3" />
              编辑
            </button>
          </div>
          <p class="text-sm text-text-light">{{ selectedTicket?.autoReply }}</p>
        </div>

        <div class="bg-bg-primary rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <h5 class="text-xs font-semibold text-text-muted">附件</h5>
            <button class="text-xs text-aurora hover:text-aurora-dark flex items-center gap-1">
              <Plus class="w-3 h-3" />
              添加
            </button>
          </div>
          <div v-if="selectedTicket?.images?.length > 0" class="flex gap-2">
            <div
              v-for="(img, index) in selectedTicket.images"
              :key="index"
              class="w-12 h-12 bg-white rounded-lg flex items-center justify-center"
            >
              <ImageIcon class="w-5 h-5 text-text-muted" />
            </div>
          </div>
          <div v-else class="text-xs text-text-muted">暂无附件</div>
        </div>
      </div>

      <div class="p-4 border-t border-border">
        <div 
          v-if="showSuccess"
          class="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center rounded-xl animate-fade-in"
        >
          <div class="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
            <CheckCircle class="w-8 h-8 text-success" />
          </div>
          <p class="text-lg font-bold text-text mb-2">工单已生成</p>
          <p class="text-sm text-text-muted font-mono">编号 {{ successTicketId }}</p>
          <div class="flex gap-1 mt-4">
            <span 
              v-for="i in 20" 
              :key="i" 
              class="w-1.5 h-1.5 rounded-full animate-sparkle"
              :style="{ 
                backgroundColor: ['#00D4AA', '#FF8C42', '#4CC2E8'][i % 3],
                animationDelay: i * 50 + 'ms'
              }"
            ></span>
          </div>
        </div>
        <button 
          v-if="!showSuccess"
          :class="isSubmitting ? 'opacity-70 cursor-not-allowed' : ''"
          class="w-full py-3 bg-aurora text-white rounded-xl font-medium hover:bg-aurora-dark transition-colors glow-aurora flex items-center justify-center gap-2"
          @click="submitTicket"
          :disabled="isSubmitting"
        >
          <Loader2 v-if="isSubmitting" class="w-4 h-4 animate-spin" />
          {{ isSubmitting ? '提交中...' : '提交归档' }}
        </button>
        <button class="w-full mt-3 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors">
          保存草稿
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import { 
  MessageSquare, User, Clock, Image as ImageIcon, Copy, ChevronRight, 
  Loader2, FileText, Edit3, Plus, Send, CheckCircle
} from 'lucide-vue-next'
import { tickets } from '@/data/mockData'

const activeFilter = ref('all')
const selectedTicket = ref(null)
const activeAiTab = ref('extraction')
const currentAiStep = ref(4)
const selectedSOP = ref(null)
const isSubmitting = ref(false)
const showSuccess = ref(false)
const successTicketId = ref('')
const processingTime = ref('0min 0s')

let timer = null
let radarChartInstance = null

const filters = computed(() => [
  { label: '全部', value: 'all', count: tickets.length },
  { label: '低紧急', value: 'low', count: tickets.filter(t => t.priority === 'low').length },
  { label: '中紧急', value: 'medium', count: tickets.filter(t => t.priority === 'medium').length },
  { label: '高紧急', value: 'high', count: tickets.filter(t => t.priority === 'high').length }
])

const filteredTickets = computed(() => {
  if (activeFilter.value === 'all') return tickets
  return tickets.filter(t => t.priority === activeFilter.value)
})

const aiTabs = [
  { label: '结构化抽取', value: 'extraction', icon: FileText },
  { label: '定级与路由', value: 'routing', icon: ChevronRight },
  { label: 'SOP处置方案', value: 'sop', icon: Send }
]

const aiSteps = [
  { id: 1, label: '解析中' },
  { id: 2, label: '定级中' },
  { id: 3, label: '匹配SOP' },
  { id: 4, label: '生成回复' }
]

const extractedData = computed(() => ({
  orderNo: { label: '订单号', value: selectedTicket.value?.orderNo },
  deviceModel: { label: '产品型号', value: selectedTicket.value?.deviceModel },
  snCode: { label: '批次SN码', value: selectedTicket.value?.snCode },
  customerName: { label: '客户名称', value: selectedTicket.value?.customerName },
  faultType: { label: '故障类型', value: selectedTicket.value?.faultType },
  priority: { label: '紧急等级', value: priorityText(selectedTicket.value?.priority) }
}))

const uniqueExtractedData = computed(() => {
  const seen = new Set()
  const result = {}
  Object.keys(extractedData.value).forEach(key => {
    const value = extractedData.value[key]
    const keyStr = JSON.stringify(value)
    if (!seen.has(keyStr)) {
      seen.add(keyStr)
      result[key] = value
    }
  })
  return result
})

const businessMetrics = [
  { label: '安全隐患评分', value: '85', color: 'text-danger' },
  { label: '停工损失评分', value: '60', color: 'text-warning' },
  { label: '群体风险评分', value: '30', color: 'text-success' }
]

const matchedSOPs = [
  { id: 1, title: '屏幕花屏处置方案', content: '屏幕花屏可能是显示模块接触不良。请先尝试重启设备，若问题仍存在，请联系技术支持热线400-888-8888', attachments: ['说明书.pdf'] },
  { id: 2, title: '硬件故障处理流程', content: '硬件故障需要返厂维修。我们将安排上门取件，请准备好设备及配件', attachments: ['维修流程.pdf'] },
  { id: 3, title: '安全隐患处理指南', content: '设备出现安全隐患时，请立即断电并远离设备。安全工程师将尽快与您联系处理', attachments: ['安全指南.pdf'] }
]

const selectTicket = (ticket) => {
  selectedTicket.value = ticket
  currentAiStep.value = 1
  startAiAnimation()
  startTimer()
}

const startAiAnimation = () => {
  let step = 1
  const interval = setInterval(() => {
    if (step <= 4) {
      currentAiStep.value = step
      step++
    } else {
      clearInterval(interval)
    }
  }, 800)
}

const startTimer = () => {
  let seconds = 0
  timer = setInterval(() => {
    seconds++
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    processingTime.value = `${mins}min ${secs}s`
  }, 1000)
}

const submitTicket = () => {
  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    showSuccess.value = true
    successTicketId.value = selectedTicket.value?.id || 'CS-20260713-1024'
    setTimeout(() => {
      showSuccess.value = false
    }, 3000)
  }, 1500)
}

const getStepClass = (step) => {
  if (step < currentAiStep.value) {
    return 'bg-aurora text-white'
  } else if (step === currentAiStep.value) {
    return 'bg-aurora text-white animate-pulse'
  }
  return 'bg-border text-text-muted'
}

const priorityBarClass = (priority) => {
  const classes = { high: 'bg-danger', medium: 'bg-warning', low: 'bg-success' }
  return classes[priority] || ''
}

const priorityBadgeClass = (priority) => {
  const classes = {
    high: 'bg-danger/10 text-danger',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-success/10 text-success'
  }
  return classes[priority] || ''
}

const priorityText = (priority) => {
  const texts = { high: '高优先级', medium: '中优先级', low: '低优先级' }
  return texts[priority] || ''
}

const statusClass = (status) => {
  const classes = {
    pending: 'bg-blue-100 text-blue-600',
    processing: 'bg-amber/10 text-amber',
    closed: 'bg-success/10 text-success'
  }
  return classes[status] || ''
}

const statusText = (status) => {
  const texts = { pending: '待处理', processing: '处理中', closed: '已闭环' }
  return texts[status] || ''
}

const formatTime = (time) => {
  const date = new Date(time)
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

const initRadarChart = () => {
  if (!radarChartInstance) {
    nextTick(() => {
      radarChartInstance = echarts.init(document.querySelector('.radar-chart-ref'))
    })
  }
}

watch(selectedTicket, () => {
  nextTick(() => {
    if (radarChartInstance) {
      radarChartInstance.dispose()
    }
    setTimeout(() => {
      const chartEl = document.querySelector('.radar-chart-ref')
      if (chartEl) {
        radarChartInstance = echarts.init(chartEl)
        radarChartInstance.setOption({
          radar: {
            indicator: [
              { name: '安全隐患', max: 100 },
              { name: '停工损失', max: 100 },
              { name: '群体风险', max: 100 },
              { name: '业务影响', max: 100 },
              { name: '处理难度', max: 100 }
            ],
            shape: 'polygon',
            splitNumber: 4,
            axisName: { color: '#666', fontSize: 12 },
            splitLine: { lineStyle: { color: '#E5E7EB' } },
            splitArea: { show: true, areaStyle: { color: ['rgba(0, 212, 170, 0.05)', 'rgba(0, 212, 170, 0.1)'] } },
            axisLine: { lineStyle: { color: '#E5E7EB' } }
          },
          series: [{
            type: 'radar',
            data: [{
              value: [85, 60, 30, 70, 55],
              name: '业务影响评估',
              symbol: 'circle',
              symbolSize: 6,
              lineStyle: { color: '#00D4AA', width: 2 },
              areaStyle: { color: 'rgba(0, 212, 170, 0.2)' },
              itemStyle: { color: '#00D4AA' }
            }]
          }]
        })
      }
    }, 100)
  })
})

onMounted(() => {
  initRadarChart()
})
</script>