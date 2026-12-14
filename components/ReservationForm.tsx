"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT, TIME_SLOTS } from "@/lib/site";
import { IconCalendar, IconCheck, IconPhone } from "./icons";

// 기본값은 FormSubmit(무료·계정 불필요). 배포 시 다른 폼 서비스(Web3Forms, Formspree 등)로
// 바꾸려면 .env 에 NEXT_PUBLIC_FORM_ENDPOINT 를 지정하면 된다.
const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT || `https://formsubmit.co/ajax/${CONTACT.email}`;

// AJAX(fetch JSON)는 브라우저·Cloudflare·CORS 상황에 따라 막힐 수 있다. 그럴 때는 같은 접수처로
// 숨은 iframe 을 대상으로 일반 form POST 를 보낸다(브라우저가 직접 전송하므로 CORS 영향 없음).
const FORM_POST_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_POST_ENDPOINT || `https://formsubmit.co/${CONTACT.email}`;
const FORM_FRAME_NAME = "rv-post-frame";

type Fields = {
  name: string;
  phone: string;
  date: string;
  time: string;
  message: string;
};

const EMPTY: Fields = { name: "", phone: "", date: "", time: "", message: "" };

/** 모달이 transform/will-change 가 걸린 부모 안에서도 화면 기준으로 뜨도록 body 로 보낸다. */
function Portal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(children, document.body);
}

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

function formatDateKo(value: string) {
  if (!value) return "-";
  const [y, m, d] = value.split("-");
  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];
  const day = new Date(`${value}T00:00:00`).getDay();
  return `${y}.${m}.${d} (${dayNames[day] ?? ""})`;
}

export default function ReservationForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [consent, setConsent] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState<"none" | "done" | "manual">("none");
  const [manualTitle, setManualTitle] = useState("예약 내용을 전달하지 못했습니다");
  const [manualReason, setManualReason] = useState("");
  const [minDate, setMinDate] = useState("");
  const [submitted, setSubmitted] = useState<Fields | null>(null);
  const [copied, setCopied] = useState(false);

  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
      today.getDate(),
    ).padStart(2, "0")}`;
    setMinDate(iso);
  }, []);

  useEffect(() => {
    if (modal === "none") return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal]);

  const closeModal = () => {
    setModal("none");
    lastFocus.current?.focus();
  };

  const update = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Fields | "consent", string>> = {};
    if (!fields.name.trim()) next.name = "성함을 입력해 주세요.";
    const digits = fields.phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "연락 가능한 번호를 정확히 입력해 주세요.";
    if (!fields.date) next.date = "방문 희망일을 선택해 주세요.";
    if (!fields.time) next.time = "희망 시간대를 선택해 주세요.";
    if (!consent) next.consent = "개인정보 수집·이용 동의는 필수입니다.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const payloadFor = (f: Fields) => ({
    _subject: `[방문예약] 힐스테이트 도원 센트럴 · ${f.name}`,
    _template: "table",
    _captcha: "false",
    성함: f.name,
    연락처: f.phone,
    희망방문일: f.date,
    희망시간대: f.time,
    문의사항: f.message || "-",
    개인정보동의: "동의함",
    접수경로: "홈페이지 방문예약 폼",
  });

  const mailtoHref = (f: Fields) => {
    const body = [
      `성함: ${f.name}`,
      `연락처: ${f.phone}`,
      `희망 방문일: ${f.date}`,
      `희망 시간대: ${f.time}`,
      `문의사항: ${f.message || "-"}`,
      "",
      "힐스테이트 도원 센트럴 홈페이지 방문예약 신청",
    ].join("\n");
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `[방문예약] 힐스테이트 도원 센트럴 · ${f.name}`,
    )}&body=${encodeURIComponent(body)}`;
  };

  const summaryText = (f: Fields) =>
    [
      "[방문예약] 힐스테이트 도원 센트럴",
      `성함: ${f.name}`,
      `연락처: ${f.phone}`,
      `희망 방문일: ${f.date}`,
      `희망 시간대: ${f.time}`,
      `문의사항: ${f.message || "-"}`,
    ].join("\n");

  const copySummary = async (f: Fields) => {
    const text = summaryText(f);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  /** AJAX 가 막혔을 때: 브라우저가 직접 POST 하도록 숨은 iframe 으로도 한 번 보낸다. */
  const nativeSubmit = (f: Fields) => {
    try {
      let frame = document.getElementsByName(FORM_FRAME_NAME)[0] as HTMLIFrameElement | undefined;
      if (!frame) {
        frame = document.createElement("iframe");
        frame.name = FORM_FRAME_NAME;
        frame.title = "예약 접수 전송";
        frame.style.display = "none";
        document.body.appendChild(frame);
      }

      const form = document.createElement("form");
      form.method = "POST";
      form.action = FORM_POST_ENDPOINT;
      form.target = FORM_FRAME_NAME;
      form.acceptCharset = "UTF-8";
      form.style.display = "none";

      Object.entries(payloadFor(f)).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      window.setTimeout(() => form.remove(), 60000);
      return true;
    } catch {
      return false;
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    if (!validate()) {
      const firstInvalid = document.querySelector<HTMLElement>('[data-invalid="true"] input, [data-invalid="true"] select');
      firstInvalid?.focus();
      return;
    }

    const snapshot = { ...fields };
    setBusy(true);

    let ajaxOk = false;

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 10000);
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payloadFor(snapshot)),
        signal: controller.signal,
      });
      window.clearTimeout(timer);

      const data = (await res.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null;

      ajaxOk = Boolean(
        res.ok && data && (data.success === true || String(data.success).toLowerCase() === "true"),
      );
    } catch {
      ajaxOk = false;
    }

    setBusy(false);

    if (ajaxOk) {
      setSubmitted(snapshot);
      setModal("done");
      setFields(EMPTY);
      setConsent(false);
      return;
    }

    // fetch 가 막혔을 때(Cloudflare·CORS·미활성 등) 브라우저가 직접 POST 하도록 재전송한다.
    const sent = nativeSubmit(snapshot);
    setSubmitted(snapshot);
    setManualTitle(sent ? "예약 내용을 접수처로 전송했습니다" : "예약 내용을 전달하지 못했습니다");
    setManualReason(
      sent
        ? "자동 접수 확인은 어려웠지만, 작성하신 내용을 접수처 메일로 직접 전송했습니다. 확인이 필요하시면 아래 전화로 한 번 더 연락 주시면 가장 확실합니다."
        : "자동 접수와 직접 전송이 모두 완료되지 않았습니다. 아래 전화 예약이나 메일 보내기를 이용해 주세요.",
    );
    setModal("manual");

    if (sent) {
      setFields(EMPTY);
      setConsent(false);
    }
  };

  return (
    <>
      <div className="form-card" id="reserve-form">
        <h3 className="form-card__title">방문예약 신청</h3>
        <p className="form-card__desc">
          희망하시는 날짜와 시간을 남겨주시면 담당자가 확인 후 연락드립니다. 견본주택 위치도
          함께 안내드립니다.
        </p>

        <form className="form" onSubmit={onSubmit} noValidate>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />

          <div className="form__row">
            <div className="field" data-invalid={Boolean(errors.name)}>
              <label htmlFor="rv-name">
                성함<span className="req">*</span>
              </label>
              <input
                id="rv-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="예) 홍길동"
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="field__err">{errors.name}</span>}
            </div>

            <div className="field" data-invalid={Boolean(errors.phone)}>
              <label htmlFor="rv-phone">
                연락처<span className="req">*</span>
              </label>
              <input
                id="rv-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="010-0000-0000"
                value={fields.phone}
                onChange={(e) => update("phone", formatPhone(e.target.value))}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <span className="field__err">{errors.phone}</span>}
            </div>
          </div>

          <div className="form__row">
            <div className="field" data-invalid={Boolean(errors.date)}>
              <label htmlFor="rv-date">
                희망 방문일<span className="req">*</span>
              </label>
              <input
                id="rv-date"
                name="date"
                type="date"
                min={minDate || undefined}
                value={fields.date}
                onChange={(e) => update("date", e.target.value)}
                aria-invalid={Boolean(errors.date)}
              />
              {errors.date && <span className="field__err">{errors.date}</span>}
            </div>

            <div className="field" data-invalid={Boolean(errors.time)}>
              <label htmlFor="rv-time">
                희망 시간대<span className="req">*</span>
              </label>
              <select
                id="rv-time"
                name="time"
                value={fields.time}
                onChange={(e) => update("time", e.target.value)}
                aria-invalid={Boolean(errors.time)}
              >
                <option value="">선택해 주세요</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && <span className="field__err">{errors.time}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="rv-message">문의사항 (선택)</label>
            <textarea
              id="rv-message"
              name="message"
              placeholder="예) 잔여세대와 즉시 입주 가능 여부를 알고 싶습니다."
              value={fields.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </div>

          <div className="consent" data-invalid={Boolean(errors.consent)}>
            <div className="consent__head">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setErrors((prev) => ({ ...prev, consent: undefined }));
                  }}
                  aria-invalid={Boolean(errors.consent)}
                />
                개인정보 수집·이용에 동의합니다. (필수)
              </label>
              <button
                type="button"
                className="consent__toggle"
                onClick={() => setConsentOpen((v) => !v)}
                aria-expanded={consentOpen}
              >
                {consentOpen ? "내용 닫기" : "내용 보기"}
              </button>
            </div>

            {consentOpen && (
              <div className="consent__body">
                <p>· 수집 항목 : 성함, 연락처, 희망 방문일·시간대, 문의사항</p>
                <p>· 수집 목적 : 방문예약 접수, 상담 안내, 견본주택 방문 일정 조율</p>
                <p>· 보유 기간 : 상담 완료 후 1년 (관계 법령에 따라 보존이 필요한 경우 해당 기간)</p>
                <p>· 동의를 거부하실 수 있으나, 이 경우 방문예약 접수가 제한됩니다.</p>
              </div>
            )}

            {errors.consent && <span className="field__err">{errors.consent}</span>}
          </div>

          <button type="submit" className="btn form__submit" data-busy={busy}>
            {busy ? (
              <>
                <span className="spin" aria-hidden />
                신청 내용을 전송하고 있습니다
              </>
            ) : (
              <>
                <IconCalendar />
                방문예약 신청하기
              </>
            )}
          </button>

          <p className="form__foot">
            접수 즉시 <strong>{CONTACT.email}</strong> 로 신청 내용이 전달되며, 급하신 경우{" "}
            <a href={CONTACT.phoneHref} style={{ color: "var(--burgundy)", fontWeight: 700 }}>
              {CONTACT.phone}
            </a>
            로 전화 주시면 바로 안내드립니다.
            <br />
            <a href={mailtoHref(fields)} style={{ color: "var(--muted)", textDecoration: "underline", textUnderlineOffset: 3 }}>
              메일로 직접 보내기
            </a>
          </p>
        </form>
      </div>

      {modal === "done" && submitted && (
        <Portal>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="done-title" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal__panel">
            <button ref={closeRef} type="button" className="modal__close" aria-label="닫기" onClick={closeModal}>
              ✕
            </button>
            <div className="modal__mark">
              <IconCheck />
            </div>
            <h3 className="modal__title" id="done-title">
              방문예약 신청이 완료되었습니다
            </h3>
            <p className="modal__desc">
              {submitted.name}님, 남겨주신 연락처로 담당자가 확인 후 연락드립니다. 아래 견본주택
              위치와 대표번호도 함께 확인해 주세요.
            </p>

            <div className="modal__summary">
              <div>
                <span>방문 희망일</span>
                <b>{formatDateKo(submitted.date)}</b>
              </div>
              <div>
                <span>희망 시간대</span>
                <b>{submitted.time}</b>
              </div>
              <div>
                <span>연락처</span>
                <b>{submitted.phone}</b>
              </div>
            </div>

            <div className="modal__house">
              <span style={{ fontSize: 11, letterSpacing: "0.24em", color: "var(--muted)", fontWeight: 700 }}>
                MODEL HOUSE
              </span>
              <b>견본주택 · {CONTACT.modelHouse}</b>
              <span>
                대표 분양문의{" "}
                <a href={CONTACT.phoneHref}>
                  <IconPhone style={{ width: 13, height: 13, verticalAlign: -2, display: "inline" }} />{" "}
                  {CONTACT.phone}
                </a>
              </span>
            </div>

            <div className="modal__actions">
              <a className="btn" href={CONTACT.phoneHref}>
                <IconPhone />
                전화로 상담하기
              </a>
              <button type="button" className="btn btn--outline" onClick={closeModal}>
                확인
              </button>
            </div>
          </div>
        </div>
        </Portal>
      )}

      {modal === "manual" && submitted && (
        <Portal>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="manual-title" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal__panel">
            <button ref={closeRef} type="button" className="modal__close" aria-label="닫기" onClick={closeModal}>
              ✕
            </button>
            <div className="modal__mark" style={{ color: "var(--burgundy)" }}>
              <IconPhone />
            </div>
            <h3 className="modal__title" id="manual-title">
              {manualTitle}
            </h3>
            <p className="modal__desc">
              {manualReason} 작성하신 내용은 아래 버튼으로 메일 앱에서 바로 보내실 수 있습니다.
              전화로도 바로 예약해 드립니다.
            </p>

            <div className="modal__summary">
              <div>
                <span>성함</span>
                <b>{submitted.name}</b>
              </div>
              <div>
                <span>방문 희망일</span>
                <b>{formatDateKo(submitted.date)}</b>
              </div>
              <div>
                <span>희망 시간대</span>
                <b>{submitted.time}</b>
              </div>
            </div>

            <div className="modal__actions">
              <a className="btn" href={mailtoHref(submitted)}>
                메일로 보내기
              </a>
              <button type="button" className="btn btn--outline" onClick={() => copySummary(submitted)}>
                {copied ? "복사 완료" : "내용 복사"}
              </button>
            </div>

            <div className="modal__actions">
              <a className="btn btn--gold" href={CONTACT.phoneHref} style={{ color: "var(--burgundy)", borderColor: "rgba(123,17,19,.35)", background: "var(--cream)" }}>
                <IconPhone />
                {CONTACT.phone} 전화 예약
              </a>
            </div>
          </div>
        </div>
        </Portal>
      )}
    </>
  );
}
