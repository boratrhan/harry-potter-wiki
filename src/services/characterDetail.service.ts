import axiosInstance from './api.service'

export const getCharacterById = async (id: string) => {
  try {
    const response = await axiosInstance.get('/characters')
    const character = response.data.find((char: any) => char.id === id)
    return character
  } catch (error) {
    console.error('Error fetching character by ID:', error)
    throw error
  }
}