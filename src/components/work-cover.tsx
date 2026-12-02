/** 固定 4:3 容器，object-cover 統一填滿，不加底框。
 *  滑鼠移上（父層需有 `group`）：圖片微放大＋底部深色漸層帶出「看專案 →」。純 CSS，不增加載入負擔。 */
export function WorkCover({ src, title }: { src?: string; title: string }) {
  return (
    <div className="work-cover relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-surface-alt)]">
      {src ? (
        <>
          <img
            src={src}
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1/2 items-end bg-gradient-to-t from-black/60 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <span className="translate-y-2 text-[13px] tracking-[0.18em] text-white transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
              看專案 <span className="text-[var(--color-gold)]">→</span>
            </span>
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center">
          <span className="text-sm text-[var(--color-subtle)]">作品圖片待補</span>
        </div>
      )}
    </div>
  );
}
