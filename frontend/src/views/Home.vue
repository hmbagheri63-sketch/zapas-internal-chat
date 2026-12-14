<template>
  <div class="h-screen flex flex-col bg-zapas-dark">
    <!-- Header -->
    <header class="bg-zapas-gray border-b border-zapas-light p-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <h1 class="text-xl font-bold text-zapas-green">ZAPAS</h1>
        <span class="text-xs text-gray-400">{{ user?.displayName }}</span>
      </div>
      <button
        @click="handleLogout"
        class="text-sm text-gray-400 hover:text-white transition"
      >
        خروج
      </button>
    </header>

    <!-- Main Content -->
    <div class="flex-1 flex overflow-hidden">
      <!-- Conversations List -->
      <div class="w-80 bg-zapas-gray border-l border-zapas-light overflow-y-auto">
        <div class="p-4">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="جستجو..."
            class="w-full px-4 py-2 bg-zapas-dark border border-zapas-light rounded-lg text-sm focus:outline-none focus:border-zapas-green"
          />
        </div>

        <div v-if="users.length === 0" class="p-8 text-center text-gray-500">
          <p class="text-sm">فعلاً کسی آنلاین نیست</p>
        </div>

        <div
          v-for="user in filteredUsers"
          :key="user.id"
          @click="openChat(user)"
          class="p-4 border-b border-zapas-light hover:bg-zapas-light cursor-pointer transition"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="relative">
                <div class="w-10 h-10 bg-zapas-light rounded-full flex items-center justify-center">
                  <span class="text-sm font-medium">{{ user.displayName[0] }}</span>
                </div>
                <div
                  :class="[
                    'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-zapas-gray',
                    user.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                  ]"
                />
              </div>
              <div>
                <p class="text-sm font-medium">{{ user.displayName }}</p>
                <p class="text-xs text-gray-400">{{ user.status === 'online' ? 'آنلاین' : 'آفلاین' }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Welcome/Empty State -->
      <div class="flex-1 flex items-center justify-center bg-zapas-dark">
        <div class="text-center text-gray-500">
          <p class="text-lg mb-2">یه چت رو انتخاب کن</p>
          <p class="text-sm">اگه کار گیر کرد، zapas هست</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useChatStore } from '../stores/chat'
import api from '../services/api'
import { connectSocket, disconnectSocket } from '../services/socket'

const router = useRouter()
const authStore = useAuthStore()
const chatStore = useChatStore()

const user = computed(() => authStore.user)
const users = ref([])
const searchQuery = ref('')

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value
  return users.value.filter(u =>
    u.displayName.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const loadUsers = async () => {
  try {
    const response = await api.get('/users')
    users.value = response.data.filter(u => u.id !== user.value.id)
  } catch (error) {
    console.error('خطا در بارگذاری کاربران:', error)
  }
}

const openChat = (chatUser) => {
  router.push(`/chat/${chatUser.id}`)
}

const handleLogout = () => {
  disconnectSocket()
  authStore.logout()
  router.push('/login')
}

onMounted(() => {
  if (user.value) {
    connectSocket(user.value.id)
    loadUsers()

    chatStore.onUserStatus((data) => {
      const userIndex = users.value.findIndex(u => u.id === data.userId)
      if (userIndex !== -1) {
        users.value[userIndex].status = data.status
      }
    })
  }
})
</script>
