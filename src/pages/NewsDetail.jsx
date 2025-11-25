import { Link, useParams } from 'react-router-dom'
import { newsPosts } from '../data/news'

function NewsDetailPage() {
  const { slug } = useParams()
  const article = newsPosts.find((item) => item.slug === slug)

  if (!article) {
    return (
      <section className="space-y-4">
        <p className="text-sm text-slate-400">Không tìm thấy bài viết.</p>
        <Link to="/news" className="text-sm font-medium text-sky-400 underline underline-offset-4">
          Quay lại danh sách
        </Link>
      </section>
    )
  }

  return (
    <article className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Tin tức</p>
        <h1 className="text-4xl font-semibold text-white">{article.title}</h1>
      </div>
      <p className="text-base text-slate-300">{article.body}</p>
      <div className="flex gap-4 text-sm">
        <Link to="/news" className="font-medium text-sky-400 underline underline-offset-4">
          ← Quay lại danh sách
        </Link>
        <Link to="/" className="text-slate-400 underline underline-offset-4 hover:text-slate-200">
          Về trang chủ
        </Link>
      </div>
    </article>
  )
}

export default NewsDetailPage

