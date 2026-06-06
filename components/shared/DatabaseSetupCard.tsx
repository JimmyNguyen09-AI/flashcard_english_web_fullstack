import { Database, Terminal } from "lucide-react";

import { PaperCard } from "@/components/shared/PaperCard";

export function DatabaseSetupCard() {
  return (
    <PaperCard className="p-6 md:p-8" decoration="tape">
      <div className="mb-5 flex items-center gap-4">
        <div className="rough-icon bg-[color:var(--color-postit)]">
          <Database size={30} strokeWidth={2.8} />
        </div>
        <div>
          <p className="sticky-label mb-2 w-fit">Cần cấu hình database</p>
          <h2 className="font-heading text-4xl font-bold">
            Thêm DATABASE_URL để dùng dữ liệu thật
          </h2>
        </div>
      </div>
      <p className="text-xl leading-8 text-[color:var(--color-muted-ink)]">
        Tạo file `.env.local` từ `.env.example`, điền chuỗi kết nối PostgreSQL,
        rồi chạy lệnh tạo bảng.
      </p>
      <div className="note-box mt-5 flex items-start gap-3 bg-[color:var(--color-postit)] text-lg">
        <Terminal className="mt-1 shrink-0" size={22} strokeWidth={2.8} />
        <code className="break-words">
          cp .env.example .env.local && npm run db:push
        </code>
      </div>
    </PaperCard>
  );
}
