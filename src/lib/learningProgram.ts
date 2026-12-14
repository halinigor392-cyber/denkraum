
import { supabase } from './supabase'

export interface LearningTopic {
  id: string
  topic_number: number
  slug: string
  title: string
  description: string | null
  learning_objectives: unknown
}

export interface LearningModule {
  id: string
  module_number: number
  title: string
  description: string | null
  learning_topics: LearningTopic[]
}

export interface LearningLevel {
  id: string
  cefr_level: string
  sort_order: number
  title: string
  learning_modules: LearningModule[]
}

export interface LearningProgram {
  id: string
  language_id: string
  slug: string
  title: string
  description: string | null
  learning_levels: LearningLevel[]
}

export async function getLearningPrograms(): Promise<LearningProgram[]> {
  const { data, error } = await supabase
    .from('learning_programs')
    .select(`
      id,
      language_id,
      slug,
      title,
      description,
      learning_levels (
        id,
        cefr_level,
        sort_order,
        title,
        learning_modules (
          id,
          module_number,
          title,
          description,
          learning_topics (
            id,
            topic_number,
            slug,
            title,
            description,
            learning_objectives
          )
        )
      )
    `)
    .eq('status', 'published')
    .eq('learning_levels.status', 'published')
    .eq('learning_levels.learning_modules.status', 'published')
    .eq('learning_levels.learning_modules.learning_topics.status', 'published')

  if (error) {
    console.error('Failed to load learning programs:', error)
    throw error
  }

  return (data ?? []).map((program) => ({
    ...program,
    learning_levels: [...(program.learning_levels ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((level) => ({
        ...level,
        learning_modules: [...(level.learning_modules ?? [])]
          .sort((a, b) => a.module_number - b.module_number)
          .map((module) => ({
            ...module,
            learning_topics: [...(module.learning_topics ?? [])]
              .sort((a, b) => a.topic_number - b.topic_number),
          })),
      })),
  })) as LearningProgram[]
}