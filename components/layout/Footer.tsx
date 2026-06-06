import { CheckCircle2, PencilLine } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-dashed border-[color:var(--color-ink)] bg-white/50">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="rough-icon h-12 w-12 bg-[color:var(--color-postit)]">
              <PencilLine size={24} strokeWidth={2.8} />
            </span>
            <p className="font-heading text-3xl font-bold">Từ Vựng Mỗi Ngày</p>
          </div>
          <p className="max-w-md text-lg leading-7 text-[color:var(--color-muted-ink)]">
            Một góc học tiếng Anh nhẹ nhàng cho học sinh: học bằng thẻ, ôn lại
            đúng lúc và nhìn thấy tiến bộ mỗi ngày.
          </p>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-2xl font-bold underline-wavy">
            Học nhanh
          </h2>
          <div className="flex flex-col gap-2 text-lg">
            <Link className="footer-link" href="/topics">
              Chủ đề từ vựng
            </Link>
            <Link className="footer-link" href="/flashcards">
              Thẻ ghi nhớ
            </Link>
            <Link className="footer-link" href="/quiz">
              Kiểm tra nhanh
            </Link>
          </div>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-2xl font-bold underline-wavy">
            Gợi ý hôm nay
          </h2>
          <div className="flex items-start gap-2 text-lg leading-7">
            <CheckCircle2 className="mt-1 shrink-0" size={20} strokeWidth={2.8} />
            <p>Học 5 từ mới, làm 1 bài kiểm tra ngắn, rồi ôn lại 3 từ cũ.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
