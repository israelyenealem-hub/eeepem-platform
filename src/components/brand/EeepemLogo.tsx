import React from "react";

export function EeepemLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="8" fill="#0F2744" />
        <path d="M9 15H31" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M11 28C11 22.4772 15.0294 18 20 18C24.9706 18 29 22.4772 29 28" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 10V28" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="15" r="2.75" fill="#C68B17" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-bold tracking-tight text-navy-900">EEEPEM</span>
        {!compact && <span className="text-xs font-medium text-slate-600">Ethiopian Engineers Equity Movement</span>}
      </div>
    </div>
  );
}
