import axiosInstance from './api.service'

export const fetchAllCharacters = async () => {
  try {
    const response = await axiosInstance.get('/characters');
    return response.data;
  } catch (error) {
    console.error('Error fetching characters:', error);
    throw error;
  }
};