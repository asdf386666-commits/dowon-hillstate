import type { Metadata } from "next";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  description: "요청하신 페이지를 찾을 수 없습니다. 힐스테이트 도원 센트럴 홈으로 돌아가 주세요.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="wrap notfound__inner">
        <span className="eyebrow">404 — PAGE NOT FOUND</span>
        <p className="notfound__code" aria-hidden="true">
          404
        </p>
        <h1 className="notfound__title">페이지를 찾을 수 없습니다</h1>
        <p className="notfound__desc">
          주소가 변경되었거나 삭제된 페이지입니다.
          <br />
          입력하신 주소를 다시 확인해 주세요.
        </p>
        <div className="notfound__actions">
          <a className="btn btn--gold" href="/">
            홈으로 돌아가기
          </a>
          <a className="btn btn--gold" href={CONTACT.phoneHref}>
            {CONTACT.phone} 전화상담
          </a>
        </div>
      </div>
    </main>
  );
}
