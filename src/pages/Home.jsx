function HomePage() {
  return (
    <section className="space-y-6">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Template React Tailwind</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Bắt đầu dự án của bạn chỉ trong vài phút
      </h1>
      <p className="text-base text-slate-300">
        Đây là trang chủ mẫu để bạn thay bằng nội dung thật. Cấu trúc đã sẵn sàng cho Tailwind CSS và React Router 6,
        giúp bạn triển khai layout nhiều trang mà không cần cấu hình phức tạp.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {['Vite + React + Tailwind', 'HMR mặc định', 'Utility-first CSS'].map((feature) => (
          <div key={feature} className="rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-6 text-center text-sm">
            {feature}
          </div>
        ))}
      </div>
    </section>
  )
}

export default HomePage

