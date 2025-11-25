import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/Home'
import NewsListPage from './pages/NewsList'
import NewsDetailPage from './pages/NewsDetail'
import AppHeader from './components/AppHeader'
import AppFooter from './components/AppFooter'

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-10">
        <AppHeader />

        <div className="rounded-3xl border border-slate-900 bg-slate-900/30 p-8 shadow-xl backdrop-blur">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/news" element={<NewsListPage />} />
            <Route path="/news/:slug" element={<NewsDetailPage />} />
          </Routes>
        </div>

        <AppFooter />
      </div>
    </main>
  )
}

export default App
