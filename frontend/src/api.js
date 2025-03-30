import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Data fetching functions
export const fetchNews = async () => {
  try {
    const response = await api.get('/news');
    return response.data;
  } catch (error) {
    console.error('Error fetching news:', error);
    return { items: [] };
  }
};

export const fetchTweets = async () => {
  try {
    const response = await api.get('/tweets');
    return response.data;
  } catch (error) {
    console.error('Error fetching tweets:', error);
    return { items: [] };
  }
};

export const fetchYouTubeVideos = async () => {
  try {
    const response = await api.get('/youtube');
    return response.data;
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    return { items: [] };
  }
};

export const fetchRedditPosts = async () => {
  try {
    const response = await api.get('/reddit');
    return response.data;
  } catch (error) {
    console.error('Error fetching Reddit posts:', error);
    return { items: [] };
  }
};

export const fetchInsights = async () => {
  try {
    const response = await api.get('/insights');
    return response.data;
  } catch (error) {
    console.error('Error fetching insights:', error);
    return { items: [] };
  }
};

export const fetchAllData = async () => {
  try {
    const response = await api.get('/all');
    return response.data;
  } catch (error) {
    console.error('Error fetching all data:', error);
    return {
      news: { items: [] },
      tweets: { items: [] },
      youtube: { items: [] },
      reddit: { items: [] },
      insights: { items: [] }
    };
  }
}; 