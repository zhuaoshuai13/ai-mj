"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState, type FormEvent } from "react";
import CustomSelect, { type CustomSelectOption } from "@/components/custom-select";
import { useMahjongStore } from "@/components/mahjong-store-provider";
import {
  MAHJONG_VARIANTS,
  SELF_DRAW_RULES,
  formatCurrency,
  formatDate,
  formatDateTime,
  formatSignedCurrency,
  formatSignedNumber,
  type MahjongVariant,
  type SelfDrawRule,
} from "@/lib/mahjong";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type FlashMessage =
  | {
      tone: "success";
      text: string;
    }
  | {
      tone: "error";
      text: string;
    };

type MatchFormState = {
  matchDate: string;
  startAt: string;
  endAt: string;
  gameplayType: string;
  swapThreeEnabled: boolean;
  mahjongVariant: MahjongVariant;
  selfDrawRule: SelfDrawRule;
  scoreDelta: string;
  amountPerPoint: string;
};

function toDateTimeLocalValue(date: Date) {
  const offset = date.getTimezoneOffset() * 60 * 1000;

  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function toDateValue(date: Date) {
  return toDateTimeLocalValue(date).slice(0, 10);
}

function createInitialFormState(now = new Date()): MatchFormState {
  return {
    matchDate: toDateValue(now),
    startAt: toDateTimeLocalValue(now),
    endAt: toDateTimeLocalValue(new Date(now.getTime() + 2 * 60 * 60 * 1000)),
    gameplayType: "",
    swapThreeEnabled: true,
    mahjongVariant: MAHJONG_VARIANTS[0],
    selfDrawRule: SELF_DRAW_RULES[0],
    scoreDelta: "",
    amountPerPoint: "",
  };
}

function getDeltaTone(value: number) {
  if (value > 0) {
    return "text-success";
  }

  if (value < 0) {
    return "text-danger";
  }

  return "text-mahjong-text";
}

export default function StatisticsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { addRecord, records } = useMahjongStore();
  const [message, setMessage] = useState<FlashMessage | null>(null);
  const [draft, setDraft] = useState(createInitialFormState);
  const variantOptions: CustomSelectOption<MahjongVariant>[] = MAHJONG_VARIANTS.map(
    (variant) => ({
      value: variant,
      label: variant,
    }),
  );
  const selfDrawOptions: CustomSelectOption<SelfDrawRule>[] = SELF_DRAW_RULES.map(
    (rule) => ({
      value: rule,
      label: rule,
    }),
  );

  useEffect(() => {
    if (reducedMotion || !rootRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-reveal='hero']",
        {
          autoAlpha: 0,
          y: 20,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          ease: "power2.out",
        },
      );
      gsap.fromTo(
        "[data-reveal='form']",
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.38,
          ease: "power2.out",
          delay: 0.08,
        },
      );
      gsap.fromTo(
        "[data-reveal='records']",
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.38,
          ease: "power2.out",
          delay: 0.16,
        },
      );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!messageRef.current || reducedMotion) {
      return;
    }

    const tween = gsap.fromTo(
      messageRef.current,
      {
        autoAlpha: 0,
        y: -10,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.22,
        ease: "power2.out",
      },
    );

    return () => {
      tween.kill();
    };
  }, [message, reducedMotion]);

  function updateDraft<Field extends keyof MatchFormState>(
    field: Field,
    value: MatchFormState[Field],
  ) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    if (new Date(draft.endAt).getTime() < new Date(draft.startAt).getTime()) {
      setMessage({
        tone: "error",
        text: "结束时间不能早于开始时间，请调整后再保存。",
      });
      return;
    }

    addRecord({
      matchDate: draft.matchDate,
      startAt: draft.startAt,
      endAt: draft.endAt,
      gameplayType: draft.gameplayType.trim(),
      swapThreeEnabled: draft.swapThreeEnabled,
      mahjongVariant: draft.mahjongVariant,
      selfDrawRule: draft.selfDrawRule,
      scoreDelta: Number(draft.scoreDelta),
      amountPerPoint: Number(draft.amountPerPoint),
    });

    setDraft(createInitialFormState());
    setMessage({
      tone: "success",
      text: "这场对局已经写入本地缓存，首页统计会立刻同步。",
    });
  }

  return (
    <div ref={rootRef} className="space-y-3 pb-2">
      <section data-reveal="hero" className="surface-card overflow-hidden p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="chip">记一场麻将</span>
            <h2 className="mt-4 text-[2rem] font-semibold tracking-tight text-mahjong-text">
              记一场麻将，把输赢和规则一次写全。
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-mahjong-muted">
              所有数据都保存在当前浏览器。只要录进去，首页就会按同一份缓存直接更新你的总输赢和胜率。
            </p>
          </div>
          <div className="rounded-[24px] border border-mahjong-line bg-mahjong-primary-tint px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.24em] text-mahjong-muted">
              已记录
            </p>
            <p className="mt-2 text-3xl font-semibold text-mahjong-text">
              {records.length}
            </p>
            <p className="mt-1 text-xs text-mahjong-muted">场对局</p>
          </div>
        </div>
      </section>

      {message ? (
        <div
          ref={messageRef}
          className={`rounded-[24px] border px-4 py-3 text-sm ${
            message.tone === "success"
              ? "border-mahjong-line bg-mahjong-primary-tint text-mahjong-primary-strong"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {message.text}
        </div>
      ) : null}

      <section data-reveal="form" className="surface-card p-4">
        <div>
          <p className="text-sm font-medium text-mahjong-muted">录入表单</p>
          <h3 className="mt-1 text-lg font-semibold text-mahjong-text">
            时间、玩法、输赢分数和折算金额都在这里完成
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="surface-soft p-4">
            <p className="text-sm font-semibold text-mahjong-text">对局时间</p>
            <div className="mt-3 grid gap-3">
              <label>
                <span className="field-label">麻将进行日期</span>
                <input
                  name="matchDate"
                  type="date"
                  required
                  value={draft.matchDate}
                  onChange={(event) => updateDraft("matchDate", event.target.value)}
                  className="input-shell"
                />
              </label>

              <label>
                <span className="field-label">开始时间</span>
                <input
                  name="startAt"
                  type="datetime-local"
                  required
                  value={draft.startAt}
                  onChange={(event) => updateDraft("startAt", event.target.value)}
                  className="input-shell"
                />
              </label>

              <label>
                <span className="field-label">结束时间</span>
                <input
                  name="endAt"
                  type="datetime-local"
                  required
                  value={draft.endAt}
                  onChange={(event) => updateDraft("endAt", event.target.value)}
                  className="input-shell"
                />
              </label>
            </div>
          </div>

          <div className="surface-soft p-4">
            <p className="text-sm font-semibold text-mahjong-text">玩法与规则</p>
            <div className="mt-3 grid gap-3">
              <label>
                <span className="field-label">玩法类型</span>
                <input
                  name="gameplayType"
                  type="text"
                  required
                  placeholder="例如：血战到底"
                  value={draft.gameplayType}
                  onChange={(event) => updateDraft("gameplayType", event.target.value)}
                  className="input-shell"
                />
              </label>

              <CustomSelect
                name="mahjongVariant"
                label="麻将种类"
                value={draft.mahjongVariant}
                options={variantOptions}
                placeholder="请选择麻将种类"
                onChange={(mahjongVariant) =>
                  updateDraft("mahjongVariant", mahjongVariant as MahjongVariant)
                }
              />

              <CustomSelect
                name="selfDrawRule"
                label="自摸规则"
                value={draft.selfDrawRule}
                options={selfDrawOptions}
                placeholder="请选择自摸规则"
                onChange={(selfDrawRule) =>
                  updateDraft("selfDrawRule", selfDrawRule as SelfDrawRule)
                }
              />

              <div>
                <span className="field-label">换三张</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => updateDraft("swapThreeEnabled", true)}
                    className={`rounded-full px-4 py-3 text-sm font-medium ${
                      draft.swapThreeEnabled
                        ? "bg-mahjong-primary text-white shadow-[0_14px_24px_rgba(95,143,116,0.2)]"
                        : "border border-mahjong-line bg-mahjong-surface text-mahjong-muted"
                    }`}
                  >
                    是
                  </button>
                  <button
                    type="button"
                    onClick={() => updateDraft("swapThreeEnabled", false)}
                    className={`rounded-full px-4 py-3 text-sm font-medium ${
                      draft.swapThreeEnabled
                        ? "border border-mahjong-line bg-mahjong-surface text-mahjong-muted"
                        : "bg-mahjong-primary text-white shadow-[0_14px_24px_rgba(95,143,116,0.2)]"
                    }`}
                  >
                    否
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="surface-soft p-4">
            <p className="text-sm font-semibold text-mahjong-text">输赢与折算</p>
            <div className="mt-3 grid gap-3">
              <label>
                <span className="field-label">输赢分数</span>
                <input
                  name="scoreDelta"
                  type="number"
                  required
                  step="1"
                  placeholder="例如：32 或 -24"
                  value={draft.scoreDelta}
                  onChange={(event) => updateDraft("scoreDelta", event.target.value)}
                  className="input-shell"
                />
              </label>

              <label>
                <span className="field-label">每分金额（元）</span>
                <input
                  name="amountPerPoint"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  placeholder="例如：2"
                  value={draft.amountPerPoint}
                  onChange={(event) =>
                    updateDraft("amountPerPoint", event.target.value)
                  }
                  className="input-shell"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[24px] border border-mahjong-line bg-mahjong-surface px-4 py-3">
            <p className="max-w-[14rem] text-sm leading-6 text-mahjong-muted">
              输赢钱会按“输赢分数 × 每分金额”自动折算，不需要额外填写。
            </p>
            <button type="submit" className="primary-button shrink-0">
              提交本局
            </button>
          </div>
        </form>
      </section>

      <section data-reveal="records" className="surface-card p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-mahjong-muted">最近记录</p>
            <h3 className="mt-1 text-lg font-semibold text-mahjong-text">
              刚保存的结果会先出现在这里
            </h3>
          </div>
          <span className="status-pill">共 {records.length} 场</span>
        </div>

        {records.length === 0 ? (
          <div className="mt-4 rounded-[24px] border border-dashed border-mahjong-line bg-mahjong-primary-tint px-5 py-8 text-center">
            <p className="text-lg font-semibold text-mahjong-text">
              还没有任何对局记录
            </p>
            <p className="mt-3 text-sm leading-7 text-mahjong-muted">
              保存第一场之后，这里会显示最近记录，首页也会立即把它纳入统计。
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {records.slice(0, 6).map((record) => {
              const moneyDelta = record.scoreDelta * record.amountPerPoint;

              return (
                <article
                  key={record.id}
                  className="rounded-[24px] border border-mahjong-line bg-mahjong-surface px-4 py-4 shadow-[0_12px_24px_rgba(109,142,118,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-base font-semibold text-mahjong-text">
                        {record.gameplayType}
                      </p>
                      <p className="mt-1 text-sm text-mahjong-muted">
                        {formatDate(record.matchDate)}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-mahjong-muted">
                        {formatDateTime(record.startAt)} 至{" "}
                        {formatDateTime(record.endAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-semibold ${getDeltaTone(record.scoreDelta)}`}>
                        {formatSignedNumber(record.scoreDelta)}
                      </p>
                      <p className={`mt-1 text-sm ${getDeltaTone(moneyDelta)}`}>
                        {formatSignedCurrency(moneyDelta)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="status-pill">{record.mahjongVariant}</span>
                    <span className="status-pill">自摸 {record.selfDrawRule}</span>
                    <span className="status-pill">
                      {record.swapThreeEnabled ? "换三张" : "不换三张"}
                    </span>
                    <span className="status-pill">
                      每分 {formatCurrency(record.amountPerPoint)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
