import { useCallback } from 'react'
import axios, { AxiosInstance } from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

let apiClient: AxiosInstance | null = null

function getApiClient(): AxiosInstance {
  if (!apiClient) {
    apiClient = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    })
  }
  return apiClient
}

export interface ObjectData {
  _id: string
  name: string
  description: string
  image_url: string
  created_at: string
  updatedAt: string
}

export function useObjectAPI() {
  const getObjects = useCallback(async (): Promise<ObjectData[]> => {
    try {
      const response = await getApiClient().get('/api/objects')
      return response.data
    } catch (error) {
      console.error('[ ] Error fetching objects:', error)
      throw error
    }
  }, [])

  const createObject = useCallback(
    async (formData: FormData): Promise<ObjectData> => {
      try {
        const response = await getApiClient().post('/api/objects', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        })
        return response.data
      } catch (error) {
        console.error('[ ] Error creating object:', error)
        throw error
      }
    },
    []
  )

  const deleteObject = useCallback(async (id: string): Promise<void> => {
    try {
      await getApiClient().delete(`/api/objects/${id}`)
    } catch (error) {
      console.error('[ ] Error deleting object:', error)
      throw error
    }
  }, [])

  return { getObjects, createObject, deleteObject }
}
