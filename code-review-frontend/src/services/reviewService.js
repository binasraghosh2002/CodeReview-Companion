import api from "../api/axios";

export const getAllReviews = async (
    page = 0,
    size = 5,
    sortBy = "createdAt",
    direction = "desc",
    language = "",
    status = "",
    keyword = ""
) => {

    const response = await api.get("/reviews", {
        params: {
            page,
            size,
            sortBy,
            direction,
            language,
            status,
            keyword
        }
    });

    return response.data;
};

export const getReviewById = async (id) => {

    const response = await api.get(`/reviews/${id}`);

    return response.data;
};

export const createReview = async (review) => {

    const response = await api.post("/reviews", review);

    return response.data;
};

export const updateReview = async (id, review) => {

    const response = await api.put(`/reviews/${id}`, review);

    return response.data;
};

export const deleteReview = async (id) => {

    const response = await api.delete(`/reviews/${id}`);

    return response.data;
};