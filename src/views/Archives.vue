<template>
  <div class="flex gap-6">
    <div class="w-64 bg-white rounded-xl shadow-sm p-4">
      <h3 class="font-semibold text-text mb-4 flex items-center gap-2">
        <Filter class="w-5 h-5 text-aurora" />
        高级筛选
      </h3>
      
      <div class="space-y-4">
        <div>
          <label class="text-xs text-text-muted block mb-2">时间范围</label>
          <div class="space-y-2">
            <el-date-picker
              v-model="filters.startDate"
              type="date"
              placeholder="选择开始日期"
              value-format="YYYY-MM-DD"
              class="w-full"
              style="width: 100%"
            />
            <el-date-picker
              v-model="filters.endDate"
              type="date"
              placeholder="选择结束日期"
              value-format="YYYY-MM-DD"
              class="w-full"
              style="width: 100%"
            />
            <div class="flex gap-2">
              <button
                v-for="preset in datePresets"
                :key="preset.value"
                :class="filters.datePreset === preset.value 
                  ? 'bg-aurora/10 text-aurora' 
                  : 'bg-bg-primary text-text-light hover:bg-bg-hover'"
                class="flex-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors"
                @click="applyDatePreset(preset.value)"
              >
                {{ preset.label }}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label class="text-xs text-text-muted block mb-2">紧急度</label>
          <div class="space-y-2">
            <label 
              v-for="option in priorityOptions" 
              :key="option.value"
              class="flex items-center gap-2 cursor-pointer"
            >
              <input 
                type="checkbox" 
                v-model="filters.priorities"
                :value="option.value"
                class="w-4 h-4 rounded border-border text-aurora focus:ring-aurora/30"
              />
              <span class="text-sm text-text">{{ option.label }}</span>
            </label>
          </div>
        </div>

        <div>
          <label class="text-xs text-text-muted block mb-2">产品型号</label>
          <select 
            v-model="filters.deviceModel"
            class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none"
          >
            <option value="">全部型号</option>
            <option value="BJ-2026-A01">BJ-2026-A01</option>
            <option value="BJ-2026-B02">BJ-2026-B02</option>
            <option value="BJ-2026-C03">BJ-2026-C03</option>
            <option value="BJ-2026-D04">BJ-2026-D04</option>
          </select>
        </div>

        <div>
          <label class="text-xs text-text-muted block mb-2">质保状态</label>
          <div class="flex gap-2">
            <button
              v-for="option in warrantyOptions"
              :key="option.value"
              :class="filters.warrantyStatus === option.value 
                ? 'bg-aurora/10 text-aurora' 
                : 'bg-bg-primary text-text-light hover:bg-bg-hover'"
              class="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              @click="filters.warrantyStatus = option.value"
            >
              {{ option.label }}
            </button>
          </div>
        </div>

        <div>
          <label class="text-xs text-text-muted block mb-2">处理状态</label>
          <div class="flex gap-2 flex-wrap">
            <button
              v-for="option in statusOptions"
              :key="option.value"
              :class="filters.status === option.value 
                ? 'bg-aurora/10 text-aurora' 
                : 'bg-bg-primary text-text-light hover:bg-bg-hover'"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              @click="filters.status = option.value"
            >
              {{ option.label }}
            </button>
          </div>
        </div>

        <div class="flex gap-3 pt-4 border-t border-border">
          <button 
            class="flex-1 px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors"
            @click="resetFilters"
          >
            重置
          </button>
          <button 
            class="flex-1 px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors"
            @click="applyFilters"
          >
            筛选
          </button>
        </div>
      </div>
    </div>

    <div class="flex-1">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-bold text-text">工单归档与追溯</h2>
          <p class="text-sm text-text-light mt-1">共 {{ filteredTickets.length }} 条记录</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="px-4 py-2 bg-aurora/10 text-aurora rounded-lg text-sm font-medium hover:bg-aurora/20 transition-colors flex items-center gap-2">
            <Download class="w-4 h-4" />
            导出CSV
          </button>
          <button class="px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors flex items-center gap-2">
            <RefreshCw class="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-bg-primary sticky top-0">
              <tr>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">工单编号</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">客户</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">产品型号</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">故障分类</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">紧急度</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">处理人</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">状态</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">创建时间</th>
                <th class="px-6 py-4 text-left text-sm font-medium text-text-light">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="(ticket, index) in filteredTickets" 
                :key="ticket.id"
                class="border-b border-border hover:bg-bg-hover transition-colors cursor-pointer animate-slide-up"
                :style="{ animationDelay: index * 20 + 'ms' }"
                @click="openDetail(ticket)"
              >
                <td class="px-6 py-4">
                  <span class="font-medium text-text font-mono">{{ ticket.id }}</span>
                </td>
                <td class="px-6 py-4 text-text-light">{{ ticket.customerName }}</td>
                <td class="px-6 py-4 text-text">{{ ticket.deviceModel }}</td>
                <td class="px-6 py-4 text-text-light">{{ ticket.faultType }}</td>
                <td class="px-6 py-4">
                  <span 
                    :class="priorityClass(ticket.priority)"
                    class="px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap"
                  >
                    {{ priorityText(ticket.priority) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-text-light">{{ ticket.assignedTo }}</td>
                <td class="px-6 py-4">
                  <span :class="statusClass(ticket.status)" class="px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                    {{ statusText(ticket.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-text-light text-sm">{{ ticket.submitTime }}</td>
                <td class="px-6 py-4">
                  <button class="text-aurora hover:text-aurora-dark text-sm font-medium flex items-center gap-1">
                    <Eye class="w-4 h-4" />
                    查看详情
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="px-6 py-4 border-t border-border flex items-center justify-between">
          <div class="text-sm text-text-muted">
            显示 {{ Math.min(pageSize, filteredTickets.length) }} 条，共 {{ filteredTickets.length }} 条
          </div>
          <div class="flex items-center gap-2">
            <select 
              v-model="pageSize"
              class="px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none"
            >
              <option :value="20">20条/页</option>
              <option :value="50">50条/页</option>
              <option :value="100">100条/页</option>
            </select>
            <div class="flex items-center gap-1">
              <button 
                :disabled="currentPage === 1"
                class="p-2 rounded-lg border border-border hover:bg-bg-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                @click="currentPage--"
              >
                <ChevronLeft class="w-4 h-4" />
              </button>
              <span class="px-3 py-1 text-sm text-text">{{ currentPage }}</span>
              <button 
                :disabled="currentPage >= totalPages"
                class="p-2 rounded-lg border border-border hover:bg-bg-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                @click="currentPage++"
              >
                <ChevronRight class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-drawer 
      v-model="drawerVisible" 
      :size="500" 
      title="工单详情"
      :destroy-on-close="true"
      class="archive-drawer"
    >
      <div v-if="selectedTicket" class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-text font-mono">{{ selectedTicket.id }}</h3>
            <p class="text-sm text-text-muted mt-1">{{ selectedTicket.submitTime }}</p>
          </div>
          <span :class="priorityBadgeClass(selectedTicket.priority)" class="px-3 py-1 rounded-full text-sm font-medium">
            {{ priorityText(selectedTicket.priority) }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-bg-primary rounded-xl p-4">
            <label class="text-xs text-text-muted">客户名称</label>
            <p class="font-medium text-text mt-1">{{ selectedTicket.customerName }}</p>
          </div>
          <div class="bg-bg-primary rounded-xl p-4">
            <label class="text-xs text-text-muted">联系方式</label>
            <p class="font-medium text-text mt-1">{{ selectedTicket.phone }}</p>
          </div>
          <div class="bg-bg-primary rounded-xl p-4">
            <label class="text-xs text-text-muted">订单号</label>
            <p class="font-medium text-text mt-1">{{ selectedTicket.orderNo }}</p>
          </div>
          <div class="bg-bg-primary rounded-xl p-4">
            <label class="text-xs text-text-muted">产品型号</label>
            <p class="font-medium text-text mt-1">{{ selectedTicket.deviceModel }}</p>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-4">
          <label class="text-xs text-text-muted">故障描述</label>
          <p class="text-text mt-2">{{ selectedTicket.description }}</p>
        </div>

        <div v-if="selectedTicket.images.length > 0" class="bg-bg-primary rounded-xl p-4">
          <label class="text-xs text-text-muted">多模态证据</label>
          <div class="flex gap-3 mt-3">
            <div 
              v-for="(img, index) in selectedTicket.images" 
              :key="index"
              class="w-20 h-20 bg-white rounded-lg flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
            >
              <ImageIcon class="w-8 h-8 text-text-muted" />
            </div>
          </div>
        </div>

        <div class="bg-bg-primary rounded-xl p-4">
          <label class="text-xs text-text-muted">处理流程</label>
          <div class="relative mt-4">
            <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
            <div class="space-y-6">
              <div class="flex gap-4 relative">
                <div class="w-8 h-8 rounded-full bg-aurora/20 flex items-center justify-center flex-shrink-0 z-10">
                  <Clock class="w-4 h-4 text-aurora" />
                </div>
                <div>
                  <p class="text-sm font-medium text-text">工单创建</p>
                  <p class="text-xs text-text-muted">{{ selectedTicket.submitTime }}</p>
                </div>
              </div>
              <div class="flex gap-4 relative">
                <div class="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 z-10">
                  <Cpu class="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <p class="text-sm font-medium text-text">AI智能分析</p>
                  <p class="text-xs text-text-muted">{{ selectedTicket.submitTime }}</p>
                </div>
              </div>
              <div class="flex gap-4 relative">
                <div class="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0 z-10">
                  <CheckCircle class="w-4 h-4 text-success" />
                </div>
                <div>
                  <p class="text-sm font-medium text-text">处理完成</p>
                  <p class="text-xs text-text-muted">{{ selectedTicket.submitTime }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex gap-3 pt-4 border-t border-border">
          <button class="flex-1 px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors">
            关闭
          </button>
          <button class="flex-1 px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors">
            重新处理
          </button>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  Filter, Download, RefreshCw, Eye, ChevronLeft, ChevronRight, 
  Image as ImageIcon, Clock, Cpu, CheckCircle 
} from 'lucide-vue-next'
import { tickets } from '@/data/mockData'

const drawerVisible = ref(false)
const selectedTicket = ref(null)
const currentPage = ref(1)
const pageSize = ref(20)

const filters = ref({
  startDate: '',
  endDate: '',
  datePreset: '',
  priorities: [],
  deviceModel: '',
  warrantyStatus: '',
  status: ''
})

const datePresets = [
  { label: '今日', value: 'today' },
  { label: '近7天', value: 'week' },
  { label: '本月', value: 'month' }
]

const priorityOptions = [
  { label: '高优先级', value: 'high' },
  { label: '中优先级', value: 'medium' },
  { label: '低优先级', value: 'low' }
]

const warrantyOptions = [
  { label: '全部', value: '' },
  { label: '在保', value: '在保' },
  { label: '过保', value: '过保' }
]

const statusOptions = [
  { label: '全部', value: '' },
  { label: '待处理', value: 'pending' },
  { label: '处理中', value: 'processing' },
  { label: '已闭环', value: 'closed' }
]

const filteredTickets = computed(() => {
  let result = [...tickets]
  
  if (filters.value.priorities.length > 0) {
    result = result.filter(t => filters.value.priorities.includes(t.priority))
  }
  
  if (filters.value.deviceModel) {
    result = result.filter(t => t.deviceModel === filters.value.deviceModel)
  }
  
  if (filters.value.warrantyStatus) {
    result = result.filter(t => t.warrantyStatus === filters.value.warrantyStatus)
  }
  
  if (filters.value.status) {
    result = result.filter(t => t.status === filters.value.status)
  }
  
  return result
})

const totalPages = computed(() => Math.ceil(filteredTickets.value.length / pageSize.value))

const openDetail = (ticket) => {
  selectedTicket.value = ticket
  drawerVisible.value = true
}

const resetFilters = () => {
  filters.value = {
    startDate: '',
    endDate: '',
    datePreset: '',
    priorities: [],
    deviceModel: '',
    warrantyStatus: '',
    status: ''
  }
}

const applyFilters = () => {
  currentPage.value = 1
}

const applyDatePreset = (preset) => {
  const today = new Date()
  filters.value.datePreset = preset
  
  if (preset === 'today') {
    filters.value.startDate = today.toISOString().split('T')[0]
    filters.value.endDate = today.toISOString().split('T')[0]
  } else if (preset === 'week') {
    const oneWeekAgo = new Date(today)
    oneWeekAgo.setDate(today.getDate() - 7)
    filters.value.startDate = oneWeekAgo.toISOString().split('T')[0]
    filters.value.endDate = today.toISOString().split('T')[0]
  } else if (preset === 'month') {
    const oneMonthAgo = new Date(today)
    oneMonthAgo.setMonth(today.getMonth() - 1)
    filters.value.startDate = oneMonthAgo.toISOString().split('T')[0]
    filters.value.endDate = today.toISOString().split('T')[0]
  }
}

const priorityClass = (priority) => {
  const classes = {
    high: 'bg-danger/10 text-danger',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-success/10 text-success'
  }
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
</script>