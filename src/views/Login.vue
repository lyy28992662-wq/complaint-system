<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-deep">
      <canvas ref="particleCanvas" class="absolute inset-0"></canvas>
    </div>

    <div class="relative z-10 w-full max-w-md mx-4 animate-fade-in">
      <div class="glass-effect rounded-[20px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <div class="flex items-center gap-3 mb-8">
          <div class="w-10 h-10 rounded-xl bg-aurora/20 flex items-center justify-center">
            <MessageSquare class="w-6 h-6 text-aurora" />
          </div>
          <div>
            <h1 class="text-xl font-bold text-deep-blue">百景大赛</h1>
            <p class="text-xs text-aurora">智能客诉中枢</p>
          </div>
        </div>

        <div class="mb-6">
          <h2 class="text-xl font-bold text-text mb-1">企业管理工作台登录</h2>
          <p class="text-sm text-text-light">管理员 / 部门经理 / 一线客服 / 总经理</p>
        </div>

        <el-form :model="loginForm" class="space-y-5">
          <el-form-item>
            <div class="relative">
              <el-input 
                v-model="loginForm.username" 
                placeholder="企业工号" 
                size="large"
                class="rounded-lg h-12 focus:border-aurora focus:ring-2 focus:ring-aurora/20 transition-all"
                @focus="focusedInput = 'username'"
                @blur="focusedInput = ''"
              >
                <template #prefix>
                  <User class="w-5 h-5 text-text-muted" />
                </template>
              </el-input>
              <div 
                v-if="focusedInput === 'username'"
                class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-aurora to-transparent animate-pulse"
              ></div>
            </div>
          </el-form-item>

          <el-form-item>
            <div class="relative">
              <el-input 
                v-model="loginForm.password" 
                :type="showPassword ? 'text' : 'password'"
                placeholder="登录密码" 
                size="large"
                class="rounded-lg h-12 focus:border-aurora focus:ring-2 focus:ring-aurora/20 transition-all"
                @focus="focusedInput = 'password'"
                @blur="focusedInput = ''"
              >
                <template #prefix>
                  <Lock class="w-5 h-5 text-text-muted" />
                </template>
                <template #suffix>
                  <button 
                    type="button" 
                    class="text-text-muted hover:text-aurora transition-colors"
                    @click="showPassword = !showPassword"
                  >
                    <Eye v-if="showPassword" class="w-5 h-5" />
                    <EyeOff v-else class="w-5 h-5" />
                  </button>
                </template>
              </el-input>
              <div 
                v-if="focusedInput === 'password'"
                class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-aurora to-transparent animate-pulse"
              ></div>
            </div>
          </el-form-item>

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input 
                type="checkbox" 
                v-model="loginForm.remember" 
                class="w-4 h-4 rounded border-border text-aurora focus:ring-aurora/30" 
              />
              <span class="text-sm text-text-light">记住账号</span>
            </label>
            <a href="#" class="text-aurora text-sm hover:text-aurora-dark transition-colors">忘记密码</a>
          </div>

          <el-button 
            type="primary" 
            size="large" 
            class="w-full h-12 bg-gradient-to-r from-aurora to-aurora-light text-white font-bold rounded-lg hover:shadow-lg hover:shadow-aurora/30 hover:-translate-x-0.5 transition-all duration-300 relative overflow-hidden group"
            @click="handleLogin"
          >
            <span class="relative z-10">登 录</span>
            <div 
              v-if="rippleActive"
              class="absolute inset-0 bg-white/20 rounded-lg animate-ripple"
            ></div>
          </el-button>
        </el-form>

        <div class="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border">
          <div class="flex items-center gap-2">
            <Shield class="w-4 h-4 text-success" />
            <span class="text-xs text-text-muted">已通过等保三级认证</span>
          </div>
          <div class="w-px h-4 bg-border"></div>
          <span class="text-xs text-text-muted">系统版本 v2.4.1</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { MessageSquare, User, Lock, Eye, EyeOff, Shield } from 'lucide-vue-next'

const router = useRouter()
const particleCanvas = ref(null)
const focusedInput = ref('')
const showPassword = ref(false)
const rippleActive = ref(false)

const loginForm = ref({
  username: '',
  password: '',
  remember: false
})

const handleLogin = () => {
  rippleActive.value = true
  setTimeout(() => {
    localStorage.setItem('loggedIn', 'true')
    localStorage.setItem('userRole', 'admin')
    router.push('/')
  }, 600)
}

let animationId = null
let particles = []

class Particle {
  constructor(canvas) {
    this.canvas = canvas
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.size = Math.random() * 2 + 1
    this.speedX = (Math.random() - 0.5) * 0.5
    this.speedY = (Math.random() - 0.5) * 0.5
    this.color = 'rgba(0, 212, 170, ' + (Math.random() * 0.5 + 0.1) + ')'
  }

  update() {
    this.x += this.speedX
    this.y += this.speedY

    if (this.x < 0 || this.x > this.canvas.width) this.speedX *= -1
    if (this.y < 0 || this.y > this.canvas.height) this.speedY *= -1
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.fill()
  }
}

const initParticles = () => {
  const canvas = particleCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  particles = []
  const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle(canvas))
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    particles.forEach(particle => {
      particle.update()
      particle.draw(ctx)
    })

    particles.forEach((p1, i) => {
      particles.slice(i + 1).forEach(p2 => {
        const dx = p1.x - p2.x
        const dy = p1.y - p2.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 150) {
          ctx.beginPath()
          ctx.strokeStyle = 'rgba(0, 212, 170, ' + (0.1 * (1 - distance / 150)) + ')'
          ctx.lineWidth = 0.5
          ctx.moveTo(p1.x, p1.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.stroke()
        }
      })
    })

    animationId = requestAnimationFrame(animate)
  }

  animate()
}

const handleResize = () => {
  const canvas = particleCanvas.value
  if (canvas) {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    particles.forEach(p => {
      p.canvas = canvas
    })
  }
}

onMounted(() => {
  initParticles()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.glass-effect {
  backdrop-filter: blur(20px);
  background-color: rgba(255, 255, 255, 0.92);
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>