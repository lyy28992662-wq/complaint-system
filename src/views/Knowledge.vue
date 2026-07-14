<template>
  <div class="flex gap-6">
    <div class="w-64 bg-white rounded-xl shadow-sm p-4 flex flex-col">
      <h3 class="font-semibold text-text mb-4 flex items-center gap-2">
        <Folder class="w-5 h-5 text-aurora" />
        知识库目录
      </h3>
      
      <div class="flex-1 overflow-y-auto">
        <div class="space-y-1">
          <div
            v-for="category in knowledgeCategories"
            :key="category.id"
            class="border-b border-border pb-3 mb-3 last:border-0 last:pb-0 last:mb-0"
          >
            <button
              class="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-text-light hover:text-text hover:bg-bg-hover transition-colors"
              @click="toggleCategory(category.id)"
            >
              <component :is="category.icon" class="w-4 h-4" />
              {{ category.name }}
              <ChevronDown 
                v-if="expandedCategories.includes(category.id)"
                class="w-4 h-4 ml-auto" 
              />
              <ChevronRight 
                v-else
                class="w-4 h-4 ml-auto" 
              />
            </button>
            <div 
              v-if="expandedCategories.includes(category.id)"
              class="mt-2 ml-4 space-y-1"
            >
              <button
                v-for="item in getCategoryItems(category.id)"
                :key="item.id"
                :class="selectedKnowledge?.id === item.id 
                  ? 'bg-aurora/10 text-aurora' 
                  : 'text-text-light hover:text-text hover:bg-bg-hover'"
                class="w-full px-3 py-1.5 rounded-lg text-xs transition-colors truncate"
                @click="selectKnowledge(item)"
              >
                {{ item.keyword }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <button class="w-full mt-4 px-3 py-2 border border-dashed border-border rounded-lg text-sm text-text-light hover:text-aurora hover:border-aurora transition-colors flex items-center justify-center gap-2">
        <Plus class="w-4 h-4" />
        新建分类
      </button>
    </div>

    <div class="flex-1">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-bold text-text">SOP排障知识库管理</h2>
          <p class="text-sm text-text-light mt-1">共 {{ filteredKnowledge.length }} 条知识</p>
        </div>
        <div class="flex items-center gap-3">
          <div class="relative">
            <Search class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input 
              type="text" 
              v-model="searchKeyword"
              placeholder="搜索故障关键词（语义检索）" 
              class="w-64 pl-10 pr-4 py-2 rounded-lg border border-border focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm transition-all"
            />
          </div>
          <button class="px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors flex items-center gap-2">
            <Plus class="w-4 h-4" />
            新增知识
          </button>
        </div>
      </div>

      <div v-if="selectedKnowledge" class="bg-white rounded-xl shadow-sm overflow-hidden">
        <div class="flex items-center justify-between p-4 border-b border-border">
          <div class="flex items-center gap-3">
            <span 
              :class="categoryTagClass(selectedKnowledge.category)"
              class="px-2.5 py-1 rounded-full text-xs font-medium"
            >
              {{ selectedKnowledge.category }}
            </span>
            <span 
              :class="priorityTagClass(selectedKnowledge.priority)"
              class="px-2.5 py-1 rounded-full text-xs font-medium"
            >
              {{ priorityText(selectedKnowledge.priority) }}
            </span>
            <span class="text-xs text-text-muted flex items-center gap-1">
              <FileText class="w-3 h-3" />
              {{ selectedKnowledge.matchedCount }}次匹配
            </span>
          </div>
          <div class="flex items-center gap-3">
            <div class="relative">
              <select class="appearance-none px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none bg-white">
                <option>版本历史</option>
                <option>v2.0 · 2026-07-10</option>
                <option>v1.0 · 2026-06-15</option>
              </select>
              <ChevronDown class="w-4 h-4 text-text-muted absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <button class="text-aurora hover:text-aurora-dark text-sm font-medium flex items-center gap-1">
              <Edit3 class="w-4 h-4" />
              编辑
            </button>
            <button class="text-text-light hover:text-text text-sm font-medium flex items-center gap-1">
              <Trash2 class="w-4 h-4" />
              删除
            </button>
          </div>
        </div>

        <div class="p-6">
          <h3 class="text-lg font-bold text-text mb-4">{{ selectedKnowledge.keyword }}</h3>
          
          <div class="bg-bg-primary rounded-xl p-4 mb-6">
            <label class="text-xs text-text-muted block mb-2">自动回复话术</label>
            <p class="text-text leading-relaxed">{{ selectedKnowledge.reply }}</p>
          </div>

          <div v-if="selectedKnowledge.attachments.length > 0" class="mb-6">
            <label class="text-xs text-text-muted block mb-2">附件</label>
            <div class="flex gap-3">
              <div 
                v-for="(file, index) in selectedKnowledge.attachments" 
                :key="index"
                class="flex items-center gap-2 px-3 py-2 bg-bg-primary rounded-lg"
              >
                <FileText class="w-4 h-4 text-text-muted" />
                <span class="text-sm text-text">{{ file }}</span>
              </div>
            </div>
          </div>

          <div class="flex gap-3">
            <button class="flex-1 px-4 py-2 bg-aurora/10 text-aurora rounded-lg text-sm font-medium hover:bg-aurora/20 transition-colors flex items-center justify-center gap-2">
              <RefreshCw class="w-4 h-4" />
              同步至Agent
            </button>
            <button class="flex-1 px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors flex items-center justify-center gap-2">
              <Copy class="w-4 h-4" />
              复制回复
            </button>
          </div>
        </div>
      </div>

      <div v-else class="grid grid-cols-2 gap-4">
        <div 
          v-for="(item, index) in filteredKnowledge" 
          :key="item.id"
          :class="categoryBorderClass(item.category)"
          class="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer animate-slide-up"
          :style="{ animationDelay: index * 30 + 'ms' }"
          @click="selectKnowledge(item)"
        >
          <div class="flex items-start justify-between mb-3">
            <div>
              <span 
                :class="categoryTagClass(item.category)"
                class="text-xs px-2 py-1 rounded-full"
              >
                {{ item.category }}
              </span>
              <span 
                :class="priorityTagClass(item.priority)"
                class="text-xs px-2 py-1 rounded-full ml-2"
              >
                {{ priorityText(item.priority) }}
              </span>
            </div>
            <span class="text-xs text-text-muted flex items-center gap-1">
              <FileText class="w-3 h-3" />
              {{ item.matchedCount }}次匹配
            </span>
          </div>
          <h4 class="font-semibold text-text mb-2">{{ item.keyword }}</h4>
          <p class="text-text-light text-sm line-clamp-2 mb-4">{{ item.reply }}</p>
          <div v-if="item.attachments.length > 0" class="flex gap-2 mb-4">
            <span 
              v-for="(file, index) in item.attachments" 
              :key="index"
              class="text-xs bg-bg-primary px-2 py-1 rounded"
            >
              {{ file }}
            </span>
          </div>
          <div class="flex items-center gap-4 pt-3 border-t border-border">
            <button class="text-aurora text-sm hover:text-aurora-dark">编辑</button>
            <button class="text-text-light text-sm hover:text-text">删除</button>
            <button class="text-text-light text-sm hover:text-text">调整优先级</button>
          </div>
        </div>
      </div>

      <el-dialog v-model="showAddDialog" title="新增知识库" width="600px">
        <el-form :model="newKnowledge" class="space-y-4">
          <el-form-item label="故障关键词">
            <el-input v-model="newKnowledge.keyword" placeholder="输入故障关键词" />
          </el-form-item>
          <el-form-item label="匹配紧急等级">
            <el-select v-model="newKnowledge.priority">
              <el-option label="低紧急" value="low" />
              <el-option label="中紧急" value="medium" />
              <el-option label="高紧急" value="high" />
            </el-select>
          </el-form-item>
          <el-form-item label="分类">
            <el-select v-model="newKnowledge.category">
              <el-option label="安全故障类" value="安全故障类" />
              <el-option label="配件缺失类" value="配件缺失类" />
              <el-option label="操作指引类" value="操作指引类" />
              <el-option label="通用售后类" value="通用售后类" />
            </el-select>
          </el-form-item>
          <el-form-item label="自动回复话术">
            <el-input v-model="newKnowledge.reply" type="textarea" :rows="4" />
          </el-form-item>
          <el-form-item label="附件">
            <el-button type="primary" plain>上传附件</el-button>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showAddDialog = false">取消</el-button>
          <el-button type="primary" @click="showAddDialog = false">保存</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  Folder, Search, Plus, ChevronDown, ChevronRight, FileText, 
  Edit3, Trash2, RefreshCw, Copy, AlertTriangle, Package, HelpCircle, BookOpen
} from 'lucide-vue-next'
import { knowledgeBase } from '@/data/mockData'

const searchKeyword = ref('')
const selectedKnowledge = ref(null)
const expandedCategories = ref(['安全故障类', '配件缺失类'])
const showAddDialog = ref(false)

const newKnowledge = ref({
  keyword: '',
  priority: 'low',
  category: '',
  reply: ''
})

const knowledgeCategories = [
  { id: '安全故障类', name: '安全故障类', icon: AlertTriangle },
  { id: '配件缺失类', name: '配件缺失类', icon: Package },
  { id: '操作指引类', name: '操作指引类', icon: HelpCircle },
  { id: '通用售后类', name: '通用售后类', icon: BookOpen }
]

const filteredKnowledge = computed(() => {
  let result = knowledgeBase
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(item => 
      item.keyword.toLowerCase().includes(keyword) || 
      item.reply.toLowerCase().includes(keyword)
    )
  }
  return result
})

const getCategoryItems = (categoryId) => {
  return filteredKnowledge.value.filter(item => item.category === categoryId)
}

const toggleCategory = (categoryId) => {
  const index = expandedCategories.value.indexOf(categoryId)
  if (index > -1) {
    expandedCategories.value.splice(index, 1)
  } else {
    expandedCategories.value.push(categoryId)
  }
}

const selectKnowledge = (item) => {
  selectedKnowledge.value = item
}

const categoryBorderClass = (category) => {
  const classes = {
    '安全故障类': 'border-l-4 border-danger',
    '配件缺失类': 'border-l-4 border-warning',
    '操作指引类': 'border-l-4 border-success',
    '通用售后类': 'border-l-4 border-secondary'
  }
  return classes[category] || ''
}

const categoryTagClass = (category) => {
  const classes = {
    '安全故障类': 'bg-danger/10 text-danger',
    '配件缺失类': 'bg-warning/10 text-warning',
    '操作指引类': 'bg-success/10 text-success',
    '通用售后类': 'bg-blue-100 text-secondary'
  }
  return classes[category] || ''
}

const priorityTagClass = (priority) => {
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
</script>