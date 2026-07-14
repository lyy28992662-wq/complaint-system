<template>
  <div class="flex gap-6">
    <div class="w-56 bg-white rounded-xl shadow-sm p-4">
      <h3 class="font-semibold text-text mb-4">系统设置</h3>
      <nav class="space-y-1">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="activeTab === tab.id ? 'bg-aurora/10 text-aurora' : 'text-text-light hover:text-text hover:bg-bg-hover'"
          class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
          @click="activeTab = tab.id"
        >
          <component :is="tab.icon" class="w-5 h-5" />
          {{ tab.name }}
        </button>
      </nav>
    </div>

    <div class="flex-1">
      <div v-if="activeTab === 'rules'" class="space-y-6">
        <div>
          <h2 class="text-xl font-bold text-text">智能处理规则配置</h2>
          <p class="text-sm text-text-light mt-1">配置AI自动处理客诉的规则策略</p>
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-semibold text-text">规则策略</h3>
              <button class="px-3 py-1.5 bg-aurora text-white rounded-lg text-xs font-medium hover:bg-aurora-dark transition-colors flex items-center gap-1">
                <Plus class="w-3 h-3" />
                新增规则
              </button>
            </div>
            <div class="space-y-3">
              <div 
                v-for="rule in rules" 
                :key="rule.id"
                class="flex items-center justify-between p-3 bg-bg-primary rounded-lg"
              >
                <div class="flex items-center gap-3">
                  <div :class="rule.iconBg" class="p-2 rounded-lg">
                    <component :is="rule.icon" class="w-4 h-4" />
                  </div>
                  <div>
                    <p class="text-sm font-medium text-text">{{ rule.name }}</p>
                    <p class="text-xs text-text-muted">{{ rule.desc }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <el-switch v-model="rule.enabled" :active-color="'#00D4AA'" />
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
              <h3 class="font-semibold text-text">敏感词库</h3>
              <button class="px-3 py-1.5 border border-border text-text-light rounded-lg text-xs font-medium hover:bg-bg-hover transition-colors flex items-center gap-1">
                <Plus class="w-3 h-3" />
                添加
              </button>
            </div>
            <div class="space-y-2">
              <div 
                v-for="(word, index) in sensitiveWords" 
                :key="index"
                class="flex items-center justify-between p-2.5 bg-bg-primary rounded-lg"
              >
                <div class="flex items-center gap-2">
                  <AlertTriangle class="w-4 h-4 text-danger" />
                  <span class="text-sm text-text">{{ word }}</span>
                </div>
                <button class="text-text-muted hover:text-danger">
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </div>
            <button class="w-full mt-3 px-3 py-2 border border-dashed border-border rounded-lg text-xs text-text-muted hover:text-text hover:border-text transition-colors flex items-center justify-center gap-1">
              <Upload class="w-4 h-4" />
              批量导入
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6">
          <h3 class="font-semibold text-text mb-6">AI处理流程配置</h3>
          <div class="flex items-center justify-between mb-6">
            <span class="text-sm text-text-light">处理超时阈值</span>
            <div class="flex items-center gap-2">
              <input type="number" value="15" class="w-16 px-3 py-2 border border-border rounded-lg text-sm text-center focus:border-aurora focus:outline-none" />
              <span class="text-sm text-text">分钟</span>
            </div>
          </div>
          <div class="flex items-center justify-between mb-6">
            <span class="text-sm text-text-light">自动升级条件</span>
            <div class="flex items-center gap-4">
              <label class="flex items-center gap-2">
                <input type="checkbox" checked class="w-4 h-4 rounded border-border text-aurora focus:ring-aurora" />
                <span class="text-sm text-text">客户情绪指数>80</span>
              </label>
              <label class="flex items-center gap-2">
                <input type="checkbox" checked class="w-4 h-4 rounded border-border text-aurora focus:ring-aurora" />
                <span class="text-sm text-text">连续3次未解决</span>
              </label>
              <label class="flex items-center gap-2">
                <input type="checkbox" class="w-4 h-4 rounded border-border text-aurora focus:ring-aurora" />
                <span class="text-sm text-text">涉及赔偿金额>500</span>
              </label>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-sm text-text-light">自动回复策略</span>
            <div class="flex items-center gap-3">
              <button class="px-4 py-2 bg-aurora/10 text-aurora rounded-lg text-sm font-medium">简洁模式</button>
              <button class="px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium">详细模式</button>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'routing'" class="space-y-6">
        <div>
          <h2 class="text-xl font-bold text-text">路由配置</h2>
          <p class="text-sm text-text-light mt-1">配置工单分配规则和路由策略</p>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6">
          <div class="flex items-center justify-between mb-6">
            <h3 class="font-semibold text-text">路由规则列表</h3>
            <button class="px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors flex items-center gap-2">
              <Plus class="w-4 h-4" />
              添加规则
            </button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b border-border">
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">规则名称</th>
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">触发条件</th>
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">分配目标</th>
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">优先级</th>
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">状态</th>
                  <th class="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase">操作</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="rule in routingRules" :key="rule.id" class="border-b border-border last:border-0">
                  <td class="py-4 px-4">
                    <span class="text-sm font-medium text-text">{{ rule.name }}</span>
                  </td>
                  <td class="py-4 px-4">
                    <span class="text-sm text-text-light">{{ rule.condition }}</span>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center gap-2">
                      <User class="w-4 h-4 text-text-muted" />
                      <span class="text-sm text-text">{{ rule.target }}</span>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <span :class="rule.priorityClass" class="px-2 py-1 rounded-full text-xs font-medium">
                      {{ rule.priority }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <el-switch v-model="rule.enabled" :active-color="'#00D4AA'" />
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center gap-2">
                      <button class="text-aurora hover:text-aurora-dark">
                        <Edit3 class="w-4 h-4" />
                      </button>
                      <button class="text-text-muted hover:text-danger">
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="font-semibold text-text mb-4">队列配置</h3>
            <div class="space-y-3">
              <div 
                v-for="queue in queues" 
                :key="queue.id"
                class="flex items-center justify-between p-3 bg-bg-primary rounded-lg"
              >
                <div>
                  <p class="text-sm font-medium text-text">{{ queue.name }}</p>
                  <p class="text-xs text-text-muted">{{ queue.count }} 人在线</p>
                </div>
                <div class="flex items-center gap-2">
                  <button class="text-text-muted hover:text-aurora">
                    <Settings class="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="font-semibold text-text mb-4">负载均衡策略</h3>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-sm text-text-light">策略类型</span>
                <select class="px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none">
                  <option>轮询分配</option>
                  <option>最少负载</option>
                  <option>技能匹配</option>
                </select>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-text-light">最大并发数</span>
                <input type="number" value="20" class="w-20 px-3 py-2 border border-border rounded-lg text-sm text-center focus:border-aurora focus:outline-none" />
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-text-light">超时重试次数</span>
                <input type="number" value="3" class="w-20 px-3 py-2 border border-border rounded-lg text-sm text-center focus:border-aurora focus:outline-none" />
              </div>
            </div>
            <button class="w-full mt-4 px-4 py-2 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors">
              保存配置
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'notification'" class="space-y-6">
        <div>
          <h2 class="text-xl font-bold text-text">通知设置</h2>
          <p class="text-sm text-text-light mt-1">配置系统通知和消息提醒</p>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6">
          <h3 class="font-semibold text-text mb-6">通知渠道</h3>
          <div class="grid grid-cols-3 gap-4">
            <div 
              v-for="channel in notificationChannels" 
              :key="channel.id"
              class="p-4 border border-border rounded-lg"
            >
              <div class="flex items-center gap-3 mb-3">
                <div :class="channel.iconBg" class="p-2 rounded-lg">
                  <component :is="channel.icon" class="w-5 h-5" />
                </div>
                <span class="text-sm font-medium text-text">{{ channel.name }}</span>
              </div>
              <p class="text-xs text-text-muted mb-3">{{ channel.desc }}</p>
              <el-switch v-model="channel.enabled" :active-color="'#00D4AA'" />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm p-6">
          <h3 class="font-semibold text-text mb-6">通知模板</h3>
          <div class="space-y-4">
            <div 
              v-for="template in notificationTemplates" 
              :key="template.id"
              class="flex items-center justify-between p-4 bg-bg-primary rounded-lg"
            >
              <div>
                <p class="text-sm font-medium text-text">{{ template.name }}</p>
                <p class="text-xs text-text-muted">{{ template.channel }}</p>
              </div>
              <button class="text-aurora hover:text-aurora-dark text-sm">
                编辑模板
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'system'" class="space-y-6">
        <div>
          <h2 class="text-xl font-bold text-text">系统管理</h2>
          <p class="text-sm text-text-light mt-1">系统基础设置和维护</p>
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="font-semibold text-text mb-4">系统信息</h3>
            <div class="space-y-3">
              <div class="flex items-center justify-between py-2 border-b border-border">
                <span class="text-sm text-text-light">系统版本</span>
                <span class="text-sm font-medium text-text">v2.1.0</span>
              </div>
              <div class="flex items-center justify-between py-2 border-b border-border">
                <span class="text-sm text-text-light">部署环境</span>
                <span class="text-sm font-medium text-text">生产环境</span>
              </div>
              <div class="flex items-center justify-between py-2 border-b border-border">
                <span class="text-sm text-text-light">运行时间</span>
                <span class="text-sm font-medium text-text">99.97%</span>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-text-light">最后更新</span>
                <span class="text-sm font-medium text-text">2026-07-10</span>
              </div>
            </div>
            <button class="w-full mt-4 px-4 py-2 border border-border text-text-light rounded-lg text-sm font-medium hover:bg-bg-hover transition-colors">
              检查更新
            </button>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6">
            <h3 class="font-semibold text-text mb-4">数据备份</h3>
            <div class="space-y-3">
              <button class="w-full px-4 py-3 bg-aurora text-white rounded-lg text-sm font-medium hover:bg-aurora-dark transition-colors flex items-center justify-center gap-2">
                <Download class="w-4 h-4" />
                立即备份
              </button>
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-text-light">自动备份</span>
                <el-switch :active-color="'#00D4AA'" />
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-text-light">备份频率</span>
                <select class="px-3 py-2 border border-border rounded-lg text-sm focus:border-aurora focus:outline-none">
                  <option>每天</option>
                  <option>每周</option>
                  <option>每月</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Plus, AlertTriangle, Trash2, Upload, User, Edit3, Settings,
  MessageSquare, Bell, Mail, Smartphone, Server, Database, FileText, BellRing
} from 'lucide-vue-next'

const activeTab = ref('rules')

const tabs = [
  { id: 'rules', name: '规则配置', icon: FileText },
  { id: 'routing', name: '路由配置', icon: Server },
  { id: 'notification', name: '通知设置', icon: Bell },
  { id: 'system', name: '系统管理', icon: Settings }
]

const rules = [
  { id: 1, name: '自动分类', desc: '根据故障描述自动分类', icon: FileText, iconBg: 'bg-blue-100 text-blue-600', enabled: true },
  { id: 2, name: '情绪识别', desc: '识别客户情绪等级', icon: AlertTriangle, iconBg: 'bg-red-100 text-red-600', enabled: true },
  { id: 3, name: '敏感词检测', desc: '检测敏感词汇并标记', icon: BellRing, iconBg: 'bg-amber-100 text-amber-600', enabled: true },
  { id: 4, name: '自动回复', desc: '匹配知识库自动回复', icon: MessageSquare, iconBg: 'bg-green-100 text-green-600', enabled: false }
]

const sensitiveWords = ['投诉', '维权', '曝光', '垃圾', '骗子', '退款']

const routingRules = [
  { id: 1, name: '高紧急工单', condition: '紧急等级=高', target: '高级客服组', priority: '高', priorityClass: 'bg-danger/10 text-danger', enabled: true },
  { id: 2, name: '区域分配', condition: '区域=华东', target: '华东客服组', priority: '中', priorityClass: 'bg-warning/10 text-warning', enabled: true },
  { id: 3, name: '产品分配', condition: '产品=手机', target: '手机售后组', priority: '中', priorityClass: 'bg-warning/10 text-warning', enabled: true },
  { id: 4, name: 'VIP客户', condition: '客户等级=VIP', target: '专属客服组', priority: '高', priorityClass: 'bg-danger/10 text-danger', enabled: false }
]

const queues = [
  { id: 1, name: '高级客服组', count: 8 },
  { id: 2, name: '华东客服组', count: 12 },
  { id: 3, name: '手机售后组', count: 15 },
  { id: 4, name: '专属客服组', count: 5 }
]

const notificationChannels = [
  { id: 1, name: '站内消息', desc: '系统内部消息通知', icon: Bell, iconBg: 'bg-blue-100 text-blue-600', enabled: true },
  { id: 2, name: '邮件通知', desc: '发送邮件到绑定邮箱', icon: Mail, iconBg: 'bg-green-100 text-green-600', enabled: true },
  { id: 3, name: '短信通知', desc: '发送短信到绑定手机', icon: Smartphone, iconBg: 'bg-amber-100 text-amber-600', enabled: false }
]

const notificationTemplates = [
  { id: 1, name: '工单分配通知', channel: '站内消息' },
  { id: 2, name: '工单超时提醒', channel: '短信通知' },
  { id: 3, name: '客户反馈通知', channel: '邮件通知' },
  { id: 4, name: '系统维护通知', channel: '站内消息' }
]
</script>