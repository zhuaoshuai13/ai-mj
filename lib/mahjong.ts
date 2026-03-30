export const STORAGE_KEY = "mahjong-score-records:v1";

export const MAHJONG_VARIANTS = ["经典换缺", "幺鸡麻将"] as const;
export const SELF_DRAW_RULES = ["加底", "加倍"] as const;

export type MahjongVariant = (typeof MAHJONG_VARIANTS)[number];
export type SelfDrawRule = (typeof SELF_DRAW_RULES)[number];

export type MahjongMatchRecord = {
  id: string;
  matchDate: string;
  startAt: string;
  endAt: string;
  gameplayType: string;
  swapThreeEnabled: boolean;
  mahjongVariant: MahjongVariant;
  selfDrawRule: SelfDrawRule;
  scoreDelta: number;
  amountPerPoint: number;
};

export type NewMahjongMatchRecord = Omit<MahjongMatchRecord, "id">;

export type DashboardFilters = {
  from: string;
  to: string;
  gameplayType: string;
  mahjongVariant: MahjongVariant | "";
};

export type DashboardSummary = {
  filteredRecords: MahjongMatchRecord[];
  totalMatches: number;
  totalWins: number;
  totalScoreDelta: number;
  totalMoneyDelta: number;
  winRate: number;
};

export const defaultFilters: DashboardFilters = {
  from: "",
  to: "",
  gameplayType: "",
  mahjongVariant: "",
};

function toTimestamp(value: string) {
  return new Date(value).getTime();
}

export function sortRecords(records: MahjongMatchRecord[]) {
  return [...records].sort((left, right) => {
    return toTimestamp(right.startAt) - toTimestamp(left.startAt);
  });
}

export function filterRecords(
  records: MahjongMatchRecord[],
  filters: DashboardFilters,
) {
  return records.filter((record) => {
    const startedAt = toTimestamp(record.startAt);

    if (filters.from && startedAt < toTimestamp(filters.from)) {
      return false;
    }

    if (filters.to && startedAt > toTimestamp(filters.to)) {
      return false;
    }

    if (filters.gameplayType && record.gameplayType !== filters.gameplayType) {
      return false;
    }

    if (
      filters.mahjongVariant &&
      record.mahjongVariant !== filters.mahjongVariant
    ) {
      return false;
    }

    return true;
  });
}

export function buildSummary(filteredRecords: MahjongMatchRecord[]) {
  const totalMatches = filteredRecords.length;
  const totalWins = filteredRecords.filter((record) => record.scoreDelta > 0)
    .length;
  const totalScoreDelta = filteredRecords.reduce((total, record) => {
    return total + record.scoreDelta;
  }, 0);
  const totalMoneyDelta = filteredRecords.reduce((total, record) => {
    return total + record.scoreDelta * record.amountPerPoint;
  }, 0);

  return {
    filteredRecords,
    totalMatches,
    totalWins,
    totalScoreDelta,
    totalMoneyDelta,
    winRate: totalMatches === 0 ? 0 : (totalWins / totalMatches) * 100,
  } satisfies DashboardSummary;
}

export function getGameplayTypes(records: MahjongMatchRecord[]) {
  return [...new Set(records.map((record) => record.gameplayType))].sort(
    (left, right) => left.localeCompare(right, "zh-CN"),
  );
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatSignedNumber(value: number) {
  const prefix = value > 0 ? "+" : value < 0 ? "-" : "";

  return `${prefix}${new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: 2,
  }).format(Math.abs(value))}`;
}

export function formatSignedCurrency(value: number) {
  const prefix = value > 0 ? "+" : value < 0 ? "-" : "";

  return `${prefix}${formatCurrency(Math.abs(value))}`;
}

export function formatRate(value: number) {
  return `${new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: 1,
  }).format(value)}%`;
}

export function formatDate(value: string) {
  const [year = "", month = "", day = ""] = value.split("-");

  return [year, month, day].filter(Boolean).join("/");
}

export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
