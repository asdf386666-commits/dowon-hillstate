import Image from "next/image";
import { CONTACT } from "@/lib/site";
import { IconPhone } from "./icons";

/** 방문예약 고객 혜택 포스터 배너 (메인·할인혜택·방문예약 페이지 공용) */
export default function VisitPromo() {
  return (
    <div className="visit-promo" data-reveal>
      <div className="visit-promo__head">
        <span className="visit-promo__eyebrow">SPECIAL EVENT · 방문예약 고객 혜택</span>
      </div>

      <div className="visit-promo__body">
        <a
          className="visit-promo__poster"
          href={CONTACT.phoneHref}
          aria-label={`방문예약 및 상담 문의 ${CONTACT.phone} 전화 연결`}
        >
          <Image
            src="/images/visit-promo.jpg"
            alt="힐스테이트 도원 센트럴 오피스텔 84㎡ 2억대 마지막 부적격 세대 – 예약 후 방문 시 신세계 상품권 제공 · 상담 문의 1800-1995"
            width={1373}
            height={2048}
            sizes="(max-width: 900px) 88vw, 380px"
          />
        </a>

        <div className="visit-promo__side">
          <span className="visit-promo__kicker">HILLSTATE · VISIT BENEFIT</span>
          <p className="visit-promo__title">
            예약 후 방문만 해도
            <br />
            <em>신세계 상품권</em> 제공
          </p>
          <ul className="visit-promo__list">
            <li>
              <b>84㎡ · 2억대</b>
              <span>중구 태평로</span>
            </li>
            <li>
              <b>마지막 부적격 세대</b>
              <span>계약 시 특별 선물</span>
            </li>
            <li>
              <b>대단지 첫 입주</b>
              <span>태평로 대장단지</span>
            </li>
          </ul>
          <a className="btn btn--gold visit-promo__cta" href={CONTACT.phoneHref}>
            <IconPhone />
            방문예약 · 상담 문의 {CONTACT.phone}
          </a>
          <p className="visit-promo__hint">포스터를 클릭하면 바로 전화 연결됩니다.</p>
        </div>
      </div>
    </div>
  );
}
