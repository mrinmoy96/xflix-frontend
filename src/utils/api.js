import axios from "axios";

// Crio's XFlix backend (public hosted instance)
const BASE_URL = "https://xflix-node.qxf2.com";
//const BASE_URL = "13.206.222.10:8081/video/608679fa52bdf000201cb674";

const api = axios.create({ baseURL: BASE_URL });

// GET /v1/videos  — supports ?title=, ?genres=, ?contentRating=, ?sortBy=
export const getVideos = (params = {}) => api.get("/v1/videos", { params });

// GET /v1/videos/:id
export const getVideoById = (id) => api.get(`/v1/videos/${id}`);

// PATCH /v1/videos/:id/views
export const incrementViews = (id) =>
  api.patch(`/v1/videos/${id}/views`, { operator: "increase", viewCount: 1 });

// PATCH /v1/videos/:id/votes
// vote: "upVote" | "downVote", change: "increase" | "decrease"
export const updateVotes = (id, vote, change) =>
  api.patch(`/v1/videos/${id}/votes`, { vote, change });

// POST /v1/videos
export const uploadVideo = (data) => api.post("/v1/videos", data);

export default api;
