import { User, Video } from '../types';

const USERS_KEY = 'ruflow_users';
const VIDEOS_KEY = 'ruflow_videos';
const CURRENT_USER_KEY = 'ruflow_current_user_id';

// Helpers
const generateId = () => Math.random().toString(36).substr(2, 9);
const getStore = <T>(key: string): T[] => JSON.parse(localStorage.getItem(key) || '[]');
const setStore = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

// Rutube Parser
export const extractRutubeId = (url: string): string | null => {
  try {
    // Handle formats like: https://rutube.ru/video/1234567.../
    const match = url.match(/video\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  } catch (e) {
    return null;
  }
};

export const api = {
  // Auth
  register: (username: string): { success: boolean; message: string; user?: User } => {
    const users = getStore<User>(USERS_KEY);
    if (users.find(u => u.username === username)) {
      return { success: false, message: 'Пользователь уже существует' };
    }
    const newUser: User = {
      id: generateId(),
      username,
      balance: 100, // Bonus 100 points
      totalWatched: 0,
    };
    users.push(newUser);
    setStore(USERS_KEY, users);
    localStorage.setItem(CURRENT_USER_KEY, newUser.id);
    return { success: true, message: 'Регистрация успешна! +100 баллов.', user: newUser };
  },

  login: (username: string): { success: boolean; message: string; user?: User } => {
    const users = getStore<User>(USERS_KEY);
    const user = users.find(u => u.username === username);
    if (!user) {
      return { success: false, message: 'Пользователь не найден' };
    }
    localStorage.setItem(CURRENT_USER_KEY, user.id);
    return { success: true, message: 'Вход выполнен', user };
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const id = localStorage.getItem(CURRENT_USER_KEY);
    if (!id) return null;
    const users = getStore<User>(USERS_KEY);
    return users.find(u => u.id === id) || null;
  },

  // Videos
  addVideo: (ownerId: string, url: string, title: string, duration: number): { success: boolean; message: string } => {
    const rutubeId = extractRutubeId(url);
    if (!rutubeId) return { success: false, message: 'Неверная ссылка Rutube' };

    const videos = getStore<Video>(VIDEOS_KEY);
    const users = getStore<User>(USERS_KEY);
    const owner = users.find(u => u.id === ownerId);
    
    if (!owner) return { success: false, message: 'Ошибка авторизации' };

    const newVideo: Video = {
      id: generateId(),
      ownerId,
      ownerName: owner.username,
      rutubeUrl: url,
      rutubeId,
      title,
      durationMinutes: duration,
      costPerView: duration, // 1 min = 1 point, 2 min = 2 points
      viewsReceived: 0,
      active: true,
      createdAt: Date.now()
    };

    videos.push(newVideo);
    setStore(VIDEOS_KEY, videos);
    return { success: true, message: 'Видео добавлено в ротацию' };
  },

  getVideosForRotation: (currentUserId: string): Video[] => {
    const videos = getStore<Video>(VIDEOS_KEY);
    const users = getStore<User>(USERS_KEY);
    
    // Filter out my own videos
    // Filter only videos where owner has enough balance
    return videos.filter(v => {
      if (v.ownerId === currentUserId) return false;
      const owner = users.find(u => u.id === v.ownerId);
      return owner && owner.balance >= v.costPerView;
    }).sort(() => Math.random() - 0.5); // Shuffle
  },

  getMyVideos: (userId: string): Video[] => {
    return getStore<Video>(VIDEOS_KEY).filter(v => v.ownerId === userId);
  },

  deleteVideo: (videoId: string) => {
    let videos = getStore<Video>(VIDEOS_KEY);
    videos = videos.filter(v => v.id !== videoId);
    setStore(VIDEOS_KEY, videos);
  },

  // Transaction
  completeWatch: (watcherId: string, videoId: string): { success: boolean; message: string; earned?: number } => {
    const users = getStore<User>(USERS_KEY);
    const videos = getStore<Video>(VIDEOS_KEY);

    const watcherIndex = users.findIndex(u => u.id === watcherId);
    const videoIndex = videos.findIndex(v => v.id === videoId);

    if (watcherIndex === -1 || videoIndex === -1) {
      return { success: false, message: 'Ошибка транзакции' };
    }

    const video = videos[videoIndex];
    const ownerIndex = users.findIndex(u => u.id === video.ownerId);

    if (ownerIndex === -1) {
       // Only update watcher if owner deleted account (edge case)
       users[watcherIndex].balance += video.costPerView;
       users[watcherIndex].totalWatched += 1;
       setStore(USERS_KEY, users);
       return { success: true, message: `Начислено ${video.costPerView} баллов`, earned: video.costPerView };
    }

    // Check if owner still has balance (double check)
    if (users[ownerIndex].balance < video.costPerView) {
      return { success: false, message: 'У автора закончились баллы, видео пропущено.' };
    }

    // Transfer points
    users[ownerIndex].balance -= video.costPerView;
    users[watcherIndex].balance += video.costPerView;
    users[watcherIndex].totalWatched += 1;
    
    // Update video stats
    videos[videoIndex].viewsReceived += 1;

    setStore(USERS_KEY, users);
    setStore(VIDEOS_KEY, videos);

    return { success: true, message: `Просмотр засчитан! +${video.costPerView} баллов`, earned: video.costPerView };
  }
};
