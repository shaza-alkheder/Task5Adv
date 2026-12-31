import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Post, PostsInterface } from "../../interfaces";
import { posts } from "../../data/posts";

const initialState: PostsInterface = {
    posts: posts,
    currentPage: 1,
    postsPerPage: 6,
    selectedCategory: "All",
};

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        setPosts: (state, action: PayloadAction<Post[]>) => {
            state.posts = action.payload;
        },

        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
    },
});
export const { setPosts, setCurrentPage } = postSlice.actions;

export default postSlice.reducer