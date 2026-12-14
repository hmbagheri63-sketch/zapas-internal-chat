<template>
  <div class="h-screen flex flex-col bg-zapas-dark">
    <!-- Chat Header -->
    <header class="bg-zapas-gray border-b border-zapas-light p-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <button @click="goBack" class="text-gray-400 hover:text-white">←</button>
        <div class="w-10 h-10 bg-zapas-light rounded-full flex items-center justify-center">
          <span class="text-sm font-medium">{{ chatUser?.displayName[0] }}</span>
        </div>
        <div>
          <p class="text-sm font-medium">{{ chatUser?.displayName }}</p>
          <p class="text-xs text-gray-400">{{ chatUser?.status === 'online' ? 'آنلاین' : 'آفلاین' }}</p>
        </div>
      </div>
    </header>

    <!-- Messages -->
    <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-3">
      <div v-if="messages.length === 0" class="text-center text-gray-500 mt-8">
        <p class="text-sm">شروع مکالمه</p>
      </div>

      <div
        v-for="message in messages"
        :key="message.id"
        :class="[
          'flex',
          message.senderId === currentUser.id ? 'justify-start' : 'justify-end'
        ]"
      >
        <div
          :class="[
            'max-w-xs md:max-w-md px-4 py-2 rounded-lg',
            message.senderId === currentUser.id
              ? 'bg-zapas-green text-white'
              : 'bg-zapas-gray text-zapas-text'
          ]"
        >
          <p class="text-sm">{{ message.content }}</p>
          <p class="text-xs opacity-70 mt-1">{{ formatTime(message.createdAt) }}</p>
        </div>
      </div>
    </div>

    <!-- Input -->
    <div class="bg-zapas-gray border-t border-zapas-light p-4">
      <form @submit.prevent="sendMessage" class="flex gap-2">
        <input
          v-model="messageText"
          type="text"
          placeholder="پیامت رو بنویس..."
          class="flex-1 px-4 py-3 bg-zapas-dark border border-zapas-light rounded-lg focus:outline-none focus:border-zapas-green"
          @input="handleTyping"
        />
        <button
          type="submit"
          :disabled="!messageText.trim()"
          class="px-6 py-3 bg-zapas-green text-white rounded-lg hover:bg-green-600 transition disabled:opacity-50"
        >
          ارسال
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useChatStore } from '../stores/chat'
import dayjs from 'dayjs'
import 'dayjs/locale/fa'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.locale('fa')
dayjs.extend(relativeTime)

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const chatStore = useChatStore()

const currentUser = computed(() => authStore.user)
const messages = computed(() => chatStore.messages)

const chatUser = ref(null)
const messageText = ref('')
const messagesContainer = ref(null)
const typingTimeout = ref(null)

const formatTime = (date) => {
  return dayjs(date).format('HH:mm')
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

const sendMessage = () => {
  if (!messageText.value.trim()) return
  
  chatStore.sendMessage(messageText.value, route.params.id)
  messages.value.push({
    id: Date.now(),
    content: messageText.value,
    senderId: currentUser.value.id,
    createdAt: new Date()
  })
  
  messageText.value = ''
  scrollToBottom()
}

const handleTyping = () => {
  clearTimeout(typingTimeout.value)
  chatStore.sendTyping(route.params.id)
  typingTimeout.value = setTimeout(() => {}, 1000)
}

const goBack = () => {
  router.push('/')
}

onMounted(async () => {
  await chatStore.loadConversation(route.params.id)
  scrollToBottom()

  chatStore.onNewMessage((message) => {
    if (message.senderId === route.params.id || message.recipientId === route.params.id) {
      messages.value.push(message)
      scrollToBottom()
    }
  })
})

watch(() => route.params.id, async (newId) => {
  if (newId) {
    await chatStore.loadConversation(newId)
    scrollToBottom()
  }
})
</script>
