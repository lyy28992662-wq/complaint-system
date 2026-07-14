<template>
  <div class="min-h-screen bg-bg-primary">
    <header class="bg-gradient-to-r from-deep-blue to-aurora-dark text-white px-4 py-6">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-bold">智能客诉中枢</h1>
          <p class="text-white/70 text-sm mt-1">百景大赛官方平台</p>
        </div>
        <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <User class="w-5 h-5" />
        </div>
      </div>
    </header>

    <main class="px-4 -mt-6 relative z-10">
      <div class="bg-white rounded-2xl shadow-lg p-5 mb-6">
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-text-muted text-sm">今日待处理工单</p>
            <p class="text-3xl font-bold text-text mt-1">{{ todayStats.pending }}</p>
          </div>
          <div class="flex items-center gap-4">
            <div class="text-center">
              <p class="text-lg font-semibold text-aurora">{{ todayStats.completed }}</p>
              <p class="text-xs text-text-muted">已完成</p>
            </div>
            <div class="text-center">
              <p class="text-lg font-semibold text-warning">{{ todayStats.urgent }}</p>
              <p class="text-xs text-text-muted">高紧急</p>
            </div>
          </div>
        </div>
        <div class="h-16">
          <Sparkline :data="[45, 38, 52, 48, 60, 55, 62]" color="#00D4AA" />
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3 mb-6">
        <button 
          class="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition-shadow"
          @click="$router.push('/mobile/submit')"
        >
          <div class="w-12 h-12 bg-aurora/10 rounded-full flex items-center justify-center">
            <MessageSquarePlus class="w-6 h-6 text-aurora" />
          </div>
          <span class="text-xs font-medium text-text">提交工单</span>
        </button>
        <button 
          class="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition-shadow"
          @click="$router.push('/mobile/query')"
        >
          <div class="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
            <Search class="w-6 h-6 text-blue-500" />
          </div>
          <span class="text-xs font-medium text-text">查询进度</span>
        </button>
        <button class="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center gap-2 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
            <Clock class="w-6 h-6 text-green-500" />
          </div>
          <span class="text-xs font-medium text-text">历史记录</span>
        </button>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-text">待处理工单</h2>
          <button class="text-aurora text-sm">查看全部</button>
        </div>
        <div class="space-y-3">
          <div 
            v-for="ticket in pendingTickets" 
            :key="ticket.id"
            class="flex items-start gap-3 p-3 bg-bg-primary rounded-xl"
          >
            <div :class="priorityBg(ticket.priority)" class="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertCircle v-if="ticket.priority === 'high'" class="w-4 h-4" />
              <Clock v-else-if="ticket.priority === 'medium'" class="w-4 h-4" />
              <Info v-else class="w-4 h-4" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-text truncate">{{ ticket.title }}</p>
              <p class="text-xs text-text-muted mt-1">{{ ticket.customer }}</p>
              <p class="text-xs text-text-light mt-1">{{ ticket.time }}</p>
            </div>
            <span :class="statusClass(ticket.status)" class="text-xs px-2 py-1 rounded-full">
              {{ ticket.status }}
            </span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-semibold text-text">快捷操作</h2>
        </div>
        <div class="grid grid-cols-4 gap-3">
          <button v-for="action in quickActions" :key="action.name" class="flex flex-col items-center gap-2">
            <div :class="action.bg" class="w-10 h-10 rounded-xl flex items-center justify-center">
              <component :is="action.icon" :class="action.color" class="w-5 h-5" />
            </div>
            <span class="text-xs text-text-muted">{{ action.name }}</span>
          </button>
        </div>
      </div>

      <div class="bg-gradient-to-br from-aurora/10 to-blue-50 rounded-2xl p-5 mb-24">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-aurora rounded-full flex items-center justify-center">
            <Sparkles class="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 class="font-semibold text-text">AI智能助手</h3>
            <p class="text-xs text-text-muted mt-1">智能识别故障，快速匹配解决方案</p>
          </div>
        </div>
        <button class="w-full mt-4 px-4 py-2.5 bg-aurora text-white rounded-xl text-sm font-medium hover:bg-aurora-dark transition-colors">
          咨询智能助手
        </button>
      </div>
    </main>

    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-6 py-3 flex items-center justify-between">
      <button 
        :class="activeNav === 'home' ? 'text-aurora' : 'text-text-muted'"
        class="flex flex-col items-center gap-1"
        @click="activeNav = 'home'"
      >
        <Home class="w-6 h-6" />
        <span class="text-xs">首页</span>
      </button>
      <button 
        :class="activeNav === 'submit' ? 'text-aurora' : 'text-text-muted'"
        class="flex flex-col items-center gap-1"
        @click="$router.push('/mobile/submit')"
      >
        <MessageSquarePlus class="w-6 h-6" />
        <span class="text-xs">提交</span>
      </button>
      <button 
        :class="activeNav === 'query' ? 'text-aurora' : 'text-text-muted'"
        class="flex flex-col items-center gap-1"
        @click="$router.push('/mobile/query')"
      >
        <Search class="w-6 h-6" />
        <span class="text-xs">查询</span>
      </button>
      <button 
        :class="activeNav === 'profile' ? 'text-aurora' : 'text-text-muted'"
        class="flex flex-col items-center gap-1"
        @click="activeNav = 'profile'"
      >
        <User class="w-6 h-6" />
        <span class="text-xs">我的</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  User, MessageSquarePlus, Search, Clock, Home,
  AlertCircle, Info, Sparkles, FileText, Settings, HelpCircle, Phone
} from 'lucide-vue-next'
import Sparkline from '@/components/Sparkline.vue'

const activeNav = ref('home')

const todayStats = {
  pending: 23,
  completed: 45,
  urgent: 5
}

const pendingTickets = [
  { id: 1, title: '电池续航严重下降', customer: '张先生', time: '10分钟前', priority: 'high', status: '待处理' },
  { id: 2, title: '屏幕出现绿线', customer: '李女士', time: '30分钟前', priority: 'high', status: '待处理' },
  { id: 3, title: '系统频繁闪退', customer: '王先生', time: '1小时前', priority: 'medium', status: '处理中' },
  { id: 4, title: '无法连接WiFi', customer: '赵女士', time: '2小时前', priority: 'low', status: '待处理' }
]

const quickActions = [
  { name: '查看工单', icon: FileText, bg: 'bg-blue-50', color: 'text-blue-500' },
  { name: '系统设置', icon: Settings, bg: 'bg-gray-50', color: 'text-gray-500' },
  { name: '帮助中心', icon: HelpCircle, bg: 'bg-green-50', color: 'text-green-500' },
  { name: '联系客服', icon: Phone, bg: 'bg-amber-50', color: 'text-amber-500' }
]

const priorityBg = (priority) => {
  const classes = {
    high: 'bg-danger/10 text-danger',
    medium: 'bg-warning/10 text-warning',
    low: 'bg-success/10 text-success'
  }
  return classes[priority] || ''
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
</script>