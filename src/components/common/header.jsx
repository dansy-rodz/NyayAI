import { useEffect } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { STRINGS } from '../../i18n'


export function Header(){
const { lang, setLang, theme, toggleTheme } = useAppStore()
const t = STRINGS[lang]


useEffect(()=>{
document.documentElement.classList.toggle('dark', theme === 'dark')
}, [theme])


return (
<header className="w-full border-b border-zinc-200 dark:border-zinc-800">
<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
<h1 className="text-xl font-semibold">{t.title}</h1>
<div className="flex gap-2 items-center">
<label className="text-sm">{t.language}</label>
<select value={lang} onChange={(e)=>setLang(e.target.value)} className="px-2 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800">
<option value="en">English</option>
<option value="hi">हिन्दी</option>
<option value="mr">मराठी</option>
<option value="te">తెలుగు</option>
</select>
<button onClick={toggleTheme} className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">🌓</button>
</div>
</div>
</header>
)
}