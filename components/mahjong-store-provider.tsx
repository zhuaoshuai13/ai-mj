"use client";

import {
  startTransition,
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
  type PropsWithChildren,
} from "react";
import {
  STORAGE_KEY,
  buildSummary,
  defaultFilters,
  filterRecords,
  getGameplayTypes,
  sortRecords,
  type DashboardFilters,
  type DashboardSummary,
  type MahjongMatchRecord,
  type NewMahjongMatchRecord,
} from "@/lib/mahjong";

type MahjongStoreValue = {
  records: MahjongMatchRecord[];
  filters: DashboardFilters;
  summary: DashboardSummary;
  gameplayTypes: string[];
  addRecord: (record: NewMahjongMatchRecord) => void;
  updateFilters: (filters: Partial<DashboardFilters>) => void;
  resetFilters: () => void;
};

const MahjongStoreContext = createContext<MahjongStoreValue | null>(null);
const EMPTY_RECORDS: MahjongMatchRecord[] = [];

let cachedStorageValue: string | null = null;
let cachedRecords = EMPTY_RECORDS;

function notifyRecordSubscribers() {
  window.dispatchEvent(new Event("mahjong-records-updated"));
}

function readStoredRecords() {
  if (typeof window === "undefined") {
    return EMPTY_RECORDS;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    cachedStorageValue = null;
    cachedRecords = EMPTY_RECORDS;

    return cachedRecords;
  }

  if (raw === cachedStorageValue) {
    return cachedRecords;
  }

  try {
    cachedStorageValue = raw;
    cachedRecords = sortRecords(JSON.parse(raw) as MahjongMatchRecord[]);

    return cachedRecords;
  } catch {
    cachedStorageValue = raw;
    cachedRecords = EMPTY_RECORDS;

    return cachedRecords;
  }
}

function subscribeToStoredRecords(callback: () => void) {
  function handleChange() {
    callback();
  }

  window.addEventListener("storage", handleChange);
  window.addEventListener("mahjong-records-updated", handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener("mahjong-records-updated", handleChange);
  };
}

function saveStoredRecords(records: MahjongMatchRecord[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  notifyRecordSubscribers();
}

export function MahjongStoreProvider({ children }: PropsWithChildren) {
  const [filters, setFilters] = useState(defaultFilters);
  const records = useSyncExternalStore(
    subscribeToStoredRecords,
    readStoredRecords,
    () => EMPTY_RECORDS,
  );

  const filteredRecords = filterRecords(records, filters);
  const summary = buildSummary(filteredRecords);
  const gameplayTypes = getGameplayTypes(records);

  return (
    <MahjongStoreContext.Provider
      value={{
        records,
        filters,
        summary,
        gameplayTypes,
        addRecord(record) {
          saveStoredRecords(
            sortRecords([
              {
                id: crypto.randomUUID(),
                ...record,
              },
              ...records,
            ]),
          );
        },
        updateFilters(nextFilters) {
          startTransition(() => {
            setFilters((current) => ({
              ...current,
              ...nextFilters,
            }));
          });
        },
        resetFilters() {
          startTransition(() => {
            setFilters(defaultFilters);
          });
        },
      }}
    >
      {children}
    </MahjongStoreContext.Provider>
  );
}

export function useMahjongStore() {
  const context = useContext(MahjongStoreContext);

  if (!context) {
    throw new Error("useMahjongStore must be used within MahjongStoreProvider");
  }

  return context;
}
