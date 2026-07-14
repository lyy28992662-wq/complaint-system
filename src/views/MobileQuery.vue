<template>
  <div class="min-h-screen bg-bg-primary">
    <header class="bg-white border-b border-border px-4 py-4 flex items-center gap-3">
      <button class="w-10 h-10 rounded-full hover:bg-bg-hover flex items-center justify-center" @click="$router.back()">
        <ArrowLeft class="w-5 h-5 text-text" />
      </button>
      <h1 class="text-lg font-bold text-text">查询进度</h1>
    </header>

    <main class="px-4 py-6">
      <div class="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <div class="relative">
          <Search class="w-5 h-5 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            v-model="searchKeyword"
            type="text" 
            placeholder="请输入工单号或手机号查询" 
            class="w-full pl-12 pr-14 py-3.5 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none"
          />
          <button 
            :disabled="!searchKeyword"
            :class="searchKeyword ? 'text-aurora' : 'text-text-muted'"
            class="absolute right-4 top-1/2 -translate-y-1/2"
            @click="searchTickets"
          >
            <Search class="w-5 h-5" />
          </button>
        </div>
        <div class="flex items-center gap-4 mt-4">
          <button 
            v-for="filter in filters" 
            :key="filter.value"
            :class="activeFilter === filter.value ? 'bg-aurora/10 text-aurora' : 'bg-bg-primary text-text-muted'"
            class="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            @click="activeFilter = filter.value"
          >
            {{ filter.label }}
          </button>
        </div>
      </div>

      <div v-if="searchResults.length > 0" class="space-y-4 mb-24">
        <div 
          v-for="ticket in searchResults" 
          :key="ticket.id"
          class="bg-white rounded-2xl shadow-sm overflow-hidden"
          @click="selectTicket(ticket)"
        >
          <div class="p-5">
            <div class="flex items-start justify-between mb-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm font-medium text-text">工单编号</span>
                  <span class="text-sm font-bold text-aurora">{{ ticket.id }}</span>
                </div>
                <h3 class="text-base font-semibold text-text mt-2">{{ ticket.title }}</h3>
              </div>
              <span :class="statusClass(ticket.status)" class="text-xs px-3 py-1.5 rounded-full font-medium">
                {{ ticket.status }}
              </span>
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-1">
                <User class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted">{{ ticket.customer }}</span>
              </div>
              <div class="flex items-center gap-1">
                <Clock class="w-4 h-4 text-text-muted" />
                <span class="text-xs text-text-muted">{{ ticket.time }}</span>
              </div>
            </div>
          </div>
          <div class="px-5 pb-5">
            <div class="relative">
              <div class="absolute left-2 top-0 bottom-0 w-0.5 bg-border"></div>
              <div class="space-y-4">
                <div 
                  v-for="(step, index) in ticket.timeline" 
                  :key="index"
                  class="flex items-start gap-4 relative"
                >
                  <div 
                    :class="step.completed ? 'bg-aurora' : step.current ? 'bg-warning' : 'bg-border'"
                    class="w-4 h-4 rounded-full flex-shrink-0 z-10"
                  ></div>
                  <div class="flex-1">
                    <p :class="step.completed ? 'text-text font-medium' : step.current ? 'text-text font-medium' : 'text-text-muted'" class="text-sm">
                      {{ step.title }}
                    </p>
                    <p class="text-xs text-text-muted mt-0.5">{{ step.time }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <div class="w-20 h-20 bg-bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <Search class="w-8 h-8 text-text-muted" />
        </div>
        <h3 class="text-lg font-semibold text-text mb-2">暂无查询结果</h3>
        <p class="text-sm text-text-muted">请输入工单号或手机号进行查询</p>
        <button 
          class="mt-6 px-6 py-2.5 bg-aurora text-white rounded-xl font-medium hover:bg-aurora-dark transition-colors"
          @click="$router.push('/mobile/submit')"
        >
          提交新工单
        </button>
      </div>
    </main>

    <div v-if="selectedTicket" class="fixed inset-0 bg-black/50 flex items-end z-50">
      <div class="bg-white rounded-t-3xl w-full max-h-[85vh] overflow-y-auto animate-slide-up">
        <div class="sticky top-0 bg-white border-b border-border px-5 py-4 flex items-center justify-between">
          <h2 class="text-lg font-bold text-text">工单详情</h2>
          <button class="w-10 h-10 rounded-full hover:bg-bg-hover flex items-center justify-center" @click="selectedTicket = null">
            <X class="w-5 h-5 text-text" />
          </button>
        </div>
        <div class="px-5 py-6 space-y-6">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span :class="statusClass(selectedTicket.status)" class="text-xs px-3 py-1.5 rounded-full font-medium">
                {{ selectedTicket.status }}
              </span>
              <span :class="priorityClass(selectedTicket.priority)" class="text-xs px-3 py-1.5 rounded-full font-medium">
                {{ priorityText(selectedTicket.priority) }}
              </span>
            </div>
            <h3 class="text-xl font-bold text-text">{{ selectedTicket.title }}</h3>
            <p class="text-sm text-text-muted mt-2">{{ selectedTicket.id }}</p>
          </div>

          <div class="bg-bg-primary rounded-xl p-4">
            <h4 class="text-sm font-semibold text-text mb-3">客户信息</h4>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-xs text-text-muted">姓名</p>
                <p class="text-sm font-medium text-text">{{ selectedTicket.customer }}</p>
              </div>
              <div>
                <p class="text-xs text-text-muted">手机号</p>
                <p class="text-sm font-medium text-text">{{ selectedTicket.phone }}</p>
              </div>
              <div>
                <p class="text-xs text-text-muted">产品型号</p>
                <p class="text-sm font-medium text-text">{{ selectedTicket.product }}</p>
              </div>
              <div>
                <p class="text-xs text-text-muted">所在地区</p>
                <p class="text-sm font-medium text-text">{{ selectedTicket.location }}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-semibold text-text mb-3">故障描述</h4>
            <p class="text-sm text-text leading-relaxed">{{ selectedTicket.description }}</p>
          </div>

          <div>
            <h4 class="text-sm font-semibold text-text mb-3">处理进度</h4>
            <div class="relative">
              <div class="absolute left-2 top-0 bottom-0 w-0.5 bg-border"></div>
              <div class="space-y-5">
                <div 
                  v-for="(step, index) in selectedTicket.timeline" 
                  :key="index"
                  class="flex items-start gap-4 relative"
                >
                  <div 
                    :class="step.completed ? 'bg-aurora' : step.current ? 'bg-warning' : 'bg-border'"
                    class="w-4 h-4 rounded-full flex-shrink-0 z-10"
                  ></div>
                  <div class="flex-1">
                    <p :class="step.completed ? 'text-text font-medium' : step.current ? 'text-text font-medium' : 'text-text-muted'" class="text-sm">
                      {{ step.title }}
                    </p>
                    <p class="text-xs text-text-muted mt-0.5">{{ step.time }}</p>
                    <p v-if="step.desc" class="text-xs text-text-light mt-1">{{ step.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="selectedTicket.solution" class="bg-aurora/5 rounded-xl p-4">
            <h4 class="text-sm font-semibold text-aurora mb-2 flex items-center gap-2">
              <Lightbulb class="w-4 h-4" />
              解决方案
            </h4>
            <p class="text-sm text-text">{{ selectedTicket.solution }}</p>
          </div>

          <div class="flex gap-3 pt-4 border-t border-border">
            <button class="flex-1 py-3 border border-border text-text-light rounded-xl font-medium hover:bg-bg-hover transition-colors">
              取消工单
            </button>
            <button class="flex-1 py-3 bg-aurora text-white rounded-xl font-medium hover:bg-aurora-dark transition-colors">
              联系客服
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  ArrowLeft, Search, User, Clock, X, Lightbulb
} from 'lucide-vue-next'

const searchKeyword = ref('')
const activeFilter = ref('all')
const selectedTicket = ref(null)

const filters = [
  { label: '全部', value: 'all' },
  { label: '待处理', value: 'pending' },
  { label: '处理中', value: 'processing' },
  { label: '已完成', value: 'completed' }
]

const mockTickets = [
  {
    id: 'BK20260714001',
    title: '电池续航严重下降',
    customer: '张先生',
    phone: '138****8888',
    product: '智能手机',
    location: '北京市',
    status: '处理中',
    priority: 'high',
    time: '2026-07-14 10:30',
    description: '手机使用不到一年，最近两周续航明显下降，充满电后使用不到4小时就关机了。',
    solution: '建议尝试以下操作：1. 关闭后台不必要的应用；2. 降低屏幕亮度；3. 关闭定位服务。如果问题依旧，请携带手机到就近服务中心检测。',
    timeline: [
      { title: '工单创建', time: '2026-07-14 10:30', completed: true },
      { title: 'AI智能分类', time: '2026-07-14 10:31', completed: true, desc: '自动归类为电池故障类' },
      { title: '客服接单', time: '2026-07-14 10:35', completed: true },
      { title: '解决方案发送', time: '2026-07-14 10:40', current: true, desc: '已发送初步解决方案' },
      { title: '问题解决', time: '', completed: false }
    ]
  },
  {
    id: 'BK20260713002',
    title: '屏幕出现绿线',
    customer: '李女士',
    phone: '139****9999',
    product: '智能手机',
    location: '上海市',
    status: '待处理',
    priority: 'high',
    time: '2026-07-13 15:20',
    description: '手机屏幕右侧出现一条垂直绿线，影响正常使用。',
    solution: '',
    timeline: [
      { title: '工单创建', time: '2026-07-13 15:20', completed: true },
      { title: 'AI智能分类', time: '2026-07-13 15:21', completed: true },
      { title: '客服接单', time: '', completed: false },
      { title: '问题解决', time: '', completed: false }
    ]
  },
  {
    id: 'BK20260712003',
    title: '系统频繁闪退',
    customer: '王先生',
    phone: '137****7777',
    product: '笔记本电脑',
    location: '广州市',
    status: '已完成',
    priority: 'medium',
    time: '2026-07-12 09:15',
    description: '系统更新后频繁闪退，尤其是在使用浏览器时。',
    solution: '已通过远程协助完成系统修复，问题已解决。',
    timeline: [
      { title: '工单创建', time: '2026-07-12 09:15', completed: true },
      { title: 'AI智能分类', time: '2026-07-12 09:16', completed: true },
      { title: '客服接单', time: '2026-07-12 09:20', completed: true },
      { title: '远程协助', time: '2026-07-12 10:00', completed: true },
      { title: '问题解决', time: '2026-07-12 10:30', completed: true }
    ]
  }
]

const searchResults = computed(() => {
  let results = mockTickets
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    results = results.filter(ticket => 
      ticket.id.toLowerCase().includes(keyword) || 
      ticket.phone.includes(keyword)
    )
  }
  if (activeFilter.value !== 'all') {
    const filterMap = {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成'
    }
    results = results.filter(ticket => ticket.status === filterMap[activeFilter.value])
  }
  return results
})

const selectTicket = (ticket) => {
  selectedTicket.value = ticket
}

const statusClass = (status) => {
  const classes = {
    '待处理': 'bg-danger/10 text-danger',
    '处理中': 'bg-warning/10 text-warning',
    '已完成': 'bg-success/10 text-success',
    '已取消': 'bg-gray-100 text-gray-500'
  }
  return classes[status] || ''
}

const priorityClass = (priority) => {
  const classes = {
    high: 'bg-danger/10 text-danger',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-success/10 text-success'
  }
  return classes[priority] || ''
}

const priorityText = (priority) => {
  const texts = { high: '高紧急', medium: '中紧急', low: '低紧急' }
  return texts[priority] || ''
}

const searchTickets = () => {
}
</script>