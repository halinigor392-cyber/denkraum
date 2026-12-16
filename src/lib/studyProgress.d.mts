export type QuizAttempt = { score: number; total: number; date: string }
export type StudyProgress = { cardsReviewed: number; quizzes: QuizAttempt[] }
export declare function readStudyProgress(storage?: Storage): StudyProgress
export declare function recordWordReview(storage?: Storage): StudyProgress
export declare function recordQuizResult(score: number, total: number, storage?: Storage, now?: Date): StudyProgress
