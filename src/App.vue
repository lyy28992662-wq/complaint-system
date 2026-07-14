<template>
  <router-view v-slot="{ Component }">
    <template v-if="$route.path !== '/login'">
      <div class="flex h-screen bg-bg-primary">
        <aside 
          class="fixed left-0 top-0 h-screen z-20 transition-all duration-300 flex flex-col"
          :class="sidebarExpanded ? 'w-64 bg-deep-blue' : 'w-16 bg-deep-blue'"
        >
          <div 
            class="p-4 border-b border-white/10 flex items-center justify-between cursor-pointer"
            @click="sidebarExpanded = !sidebarExpanded"
          >
            <div v-if="sidebarExpanded" class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-aurora/20 flex items-center justify-center">
                <MessageSquare class="w-5 h-5 text-aurora" />
              </div>
              <span class="text-white font-bold">百景大赛</span>
            </div>
            <div v-else class="w-8 h-8 rounded-lg bg-aurora/20 flex items-center justify-center mx-auto">
              <MessageSquare class="w-5 h-5 text-aurora" />
            </div>
            <ChevronLeft v-if="sidebarExpanded" class="w-4 h-4 text-white/50 hover:text-white transition-colors" />
            <ChevronRight v-else class="w-4 h-4 text-white/50 hover:text-white transition-colors" />
          </div>

          <nav class="flex-1 p-3">
            <ul class="space-y-1">
              <li v-for="item in menuItems" :key="item.path">
                <button
                  class="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 relative group"
                  :class="currentPath === item.path 
                    ? 'bg-aurora/10 text-aurora' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'"
                  @click="navigate(item.path)"
                >
                  <div 
                    v-if="currentPath === item.path"
                    class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-aurora rounded-r-full"
                  ></div>
                  <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
                  <span v-if="sidebarExpanded" class="text-sm font-medium">{{ item.label }}</span>
                  <span 
                    v-if="item.badge && sidebarExpanded"
                    class="ml-auto px-2 py-0.5 bg-amber text-white text-xs rounded-full"
                  >
                    {{ item.badge }}
                  </span>
                  <span 
                    v-if="item.badge && !sidebarExpanded"
                    class="absolute top-2 right-2 w-2 h-2 bg-amber rounded-full"
                  ></span>
                </button>
              </li>
            </ul>
          </nav>

          <div v-if="sidebarExpanded" class="p-4 border-t border-white/10">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <User class="w-5 h-5 text-white/60" />
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">管理员</p>
                <p class="text-white/40 text-xs">系统管理员</p>
              </div>
              <button class="p-1 hover:bg-white/10 rounded-lg transition-colors">
                <LogOut class="w-4 h-4 text-white/40 hover:text-white" />
              </button>
            </div>
          </div>
          <div v-else class="p-3 border-t border-white/10">
            <button class="w-full p-2 hover:bg-white/10 rounded-lg transition-colors">
              <LogOut class="w-5 h-5 text-white/40 hover:text-white mx-auto" />
            </button>
          </div>
        </aside>

        <div class="flex-1 ml-16 transition-all duration-300" :class="{ 'ml-64': sidebarExpanded }">
          <header class="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-10">
            <div class="flex items-center gap-6">
              <div class="flex items-center gap-3">
                <span class="font-bold text-deep-blue">客诉智能工单系统</span>
                <span class="flex items-center gap-1.5 px-2.5 py-1 bg-success/10 text-success text-xs rounded-full">
                  <span class="w-1.5 h-1.5 bg-success rounded-full animate-pulse"></span>
                  生产环境
                </span>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <div class="relative">
                <Search class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input 
                  type="text" 
                  v-model="searchKeyword"
                  placeholder="搜索工单号/订单号/客户名" 
                  class="w-72 pl-10 pr-10 py-2 rounded-lg border border-border bg-bg-primary focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm transition-all"
                  @keyup.enter="handleSearch"
                />
                <kbd class="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 bg-border rounded text-xs text-text-muted">⌘K</kbd>
              </div>

              <div class="relative">
                <button class="relative p-2 hover:bg-bg-hover rounded-lg transition-colors">
                  <Bell class="w-5 h-5 text-text-light" />
                  <span class="absolute top-1 right-1 w-2.5 h-2.5 bg-danger text-white text-xs rounded-full flex items-center justify-center">3</span>
                </button>
              </div>

              <div class="relative">
                <button 
                  class="flex items-center gap-2 pl-4 border-l border-border cursor-pointer hover:bg-bg-hover rounded-lg px-4 py-2 -ml-4 transition-colors"
                  @click="showUserMenu = !showUserMenu"
                >
                  <div class="w-8 h-8 rounded-full bg-aurora/10 flex items-center justify-center">
                    <User class="w-5 h-5 text-aurora" />
                  </div>
                  <span class="text-sm text-text">管理员</span>
                  <ChevronDown class="w-4 h-4 text-text-muted" />
                </button>
                <div 
                  v-if="showUserMenu"
                  class="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-border py-2 z-50"
                >
                  <div class="px-4 py-2 border-b border-border">
                    <p class="text-sm font-medium text-text">管理员</p>
                    <p class="text-xs text-text-muted">系统管理员</p>
                  </div>
                  <button class="w-full px-4 py-2 text-left text-sm text-text-light hover:bg-bg-hover flex items-center gap-2">
                    <User class="w-4 h-4" />
                    个人设置
                  </button>
                  <button class="w-full px-4 py-2 text-left text-sm text-danger hover:bg-bg-hover flex items-center gap-2" @click="logout">
                    <LogOut class="w-4 h-4" />
                    退出登录
                  </button>
                </div>
              </div>
            </div>
          </header>

          <main class="flex-1 p-6 overflow-auto">
            <component :is="Component" />
          </main>
        </div>

        <div 
          v-if="showQuickCreate"
          class="fixed inset-0 bg-black/50 z-40 flex items-center justify-center animate-fade-in"
          @click.self="showQuickCreate = false"
        >
          <div class="bg-white rounded-2xl p-6 w-full max-w-md mx-4 animate-slide-up shadow-xl">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-lg font-bold text-text">快捷新建客诉</h3>
              <button 
                class="p-1 hover:bg-bg-hover rounded-lg transition-colors"
                @click="showQuickCreate = false"
              >
                <X class="w-5 h-5 text-text-muted" />
              </button>
            </div>
            <el-form :model="quickForm" class="space-y-4">
              <el-form-item label="客户名称">
                <el-input v-model="quickForm.customerName" placeholder="输入客户名称" />
              </el-form-item>
              <el-form-item label="故障描述">
                <el-input v-model="quickForm.description" type="textarea" :rows="3" placeholder="简要描述故障情况" />
              </el-form-item>
              <el-form-item label="紧急程度">
                <el-select v-model="quickForm.priority">
                  <el-option label="低紧急" value="low" />
                  <el-option label="中紧急" value="medium" />
                  <el-option label="高紧急" value="high" />
                </el-select>
              </el-form-item>
              <div class="flex gap-3 pt-4">
                <button 
                  class="flex-1 px-4 py-2 border border-border text-text-light rounded-lg hover:bg-bg-hover transition-colors"
                  @click="showQuickCreate = false"
                >
                  取消
                </button>
                <button 
                  class="flex-1 px-4 py-2 bg-aurora text-white rounded-lg font-medium hover:bg-aurora-dark transition-colors"
                  @click="submitQuickCreate"
                >
                  创建工单
                </button>
              </div>
            </el-form>
          </div>
        </div>

        <button
          class="fixed right-6 bottom-6 w-14 h-14 bg-aurora text-white rounded-full shadow-lg shadow-aurora/30 hover:shadow-xl hover:shadow-aurora/40 hover:scale-110 transition-all duration-300 flex items-center justify-center z-30"
          @click="showQuickCreate = true"
        >
          <Plus class="w-6 h-6" />
        </button>
      </div>
    </template>
    <component v-else :is="Component" />
  </router-view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  MessageSquare, 
  LayoutDashboard, 
  Ticket, 
  Archive, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  User, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Plus,
  X
} from 'lucide-vue-next'

const router = useRouter()
const sidebarExpanded = ref(false)
const searchKeyword = ref('')
const showQuickCreate = ref(false)
const showUserMenu = ref(false)

const quickForm = ref({
  customerName: '',
  description: '',
  priority: 'medium'
})

const currentPath = computed(() => router.currentRoute.value.path)

const menuItems = [
  { path: '/', label: '数据总览', icon: LayoutDashboard },
  { path: '/tickets', label: '客诉处理', icon: Ticket, badge: '5' },
  { path: '/archives', label: '工单归档', icon: Archive },
  { path: '/knowledge', label: '知识库', icon: BookOpen },
  { path: '/analytics', label: '数据洞察', icon: BarChart3 },
  { path: '/settings', label: '系统设置', icon: Settings }
]

const navigate = (path) => {
  router.push(path)
}

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push(`/tickets?search=${searchKeyword.value}`)
  }
}

const submitQuickCreate = () => {
  showQuickCreate.value = false
  router.push('/tickets')
}

const logout = () => {
  showUserMenu.value = false
  localStorage.removeItem('token')
  router.push('/login')
}

const closeUserMenu = (e) => {
  if (!e.target.closest('.relative')) {
    showUserMenu.value = false
  }
}

const handleKeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  document.addEventListener('click', closeUserMenu)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('click', closeUserMenu)
})
</script>