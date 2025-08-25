import { create } from 'zustand'


export const useAppStore = create((set) => ({
lang: 'en',
theme: 'light',
messages: [],
setLang: (lang) => set({ lang }),
toggleTheme: () => set((s)=>({ theme: s.theme === 'light' ? 'dark' : 'light' })),
addMessage: (msg) => set((s)=>({ messages: [...s.messages, msg] })),
clearMessages: () => set({ messages: [] }),
}))