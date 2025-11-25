import { Link } from 'react-router-dom'
import { newsPosts } from '../data/news'

function NewsListPage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Danh sách tin tức</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Các cập nhật mới nhất</h2>
        <p className="text-base text-slate-300">Danh sách mẫu lấy dữ liệu tĩnh. Bạn có thể thay bằng API thật khi sẵn sàng.</p>
      </div>

      <div className="grid gap-4">
        {newsPosts.map((item) => (
          <article key={item.id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">#{item.slug}</p>
            <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-slate-300">{item.excerpt}</p>
            <Link
              to={`/news/${item.slug}`}
              className="inline-flex text-sm font-medium text-sky-400 underline underline-offset-4 hover:text-sky-300"
            >
              Xem chi tiết →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default NewsListPage

