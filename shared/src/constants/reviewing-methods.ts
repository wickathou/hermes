export const ReviewingMethods = {
    GAVEL: 'gavel',
    SCORE: 'score',
    STACK_RANK: 'stack_rank',
} as const

export type ReviewingMethod = (typeof ReviewingMethods)[keyof typeof ReviewingMethods]