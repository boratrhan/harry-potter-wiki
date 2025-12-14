import axiosInstance from './api.service'
import type { Character } from '../types/Characters'

export const fetchStaff = async (): Promise<Character[]> => {
  try {
    const response = await axiosInstance.get(`/characters/staff`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch staffs:', error)
    throw error
  }
}