<template>
  <div class="min-h-screen flex items-center justify-center bg-zapas-dark px-4">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-zapas-green mb-2">ZAPAS</h1>
        <p class="text-gray-400 text-sm">ارتباط داخلی، بدون ادا</p>
      </div>

      <div class="bg-zapas-gray rounded-lg p-8 shadow-xl">
        <div class="mb-6">
          <div class="flex gap-2 border-b border-zapas-light">
            <button
              @click="mode = 'login'"
              :class="[
                'flex-1 py-2 text-sm transition',
                mode === 'login' ? 'text-zapas-green border-b-2 border-zapas-green' : 'text-gray-400'
              ]"
            >
              ورود
            </button>
            <button
              @click="mode = 'register'"
              :class="[
                'flex-1 py-2 text-sm transition',
                mode === 'register' ? 'text-zapas-green border-b-2 border-zapas-green' : 'text-gray-400'
              ]"
            >
              ثبت‌نام
            </button>
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div v-if="mode === 'register'">
            <input
              v-model="form.displayName"
              type="text"
              placeholder="نام نمایشی"
              class="w-full px-4 py-3 bg-zapas-dark border border-zapas-light rounded-lg focus:outline-none focus:border-zapas-green transition"
              required
            />
          </div>

          <div>
            <input
              v-model="form.username"
              type="text"
              placeholder="نام کاربری"
              class="w-full px-4 py-3 bg-zapas-dark border border-zapas-light rounded-lg focus:outline-none focus:border-zapas-green transition"
              required
            />
          </div>

          <div>
            <input
              v-model="form.password"
              type="password"
              placeholder="رمز عبور"
              class="w-full px-4 py-3 bg-zapas-dark border border-zapas-light rounded-lg focus:outline-none focus:border-zapas-green transition"
              required
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 bg-zapas-green text-white rounded-lg font-medium hover:bg-green-600 transition disabled:opacity-50"
          >
            {{ loading ? 'صبر کن...' : mode === 'login' ? 'وصل شو' : 'ثبت‌نام' }}
          </button>
        </form>

        <p v-if="error" class="mt-4 text-red-400 text-sm text-center">{{ error }}</p>
      </div>

      <p class="text-center text-xs text-gray-500">
        وقتی هیچی نیست، zapas هست
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { connectSocket } from '../services/socket'

const router = useRouter()
const authStore = useAuthStore()

const mode = ref('login')
const loading = ref(false)
const error = ref('')

const form = ref({
  username: '',
  password: '',
  displayName: ''
})

const handleSubmit = async () => {
  loading.value = true
  error.value = ''

  try {
    if (mode.value === 'login') {
      await authStore.login(form.value.username, form.value.password)
    } else {
      await authStore.register(form.value.username, form.value.password, form.value.displayName)
    }
    connectSocket(authStore.user.id)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.message || 'یه مشکلی پیش اومد'
  } finally {
    loading.value = false
  }
}
</script>
