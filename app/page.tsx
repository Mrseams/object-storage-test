'use client'

import { useState, useEffect, useCallback } from 'react'
import { SocketProvider, useSocket } from '@/lib/socket-context'
import { useObjectAPI, ObjectData } from '@/lib/hooks'
import { useRealtimeSync } from '@/lib/use-realtime-sync'
import { CreateObjectForm } from '@/components/create-object-form'
import { ObjectList } from '@/components/object-list'
import { Button } from '@/components/ui/button'
import { RefreshCw, AlertCircle } from 'lucide-react'

function PageContent() {
  const { getObjects, createObject, deleteObject } = useObjectAPI()
  const { isConnected } = useSocket()
  const [objects, setObjects] = useState<ObjectData[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchObjects = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getObjects()
      console.log(data)
      setObjects(data)
    } catch (err) {
      setError(`Failed to load objects: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setIsLoading(false)
    }
  }, [getObjects])

  useEffect(() => {
    fetchObjects()
  }, [fetchObjects])

  const handleCreateObject = async (formData: FormData) => {
    setIsCreating(true)
    setError(null)
    try {
      await createObject(formData)
      await fetchObjects()
    } catch (err) {
      setError(`Failed to create object: ${err instanceof Error ? err.message : 'Unknown error'}`)
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteObject = async (id: string) => {
    try {
      await deleteObject(id)
      await fetchObjects()
    } catch (err) {
      throw err
    }
  }

  const handleRealtimeEvent = useCallback(async (event: any) => {
    console.log('[ ] Realtime event:', event.type)
    if (event.type === 'object:created' || event.type === 'object:deleted') {
      await fetchObjects()
    }
  }, [fetchObjects])

  useRealtimeSync(handleRealtimeEvent)

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Object Gallery</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Create and manage your objects with real-time synchronization
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-yellow-500'}`} />
                <span className="text-xs text-muted-foreground">
                  {isConnected ? 'Live' : 'Syncing...'}
                </span>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={fetchObjects}
                disabled={isLoading}
                title="Refresh objects"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 px-4 py-3 bg-destructive/10 text-destructive rounded-lg">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <CreateObjectForm onSubmit={handleCreateObject} isLoading={isCreating} />
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">
                  Objects ({objects.length})
                </h2>
              </div>
              {isLoading && objects.length === 0 ? (
                <div className="flex items-center justify-center py-16">
                  <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4" />
                    <p className="text-muted-foreground">Loading objects...</p>
                  </div>
                </div>
              ) : (
                <ObjectList
                  objects={objects}
                  onDelete={handleDeleteObject}
                  onRefresh={fetchObjects}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function Page() {
  return (
    <SocketProvider>
      <PageContent />
    </SocketProvider>
  )
}
