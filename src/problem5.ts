


type QuizSummary = {
    total: number;
    average: number;
};

const getQuizSummary = (scores: number[]): QuizSummary => {
    const total = scores.reduce((sum, score) => sum + score, 0);

    const average = scores.length ? total / scores.length : 0;

    return { total, average };
};