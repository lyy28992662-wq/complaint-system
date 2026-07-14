<template>
  <div class="min-h-screen bg-bg-primary">
    <header class="bg-white border-b border-border px-4 py-4 flex items-center gap-3">
      <button class="w-10 h-10 rounded-full hover:bg-bg-hover flex items-center justify-center" @click="$router.back()">
        <ArrowLeft class="w-5 h-5 text-text" />
      </button>
      <h1 class="text-lg font-bold text-text">提交工单</h1>
    </header>

    <main class="px-4 py-6">
      <div class="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 class="font-semibold text-text mb-4 flex items-center gap-2">
          <User class="w-5 h-5 text-aurora" />
          客户信息
        </h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-text-muted mb-2">姓名</label>
            <div class="relative">
              <User class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                v-model="form.name"
                type="text" 
                placeholder="请输入姓名" 
                class="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">手机号</label>
            <div class="relative">
              <Phone class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                v-model="form.phone"
                type="tel" 
                placeholder="请输入手机号" 
                class="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">产品型号</label>
            <div class="relative">
              <Package class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <select 
                v-model="form.product"
                class="w-full pl-10 pr-10 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm appearance-none bg-white"
              >
                <option value="">请选择产品型号</option>
                <option value="phone">智能手机</option>
                <option value="tablet">平板电脑</option>
                <option value="laptop">笔记本电脑</option>
                <option value="accessory">配件产品</option>
              </select>
              <ChevronDown class="w-4 h-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 class="font-semibold text-text mb-4 flex items-center gap-2">
          <AlertCircle class="w-5 h-5 text-warning" />
          故障信息
        </h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-text-muted mb-2">故障类型</label>
            <div class="grid grid-cols-3 gap-3">
              <button 
                v-for="type in faultTypes" 
                :key="type.value"
                :class="form.faultType === type.value ? 'bg-aurora/10 text-aurora border-aurora' : 'bg-bg-primary text-text-muted border-transparent'"
                class="px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors"
                @click="form.faultType = type.value"
              >
                {{ type.label }}
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">紧急程度</label>
            <div class="grid grid-cols-3 gap-3">
              <button 
                :class="form.priority === 'high' ? 'bg-danger/10 text-danger border-danger' : 'bg-bg-primary text-text-muted border-transparent'"
                class="px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors flex items-center justify-center gap-1"
                @click="form.priority = 'high'"
              >
                <AlertTriangle class="w-4 h-4" />
                高紧急
              </button>
              <button 
                :class="form.priority === 'medium' ? 'bg-warning/10 text-warning border-warning' : 'bg-bg-primary text-text-muted border-transparent'"
                class="px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors flex items-center justify-center gap-1"
                @click="form.priority = 'medium'"
              >
                <Clock class="w-4 h-4" />
                中紧急
              </button>
              <button 
                :class="form.priority === 'low' ? 'bg-success/10 text-success border-success' : 'bg-bg-primary text-text-muted border-transparent'"
                class="px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors flex items-center justify-center gap-1"
                @click="form.priority = 'low'"
              >
                <Info class="w-4 h-4" />
                低紧急
              </button>
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">故障描述</label>
            <textarea 
              v-model="form.description"
              placeholder="请详细描述故障情况..." 
              rows="4"
              class="w-full px-4 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm resize-none"
            ></textarea>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">上传证据</label>
            <div class="flex gap-3">
              <button class="w-20 h-20 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-1 hover:border-aurora hover:text-aurora transition-colors">
                <Camera class="w-6 h-6" />
                <span class="text-xs">拍照</span>
              </button>
              <button class="w-20 h-20 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-1 hover:border-aurora hover:text-aurora transition-colors">
                <Image class="w-6 h-6" />
                <span class="text-xs">相册</span>
              </button>
              <div v-if="form.images.length > 0" class="w-20 h-20 bg-bg-primary rounded-xl overflow-hidden">
                <img :src="form.images[0]" alt="证据" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-5 mb-24">
        <h2 class="font-semibold text-text mb-4 flex items-center gap-2">
          <MapPin class="w-5 h-5 text-blue-500" />
          服务信息
        </h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-text-muted mb-2">所在地区</label>
            <div class="relative">
              <MapPin class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                v-model="form.location"
                type="text" 
                placeholder="请输入所在城市" 
                class="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">保修状态</label>
            <div class="flex items-center justify-between p-3 bg-bg-primary rounded-xl">
              <div>
                <p class="text-sm font-medium text-text">在保修期内</p>
                <p class="text-xs text-text-muted">保修截止：2027-06-30</p>
              </div>
              <CheckCircle class="w-5 h-5 text-success" />
            </div>
          </div>
          <div>
            <label class="block text-sm text-text-muted mb-2">期望解决时间</label>
            <div class="relative">
              <Calendar class="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                v-model="form.expectedTime"
                type="text" 
                placeholder="请选择期望时间" 
                class="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:border-aurora focus:ring-2 focus:ring-aurora/20 focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </main>

    <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-4 py-4">
      <button 
        :disabled="!isFormValid"
        :class="isFormValid ? 'bg-aurora hover:bg-aurora-dark' : 'bg-gray-200 text-gray-400'"
        class="w-full py-3.5 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
        @click="submitForm"
      >
        <Send class="w-5 h-5" />
        提交工单
      </button>
    </div>

    <div v-if="showSuccess" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 mx-6 text-center animate-scale-in">
        <div class="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle class="w-8 h-8 text-success" />
        </div>
        <h3 class="text-xl font-bold text-text mb-2">提交成功</h3>
        <p class="text-text-muted text-sm mb-6">您的工单已成功提交，客服人员将尽快联系您</p>
        <div class="bg-bg-primary rounded-xl p-4 mb-6">
          <p class="text-xs text-text-muted mb-1">工单号</p>
          <p class="text-lg font-bold text-aurora">BK20260714001</p>
        </div>
        <button 
          class="w-full py-3 bg-aurora text-white rounded-xl font-medium hover:bg-aurora-dark transition-colors"
          @click="goHome"
        >
          返回首页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  ArrowLeft, User, Phone, Package, ChevronDown, AlertCircle,
  AlertTriangle, Clock, Info, Camera, Image, MapPin, Calendar, Send, CheckCircle
} from 'lucide-vue-next'

const form = ref({
  name: '',
  phone: '',
  product: '',
  faultType: '',
  priority: '',
  description: '',
  images: [],
  location: '',
  expectedTime: ''
})

const showSuccess = ref(false)

const faultTypes = [
  { label: '电池故障', value: 'battery' },
  { label: '屏幕问题', value: 'screen' },
  { label: '系统问题', value: 'system' },
  { label: '网络问题', value: 'network' },
  { label: '配件问题', value: 'accessory' },
  { label: '其他', value: 'other' }
]

const isFormValid = computed(() => {
  return form.value.name && form.value.phone && form.value.product && 
         form.value.faultType && form.value.priority && form.value.description
})

const submitForm = () => {
  showSuccess.value = true
}

const goHome = () => {
  showSuccess.value = false
  window.location.href = '/mobile'
}
</script>