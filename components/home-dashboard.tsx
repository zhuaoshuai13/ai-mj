"use client";

import { gsap } from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import CustomSelect, { type CustomSelectOption } from "@/components/custom-select";
import { useMahjongStore } from "@/components/mahjong-store-provider";
import {
  MAHJONG_VARIANTS,
  formatDateTime,
  formatRate,
  formatSignedCurrency,
  formatSignedNumber,
  type MahjongVariant,
} from "@/lib/mahjong";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

function getDeltaTone(value: number) {
  if (value > 0) {
    return "text-success";
  }

  if (value < 0) {
    return "text-danger";
  }

  return "text-mahjong-text";
}

function getTrendLabel(totalScoreDelta: number) {
  if (totalScoreDelta > 0) {
    return "状态稳定上扬";
  }

  if (totalScoreDelta < 0) {
    return "节奏需要调整";
  }

  return "走势保持平稳";
}

export default function HomeDashboard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const {
    filters,
    gameplayTypes,
    records,
    resetFilters,
    summary,
    updateFilters,
  } = useMahjongStore();
  const hasFilters = Boolean(
    filters.from || filters.to || filters.gameplayType || filters.mahjongVariant,
  );
  const gameplayOptions: CustomSelectOption<string>[] = gameplayTypes.map(
    (gameplayType) => ({
      value: gameplayType,
      label: gameplayType,
    }),
  );
  const variantOptions: CustomSelectOption<MahjongVariant>[] = MAHJONG_VARIANTS.map(
    (variant) => ({
      value: variant,
      label: variant,
    }),
  );
  const metricCards = [
    {
      label: "总输赢分数",
      value: `${formatSignedNumber(summary.totalScoreDelta)} 分`,
      hint: "筛选结果的分数净值",
      tone: getDeltaTone(summary.totalScoreDelta),
      surface: "bg-mahjong-surface",
    },
    {
      label: "总输赢钱",
      value: formatSignedCurrency(summary.totalMoneyDelta),
      hint: "按每分金额折算",
      tone: getDeltaTone(summary.totalMoneyDelta),
      surface: "bg-mahjong-primary-tint",
    },
    {
      label: "胜率",
      value: formatRate(summary.winRate),
      hint: `${summary.totalWins}/${summary.totalMatches || 0} 场为正分`,
      tone: "text-mahjong-text",
      surface: "bg-mahjong-surface",
    },
  ];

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
        "[data-reveal='filters']",
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.36,
          ease: "power2.out",
          delay: 0.08,
        },
      );
      gsap.fromTo(
        "[data-reveal='metric']",
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out",
          delay: 0.12,
          stagger: 0.06,
        },
      );
      gsap.fromTo(
        "[data-reveal='panel']",
        {
          autoAlpha: 0,
          y: 20,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          delay: 0.2,
        },
      );
    }, rootRef);

    return () => {
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="space-y-3 pb-2">
      <section data-reveal="hero" className="surface-card overflow-hidden p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="chip">近况总览</span>
            <h2 className="mt-4 text-[2rem] font-semibold tracking-tight text-mahjong-text">
              这段时间的手气账本
            </h2>
            <p className="mt-2 max-w-xs text-sm leading-6 text-mahjong-muted">
              首页直接汇总筛选后的输赢分数、输赢钱和胜率，让你一眼看清最近的状态。
            </p>
          </div>
          <span className="status-pill shrink-0">
            <span className="h-2 w-2 rounded-full bg-mahjong-primary" />
            {getTrendLabel(summary.totalScoreDelta)}
          </span>
        </div>

        <div className="mt-4 grid gap-3 grid-cols-[1.25fr_0.9fr]">
          <div className="surface-soft p-4">
            <p className="text-sm text-mahjong-muted">总输赢分数</p>
            <p className={`mt-3 text-[2.2rem] font-semibold ${getDeltaTone(summary.totalScoreDelta)}`}>
              {formatSignedNumber(summary.totalScoreDelta)}
            </p>
            <p className="mt-2 text-sm text-mahjong-muted">
              当前筛选共 {summary.totalMatches} 场，胜场 {summary.totalWins} 场
            </p>
          </div>

          <div className="rounded-[24px] border border-mahjong-line bg-mahjong-surface p-4">
            <p className="text-sm text-mahjong-muted">胜率</p>
            <p className="mt-3 text-[2rem] font-semibold text-mahjong-text">
              {formatRate(summary.winRate)}
            </p>
            <p className="mt-2 text-sm text-mahjong-muted">
              输赢样本 {summary.totalMatches || 0} 场
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-[24px] border border-mahjong-line bg-mahjong-surface px-4 py-3">
          <div>
            <p className="text-sm text-mahjong-muted">总输赢钱</p>
            <p className={`mt-2 text-xl font-semibold ${getDeltaTone(summary.totalMoneyDelta)}`}>
              {formatSignedCurrency(summary.totalMoneyDelta)}
            </p>
          </div>
          <span className="status-pill bg-mahjong-primary-tint">
            <span className="h-2 w-2 rounded-full bg-mahjong-gold" />
            本地缓存已同步
          </span>
        </div>
      </section>

      <section data-reveal="filters" className="surface-card p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-mahjong-muted">筛选条件</p>
            <h3 className="mt-1 text-lg font-semibold text-mahjong-text">
              按时间、玩法和麻将种类看战绩
            </h3>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasFilters}
            className="secondary-button disabled:cursor-not-allowed disabled:opacity-50"
          >
            清空
          </button>
        </div>

        <div className="mt-4 grid gap-3">
          <label>
            <span className="field-label">开始时间</span>
            <input
              type="datetime-local"
              value={filters.from}
              onChange={(event) => updateFilters({ from: event.target.value })}
              className="input-shell"
            />
          </label>

          <label>
            <span className="field-label">结束时间</span>
            <input
              type="datetime-local"
              value={filters.to}
              onChange={(event) => updateFilters({ to: event.target.value })}
              className="input-shell"
            />
          </label>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <CustomSelect
            value={filters.gameplayType}
            placeholder="全部玩法"
            options={gameplayOptions}
            appearance="pill"
            emptyText="录入战绩后才会出现玩法类型"
            onChange={(gameplayType) => updateFilters({ gameplayType })}
          />
          <CustomSelect
            value={filters.mahjongVariant}
            placeholder="全部种类"
            options={variantOptions}
            appearance="pill"
            onChange={(mahjongVariant) =>
              updateFilters({ mahjongVariant: mahjongVariant as MahjongVariant | "" })
            }
          />
        </div>
      </section>

      <section className="grid grid-cols-3 gap-2.5">
        {metricCards.map((card) => (
          <article
            key={card.label}
            data-reveal="metric"
            className={`rounded-[24px] border border-mahjong-line p-3 shadow-[0_14px_30px_rgba(109,142,118,0.08)] ${card.surface}`}
          >
            <p className="text-xs leading-5 text-mahjong-muted">{card.label}</p>
            <p className={`mt-3 text-lg font-semibold tracking-tight ${card.tone}`}>
              {card.value}
            </p>
            <p className="mt-2 text-[11px] leading-5 text-mahjong-muted">
              {card.hint}
            </p>
          </article>
        ))}
      </section>

      <section data-reveal="panel" className="surface-card p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-mahjong-muted">最近战绩</p>
            <h3 className="mt-1 text-lg font-semibold text-mahjong-text">
              当前筛选下的最新对局
            </h3>
          </div>
          <span className="status-pill">展示最近 6 场</span>
        </div>

        {summary.totalMatches === 0 ? (
          <div className="mt-4 rounded-[24px] border border-dashed border-mahjong-line bg-mahjong-primary-tint px-5 py-8 text-center">
            <p className="text-lg font-semibold text-mahjong-text">
              {records.length === 0 ? "还没有任何对局记录" : "当前筛选没有匹配结果"}
            </p>
            <p className="mt-3 text-sm leading-7 text-mahjong-muted">
              {records.length === 0
                ? "先去统计页录入第一场麻将结果，首页会自动生成属于你的输赢分数和胜率。"
                : "换一个时间范围、玩法类型或麻将种类试试，系统会重新计算这一段的战绩。"}
            </p>
            <Link href="/statistics" className="primary-button mt-6">
              去统计页录入对局
            </Link>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {summary.filteredRecords.slice(0, 6).map((record) => {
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
