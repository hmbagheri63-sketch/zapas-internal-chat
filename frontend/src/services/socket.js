import { io } from 'socket.io-client'

const socket = io(import.meta.env.VITE_WS_URL || 'http://localhost:3000', {
  autoConnect: false,
  auth: (cb) => {
    const token = localStorage.getItem('token')
    cb({ token })
  }
})

export const connectSocket = (userId) => {
  socket.io.opts.query = { userId }
  socket.connect()
}

export const disconnectSocket = () => {
  socket.disconnect()
}

export default socket
