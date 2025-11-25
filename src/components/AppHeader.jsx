import { Link } from 'react-router-dom'

const navigation = [
  { path: '/', label: 'Home' },
  { path: '/news', label: 'List tin tức' },
]

function AppHeader() {
  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500">React Router v6</p>
        <h1 className="text-2xl font-semibold text-white">Template nhiều trang tối giản</h1>
      </div>
      <nav className="flex flex-wrap gap-3 text-sm font-medium">
        {navigation.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="rounded-full border border-slate-800 px-4 py-2 text-slate-200 transition hover:bg-slate-900/60"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default AppHeader

