import axiosInstance from './api.service'
import type { Character } from '../types/Characters'

export const fetchCharactersByHouse = async (houseName: string): Promise<Character[]> => {
  try {
    const response = await axiosInstance.get(`/characters/house/${houseName}`)
    return response.data
  } catch (error) {
    console.error('Failed to fetch characters by house:', error)
    throw error
  }
}