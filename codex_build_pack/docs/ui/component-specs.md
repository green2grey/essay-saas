# Component Specs (Notion-like) — Exact classes and behaviors

This doc defines the **exact Tailwind classnames** Codex should use to implement a Notion-like feel.
All components must use semantic tokens defined in `globals.css` (no hardcoded colors).

> Conventions:
> - `bg-background`, `bg-surface`, `bg-surface-2`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring-ring`
> - radius: `rounded-sm` (8px), `rounded-md` (12px), `rounded-lg` (16px)

---

## 0) Layout constants
- Sidebar width: `w-[260px]`
- Topbar height: `h-14` (56px)
- Right drawer width: `w-[420px]`
- Content padding: `px-6 py-5` (page), `px-4 py-3` (tables)

---

## 1) AppShell

### Sidebar container
```txt
h-screen w-[260px] border-r border-border bg-surface text-foreground
```

### Sidebar section header
```txt
px-3 py-2 text-xs font-medium text-muted-foreground
```

### Sidebar item (default)
```txt
flex items-center gap-2 rounded-sm px-3 py-2 text-sm hover:bg-surface-2
```

### Sidebar item (active)
```txt
flex items-center gap-2 rounded-sm px-3 py-2 text-sm bg-surface-2 font-medium
```

### Topbar container
```txt
h-14 border-b border-border bg-background px-4 flex items-center justify-between
```

### Breadcrumbs
```txt
text-xs text-muted-foreground
```

### Global search button
```txt
h-8 rounded-sm border border-border bg-surface px-3 text-sm text-muted-foreground hover:bg-surface-2
```

---

## 2) PageHeader (Notion-like page)

### Title
```txt
text-[28px] leading-[34px] font-semibold tracking-[-0.01em]
```

### Subtitle
```txt
mt-1 text-sm text-muted-foreground
```

### Header wrapper
```txt
px-6 py-5 border-b border-border bg-background
```

---

## 3) PropertiesGrid

### Grid wrapper
```txt
px-6 py-4 grid grid-cols-[160px_1fr] gap-x-4 gap-y-2
```

### Label cell
```txt
text-xs text-muted-foreground pt-1
```

### Value cell wrapper (hoverable)
```txt
rounded-sm px-2 py-1 hover:bg-surface-2 flex items-center gap-2
```

### Inline input
```txt
h-8 w-full rounded-sm border border-border bg-background px-3 text-sm shadow-subtle focus-visible:ring-2 focus-visible:ring-ring/30 outline-none
```

### Select
```txt
h-8 rounded-sm border border-border bg-background px-2 text-sm
```

### Toggle row
```txt
flex items-center gap-2
```

---

## 4) Database Table View (Notion-like)

### View bar (filters/sorts/search)
```txt
px-6 py-3 border-b border-border flex items-center gap-3
```

### Filter chip
```txt
h-7 rounded-sm border border-border bg-surface px-2 text-xs text-foreground hover:bg-surface-2
```

### Search input
```txt
h-8 w-[280px] rounded-sm border border-border bg-background px-3 text-sm placeholder:text-muted-foreground
```

### Table wrapper
```txt
mx-6 my-4 overflow-hidden rounded-md border border-border bg-background
```

### Header row
```txt
grid items-center bg-surface text-xs font-medium text-muted-foreground border-b border-border
```

### Data row
```txt
grid items-center text-sm border-b border-border hover:bg-surface-2 cursor-pointer
```

### Cell
```txt
px-[var(--cell-padding-x)] py-[var(--cell-padding-y)] truncate
```

### Row height
Use inline style or class that respects `--row-height`:
- style: `style={{ height: "var(--row-height)" }}`

---

## 5) Status chips (Badges)

### Default
```txt
inline-flex items-center rounded-sm border border-border bg-surface px-2 py-0.5 text-xs font-medium
```

### Success / Warning / Danger
- Use the same base class, swap text color:
  - success: `text-success`
  - warning: `text-warning`
  - danger: `text-danger`

---

## 6) Run Viewer

### Layout grid
- Left timeline: `w-[320px]` + border
- Center canvas: `flex-1`
- Right drawer: `w-[420px]`

### Timeline item
```txt
rounded-md border border-border bg-surface px-3 py-2 hover:bg-surface-2
```

### Artifact tab bar
```txt
px-6 pt-4 flex items-center gap-2
```

### Tab button
```txt
h-8 rounded-sm border border-border bg-surface px-3 text-sm hover:bg-surface-2
```

### Artifact canvas
```txt
px-6 py-4
```

### Markdown container
```txt
prose prose-sm max-w-none text-foreground
```
If you don’t use `prose`, apply:
- headings: `font-semibold`
- paragraphs: `text-sm leading-6`
- lists: `pl-5`

---

## 7) Right Drawer

### Drawer container
```txt
absolute right-0 top-14 h-[calc(100%-56px)] w-[420px] border-l border-border bg-background
```

### Drawer header
```txt
px-4 py-3 border-b border-border flex items-center justify-between
```

### Drawer section title
```txt
text-xs font-medium text-muted-foreground uppercase tracking-wide
```

---

## 8) Command Palette (CmdK)

### Overlay
```txt
fixed inset-0 bg-black/20
```

### Palette container
```txt
fixed left-1/2 top-24 w-[640px] -translate-x-1/2 rounded-md border border-border bg-background shadow-dialog
```

### Input
```txt
h-11 w-full border-b border-border px-4 text-sm outline-none placeholder:text-muted-foreground
```

### Item
```txt
px-4 py-2 text-sm hover:bg-surface-2
```

### Item (active)
```txt
px-4 py-2 text-sm bg-surface-2
```

---

## 9) Editor (TipTap)

### Editor wrapper
```txt
rounded-md border border-border bg-background px-4 py-3
```

### Editor content typography (inside)
```txt
text-sm leading-6 text-foreground
```

### Code block
```txt
rounded-md bg-surface px-3 py-2 font-mono text-xs
```

---

## 10) “Notion-ness” checklist
- No heavy shadows outside dialogs
- Borders define structure
- Surfaces are subtle
- Typography is dense but readable
- Icons are small and consistent
