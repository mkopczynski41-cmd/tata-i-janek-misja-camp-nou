export type TabId =
  | 'pulpit'
  | 'misja'
  | 'plan'
  | 'zywienie'
  | 'odznaki'
  | 'poziomy'
  | 'postepy';

export type ExercisePhase = 'rozgrzewka' | 'trening' | 'wyciszenie';

export interface PlayerExerciseVariant {
  task: string;
  repsOrTempo: string;
  tip: string;
}

export interface ExerciseStep {
  id: string;
  name: string;
  phase: ExercisePhase;
  durationSec: number;
  equipment: string[];
  quietTip: string;
  mateusz: PlayerExerciseVariant;
  janek: PlayerExerciseVariant;
}

export interface Mission {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  focus: string;
  durationMinutes: number;
  pointsReward: number;
  equipmentSummary: string[];
  coachIntro: string;
  steps: ExerciseStep[];
}

export interface WeekDayPlan {
  id: string;
  shortName: string;
  fullName: string;
  type: 'misja' | 'regeneracja';
  title: string;
  description: string;
  suggestedMissionId?: string;
  bonusPoints: number;
}

export interface NutritionGuideline {
  id: string;
  title: string;
  detail: string;
  example: string;
}

export interface DailyHabit {
  id: string;
  person: 'mateusz' | 'janek' | 'razem';
  label: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: 'misje' | 'seria' | 'styl' | 'zespol';
  pointsBonus: number;
  requirementLabel: string;
  iconKey:
    | 'whistle'
    | 'flame'
    | 'trophy'
    | 'shield'
    | 'star'
    | 'droplet'
    | 'calendar'
    | 'footprints'
    | 'target'
    | 'heart'
    | 'award'
    | 'crown';
}

export interface LevelDefinition {
  id: string;
  rank: number;
  name: string;
  stage: string;
  minPoints: number;
  description: string;
  milestoneReward: string;
}

export interface WeightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  note: string;
}

export type JanekSkillType =
  | 'pompki'
  | 'deska'
  | 'równowaga'
  | 'przysiady';

export interface JanekSkillEntry {
  id: string;
  date: string; // YYYY-MM-DD
  skillType: JanekSkillType;
  value: number;
  unit: string;
  variantLabel: string;
  note: string;
}

export interface CompletedMissionLog {
  id: string;
  missionId: string;
  missionTitle: string;
  date: string; // YYYY-MM-DD
  pointsEarned: number;
  durationMinutes: number;
}

export interface AppState {
  version: number;
  points: number;
  streak: number;
  bestStreak: number;
  lastMissionDate: string | null; // YYYY-MM-DD
  selectedMissionId: string;
  completedMissions: CompletedMissionLog[];
  weekCompletedDayIds: string[];
  weekStartedDate: string; // YYYY-MM-DD
  unlockedBadgeIds: string[];
  badgeUnlockedDates: Record<string, string>;
  mateuszWeights: WeightEntry[];
  janekSkills: JanekSkillEntry[];
  checkedNutritionHabitsDate: string;
  checkedNutritionHabitIds: string[];
  soundEnabled: boolean;
}
