export interface User {
  id: string;
  username: string;
  balance: number;
  totalWatched: number;
}

export interface Video {
  id: string;
  ownerId: string;
  ownerName: string;
  rutubeUrl: string; // Full URL
  rutubeId: string; // Extracted ID for embed
  title: string;
  durationMinutes: number; // 1 or 2
  costPerView: number; // Equal to durationMinutes
  viewsReceived: number;
  active: boolean; // Active if owner has enough points
  createdAt: number;
}

export type ViewState = 'login' | 'register' | 'dashboard' | 'watch' | 'my-videos' | 'add-video';

export interface AlertMessage {
  type: 'success' | 'error' | 'info';
  text: string;
}
