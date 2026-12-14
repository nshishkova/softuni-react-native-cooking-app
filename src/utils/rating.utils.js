// Average stars and number of votes from the ratings that come with a recipe
export const getRatingSummary = (ratings = []) => {
    const count = ratings.length;

    if (!count) {
        return { average: 0, count: 0 };
    }

    const total = ratings.reduce((sum, rating) => sum + rating.stars, 0);

    return { average: total / count, count };
};

// 4 -> "4.0", 4.333 -> "4.3"
export const formatRating = (average) => average.toFixed(1);
