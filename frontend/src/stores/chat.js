import { defineStore } from 'pinia'
import { ref } from 'vue'
import socket from '../services/socket'
import api from '../services/api'

export const useChatStore = defineStore('chat', () => {
  const messages = ref([])
  const conversations = ref([])
  const currentChat = ref(null)
  const isTyping = ref(false)

  const loadConversation = async (userId) => {
    try {
      const response = await api.get(`/messages/conversation/${userId}`)
      messages.value = response.data
    } catch (error) {
      console.error('خطا در بارگذاری مکالمه:', error)
    }
  }

  const sendMessage = (content, recipientId = null, groupId = null) => {
    socket.emit('message:send', {
      content,
      recipientId,
      groupId,
      type: 'text'
    })
  }

  const onNewMessage = (callback) => {
    socket.on('message:new', callback)
  }

  const onUserStatus = (callback) => {
    socket.on('user:status', callback)
  }

  const sendTyping = (recipientId = null, groupId = null) => {
    socket.emit('message:typing', { recipientId, groupId })
  }

  return {
    messages,
    conversations,
    currentChat,
    isTyping,
    loadConversation,
    sendMessage,
    onNewMessage,
    onUserStatus,
    sendTyping
  }
})
