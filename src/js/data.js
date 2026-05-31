// src/js/data.js
let blogs = JSON.parse(localStorage.getItem('blogs') || '[]');

const save = () => localStorage.setItem('blogs', JSON.stringify(blogs));

export const getBlogs = () => blogs;
export const addBlog = (blog) => { blogs.unshift(blog); save(); };
export const deleteBlog = (id) => { blogs = blogs.filter(b => b.id !== id); save(); };
export const updateBlog = (id, data) => {
  blogs = blogs.map(b => b.id === id ? { ...b, ...data } : b);
  save();
};
export const getAllTags = () => [...new Set(blogs.flatMap(b => b.tags || []))].sort();
