import { ShieldCheck } from "lucide-react";
import { disclaimer } from "@/lib/fortune";

export function ComplianceNotice({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-lg border border-gold/25 bg-paper/70 p-4 text-sm leading-7 text-ink/70">
      <div className="mb-2 flex items-center gap-2 font-semibold text-ink">
        <ShieldCheck className="h-4 w-4 text-jade" />
        合规提示
      </div>
      <p>{compact ? "内容仅供传统文化、娱乐和自我参考，不构成医疗、法律、投资、心理诊断建议，也不代表确定性预测。" : disclaimer}</p>
    </div>
  );
}
