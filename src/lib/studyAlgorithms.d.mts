export type ReviewQuality = 'again' | 'hard' | 'good' | 'easy'
export declare function filterWords<T extends { id: number; level: string }>(words: T[], level?: string, favourites?: number[], savedOnly?: boolean): T[]
export declare function scoreQuiz(answers: number[], questions: Array<{ answer: number }>): number
export declare function nextReviewDate(quality: ReviewQuality, previousInterval?: number, now?: Date): Date
