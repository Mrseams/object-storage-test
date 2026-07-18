'use client'

import { useState, useEffect } from 'react'
import { ObjectData } from '@/lib/hooks'
import { Button } from '@/components/ui/button'
import { Trash2, AlertCircle, Loader2 } from 'lucide-react'
import Image from 'next/image'

interface ObjectListProps {
  objects: ObjectData[]
  onDelete: (id: string) => Promise<void>
  onRefresh: () => Promise<void>
}

export function ObjectList({ objects, onDelete, onRefresh }: ObjectListProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    setLoadingId(id)
    setError(null)
    try {
      await onDelete(id)
      await onRefresh()
    } catch (err) {
      setError(`Failed to delete object: ${err instanceof Error ? err.message : 'Unknown error'}`)
      setLoadingId(null)
    }
  }

  if (objects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">No objects yet</h3>
          <p className="text-sm text-muted-foreground">Create your first object to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-destructive/10 text-destructive rounded-lg">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {objects.map((obj) => (
          <div
            key={obj._id}
            className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow"
          >
            <div className="relative w-full h-48 bg-muted">
              {obj.image_url ? (
                <Image
                  src={obj.image_url}
                  alt={obj.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-secondary">
                  <span className="text-muted-foreground text-sm">No image</span>
                </div>
              )}
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-foreground truncate mb-1">{obj.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{obj.description}</p>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span>{new Date(obj.created_at).toLocaleDateString()}</span>
              </div>

              <Button
                variant="destructive"
                size="sm"
                className="w-full"
                onClick={() => handleDelete(obj._id)}
                disabled={loadingId === obj._id}
              >
                {loadingId === obj._id ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </>
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
