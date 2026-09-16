export interface LevelRecord {
  stars: number; // 0 to 3
  score: number; // 0 to 100
  completedAt: string;
}

export interface UserProfile {
  username: string;
  email?: string;
  avatar: string;
  preferredTopic: string;
  brainPoints: number;
  streakCount: number;
  lastPlayedDate: string; // YYYY-MM-DD
  todayWorkoutCount: number; // Daily 5-drill workout counter
  unlockedLevel: number; // starts at 1
  levelScores: Record<number, LevelRecord>;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  brainPoints: number;
  level: number;
  streak: number;
  topic: string;
  isCurrentPlayer?: boolean;
}

const PROFILE_KEY = 'braingym_user_profile';

export const TOPIC_OPTIONS = [
  { id: 'everyday', label: '🏙️ Daily Life & Habits', description: 'Coffee, transit, household math, crowd habits, and urban numbers' },
  { id: 'riddles', label: '🧩 Aptitude & Logic Puzzles', description: 'Lateral brain teasers, spatial intuition, and out-of-the-box riddles' },
  { id: 'business', label: '💼 Commerce & Street Smarts', description: 'Real-world sizing, market guesstimates, shopping math, and decision dilemmas' },
  { id: 'tech', label: '💻 Digital Life & Gadgets', description: 'Smartphones, internet scale, everyday apps, and digital reality checks' },
  { id: 'space', label: '🚀 Science & Nature', description: 'Earth, flight, travel distances, and physical world intuition' },
];

export const AVATAR_OPTIONS = ['🧠', '⚡', '🦉', '🚀', '🥋', '🦁', '🦊', '🦾'];

function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getYesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DAILY_WORKOUT_GOAL = 5;

export function getUserProfile(): UserProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const profile = JSON.parse(raw) as UserProfile;
    
    // Ensure daily reset for todayWorkoutCount
    const today = getTodayString();
    if (profile.lastPlayedDate !== today) {
      profile.todayWorkoutCount = 0;
    }
    if (typeof profile.todayWorkoutCount !== 'number') {
      profile.todayWorkoutCount = 0;
    }
    return profile;
  } catch {
    return null;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    // Also sync legacy keys
    localStorage.setItem('braingym_completed_count', Object.keys(profile.levelScores).length.toString());
    localStorage.setItem('braingym_brain_points', profile.brainPoints.toString());
  } catch {
    // ignore
  }
}

export function updateUserTopic(topic: string): UserProfile | null {
  const profile = getUserProfile();
  if (!profile) return null;
  profile.preferredTopic = topic;
  saveUserProfile(profile);
  return profile;
}

/**
 * Updates player progress after completing a level
 */
export function recordLevelCompletion(
  levelNumber: number,
  score: number,
  earnedBP: number
): { profile: UserProfile; starsAwarded: number; streakIncremented: boolean; goalJustReached: boolean } {
  let profile = getUserProfile();
  if (!profile) {
    profile = {
      username: 'Player_1',
      avatar: '🧠',
      preferredTopic: 'tech',
      brainPoints: 100,
      streakCount: 1,
      lastPlayedDate: getTodayString(),
      todayWorkoutCount: 0,
      unlockedLevel: 1,
      levelScores: {}
    };
  }

  // Calculate Stars
  let starsAwarded = 1;
  if (score >= 90) starsAwarded = 3;
  else if (score >= 70) starsAwarded = 2;

  // Update level progress record
  const existingRecord = profile.levelScores[levelNumber];
  const bestScore = existingRecord ? Math.max(existingRecord.score, score) : score;
  const bestStars = existingRecord ? Math.max(existingRecord.stars, starsAwarded) : starsAwarded;

  profile.levelScores[levelNumber] = {
    stars: bestStars,
    score: bestScore,
    completedAt: new Date().toISOString()
  };

  // Unlock next level if this was the highest
  if (levelNumber >= profile.unlockedLevel) {
    profile.unlockedLevel = levelNumber + 1;
  }

  // Add Brain Points
  profile.brainPoints += earnedBP;

  // Streak & Daily Workout logic
  const today = getTodayString();
  const yesterday = getYesterdayString();
  let streakIncremented = false;

  const previousCount = profile.todayWorkoutCount || 0;
  if (profile.lastPlayedDate === yesterday) {
    profile.streakCount += 1;
    profile.lastPlayedDate = today;
    profile.todayWorkoutCount = 1;
    streakIncremented = true;
  } else if (profile.lastPlayedDate !== today) {
    profile.streakCount = 1;
    profile.lastPlayedDate = today;
    profile.todayWorkoutCount = 1;
    streakIncremented = true;
  } else {
    profile.todayWorkoutCount = previousCount + 1;
  }

  const goalJustReached = profile.todayWorkoutCount === DAILY_WORKOUT_GOAL;

  saveUserProfile(profile);
  return { profile, starsAwarded: bestStars, streakIncremented, goalJustReached };
}

/**
 * Generate high-stakes realistic leaderboard with current player highlighted
 */
export function getLeaderboard(): LeaderboardEntry[] {
  const profile = getUserProfile();
  
  // Benchmark seed competitors
  const competitors: Omit<LeaderboardEntry, 'rank'>[] = [
    { username: 'neuro_sage', avatar: '🦉', brainPoints: 3450, level: 12, streak: 28, topic: 'Tech & AI' },
    { username: 'synapse_sam', avatar: '⚡', brainPoints: 2980, level: 11, streak: 21, topic: 'Mind Mysteries' },
    { username: 'elena_arch', avatar: '🦾', brainPoints: 2620, level: 10, streak: 19, topic: 'Business & Strategy' },
    { username: 'fermi_fanatic', avatar: '🧠', brainPoints: 2150, level: 8, streak: 14, topic: 'Urban & Everyday' },
    { username: 'lateral_luna', avatar: '🦊', brainPoints: 1840, level: 7, streak: 12, topic: 'Sci-Fi & Space' },
    { username: 'quantum_coder', avatar: '🚀', brainPoints: 1420, level: 6, streak: 9, topic: 'Tech & AI' },
    { username: 'logic_lion', avatar: '🦁', brainPoints: 980, level: 4, streak: 6, topic: 'Mind Mysteries' },
    { username: 'mindful_mark', avatar: '🥋', brainPoints: 640, level: 3, streak: 4, topic: 'Urban & Everyday' }
  ];

  if (profile) {
    competitors.push({
      username: profile.username,
      avatar: profile.avatar || '🧠',
      brainPoints: profile.brainPoints,
      level: profile.unlockedLevel,
      streak: profile.streakCount,
      topic: profile.preferredTopic || 'Tech & AI',
      isCurrentPlayer: true
    });
  }

  // Sort descending by Brain Points
  competitors.sort((a, b) => b.brainPoints - a.brainPoints);

  return competitors.map((item, index) => ({
    ...item,
    rank: index + 1
  }));
}
