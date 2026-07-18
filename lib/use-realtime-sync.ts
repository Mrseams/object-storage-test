import { useEffect, useCallback } from 'react'
import { useSocket } from './socket-context'

export interface RealtimeEvent {
  type: 'object:created' | 'object:deleted' | 'object:updated'
  data: any
}

export function useRealtimeSync(onEvent: (event: RealtimeEvent) => void) {
  const { socket, isConnected } = useSocket()

  useEffect(() => {
    if (!socket || !isConnected) return

    const handleObjectCreated = (data: any) => {
      onEvent({ type: 'object:created', data })
    }

    const handleObjectDeleted = (data: any) => {
      onEvent({ type: 'object:deleted', data })
    }

    const handleObjectUpdated = (data: any) => {
      onEvent({ type: 'object:updated', data })
    }

    socket.on('object:created', handleObjectCreated)
    socket.on('object:deleted', handleObjectDeleted)
    socket.on('object:updated', handleObjectUpdated)

    return () => {
      socket.off('object:created', handleObjectCreated)
      socket.off('object:deleted', handleObjectDeleted)
      socket.off('object:updated', handleObjectUpdated)
    }
  }, [socket, isConnected, onEvent])
}
