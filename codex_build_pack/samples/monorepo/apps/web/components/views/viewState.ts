export type Sort = { key: string; dir: "asc" | "desc" };
export type Filter = { key: string; op: "eq" | "neq" | "in" | "contains"; value: any };

export type ColumnState = { key: string; visible: boolean; width?: number };

export type ViewState = {
  type: "table";
  density: "compact" | "comfortable";
  columns: ColumnState[];
  sort: Sort[];
  filters: Filter[];
  search: string;
};

export function parseUrlToState(url: URL, defaults: ViewState): ViewState {
  const s = new URLSearchParams(url.search);
  const search = s.get("search") ?? defaults.search;
  const density = (s.get("density") as any) ?? defaults.density;

  const sortStr = s.get("sort");
  const sort: Sort[] = sortStr
    ? sortStr.split(",").map((p) => {
        const [key, dir] = p.split(":");
        return { key, dir: (dir === "asc" ? "asc" : "desc") };
      })
    : defaults.sort;

  // filters format: key:op:value|key:op:value
  const filtersStr = s.get("filters");
  const filters: Filter[] = filtersStr
    ? filtersStr.split("|").map((f) => {
        const [key, op, raw] = f.split(":");
        let value: any = raw;
        if (raw === "true") value = true;
        if (raw === "false") value = false;
        return { key, op: (op as any) ?? "eq", value };
      })
    : defaults.filters;

  return { ...defaults, search, density, sort, filters };
}

export function serializeStateToQuery(state: ViewState): string {
  const s = new URLSearchParams();
  if (state.search) s.set("search", state.search);
  if (state.density) s.set("density", state.density);
  if (state.sort.length) s.set("sort", state.sort.map((x) => `${x.key}:${x.dir}`).join(","));
  if (state.filters.length) s.set("filters", state.filters.map((f) => `${f.key}:${f.op}:${String(f.value)}`).join("|"));
  return s.toString();
}
