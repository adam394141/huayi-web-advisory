"use client";

import { useEffect, useRef, useState } from "react";
import { shouldAnimate } from "@/lib/motion";

/**
 * 顧問方法圖（取代 /home/method.svg 靜態圖）。
 * 捲入畫面時：外框弧線描繪 → 診斷點亮 → 金線延伸 → 策略點亮 → 金線延伸 → 執行點亮 → 節點呼吸。
 * 純 SVG + CSS，無外部套件。預設渲染為完成狀態，減少動態 / 無 JS 時直接顯示完整圖。
 */
type Step = { title: string; desc: string };

export function MethodDiagram({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "armed" | "in">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !shouldAnimate() || !("IntersectionObserver" in window)) return;
    const arm = requestAnimationFrame(() => setState("armed"));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => { cancelAnimationFrame(arm); observer.disconnect(); };
  }, []);

  return (
    <div
      ref={ref}
      data-state={state}
      className="method-diagram"
    >
      <div className="overflow-hidden rounded-[var(--radius-module)] bg-[var(--color-surface)]">
      <svg viewBox="0 0 1400 600" fill="none" role="img" aria-label="華翼顧問方法流程：診斷、策略、執行" className="block h-auto w-full">
        <path className="md-arc" pathLength={1} d="M300 300C500 80 900 80 1100 300" stroke="#E0DDD5" />
        <path className="md-arc" pathLength={1} d="M300 300C500 520 900 520 1100 300" stroke="#E0DDD5" />
        <path className="md-line md-line-1" pathLength={1} d="M300 300H700" stroke="#D4A000" strokeWidth={2} />
        <path className="md-line md-line-2" pathLength={1} d="M700 300H1100" stroke="#D4A000" strokeWidth={2} />

        {[300, 700, 1100].map((cx, i) => (
          <g key={cx} className={`md-node md-node-${i + 1}`} style={{ transformOrigin: `${cx}px 300px` }}>
            <circle cx={cx} cy={300} r={104} fill="#FDFCFA" stroke="#D4A000" strokeWidth={2} />
          </g>
        ))}

        <g stroke="#1A1A1A" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
          <g className="md-icon md-icon-1">
            <circle cx="290" cy="286" r="30" />
            <path d="m313 310 28 28" />
          </g>
          <g className="md-icon md-icon-2">
            <path d="M665 330V266h70v64h-70Zm0-40h70m-35-24v64" />
          </g>
          <g className="md-icon md-icon-3">
            <path d="m1073 301 20 20 36-46" />
            <path d="M1070 347h60" />
          </g>
        </g>

        <g fill="#FFBF00">
          <circle className="md-dot md-dot-1" cx="500" cy="300" r="6" style={{ transformOrigin: "500px 300px" }} />
          <circle className="md-dot md-dot-2" cx="900" cy="300" r="6" style={{ transformOrigin: "900px 300px" }} />
        </g>
      </svg>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className={`md-step md-step-${i + 1} text-center`}>
            <div className="flex items-center justify-center gap-3">
              <span className="text-[2rem] font-light text-[var(--color-faint)]/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[1.2rem] font-semibold text-[var(--color-fg)] md:text-[1.4rem]">
                {step.title}
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-body)]">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
