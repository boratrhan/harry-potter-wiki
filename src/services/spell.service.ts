import axiosInstance from './api.service'
import type { Spell } from '../types/Spell'

export const fetchSpells = async (): Promise<Spell[]> => {
  try {
    const response = await axiosInstance.get(`/spells`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch spells:', error)
    throw error
  }
}