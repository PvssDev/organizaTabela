from __future__ import annotations

import re
from collections import defaultdict
from dataclasses import dataclass
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIARIO_DIR = ROOT / "tabelas" / "diario"
SEMANAL_DIR = ROOT / "tabelas" / "semanal"
MENSAL_DIR = ROOT / "tabelas" / "mensal"

DATE_RE = re.compile(r"^(\d{4}-\d{2}-\d{2})\.md$")
CHECKBOX_RE = re.compile(r"^- \[([ xX])\] (.+)$")

MEAL_ITEMS = {"Café da manhã", "Lanche 1", "Almoço", "Lanche 2", "Jantar"}


@dataclass
class DaySummary:
    day: date
    malhar: bool
    estudar: bool
    creatina: bool
    comer_count: int
    comer_ok: bool
    garrafas: int
    xicaras: int
    agua_ml: int
    agua_ok: bool
    volei: bool
    skate: bool
    festa: bool


def parse_daily_file(path: Path, day: date) -> DaySummary:
    checked: set[str] = set()
    garrafas = 0
    xicaras = 0

    for raw_line in path.read_text(encoding="utf-8").splitlines():
        match = CHECKBOX_RE.match(raw_line.strip())
        if not match:
            continue
        is_checked = match.group(1).lower() == "x"
        label = match.group(2).strip()
        if not is_checked:
            continue

        checked.add(label)
        if "(250 ml)" in label:
            garrafas += 1
        elif "(100 ml)" in label:
            xicaras += 1

    comer_count = sum(1 for item in MEAL_ITEMS if item in checked)
    agua_ml = garrafas * 250 + xicaras * 100

    return DaySummary(
        day=day,
        malhar="Malhar" in checked,
        estudar="Estudar" in checked,
        creatina="Creatina" in checked,
        comer_count=comer_count,
        comer_ok=comer_count == len(MEAL_ITEMS),
        garrafas=garrafas,
        xicaras=xicaras,
        agua_ml=agua_ml,
        agua_ok=agua_ml >= 2000,
        volei="Vôlei" in checked,
        skate="Skate" in checked,
        festa="Festa" in checked,
    )


def mark(ok: bool) -> str:
    return "✅" if ok else "❌"


def write_weekly_file(week_key: str, days: list[DaySummary]) -> None:
    SEMANAL_DIR.mkdir(parents=True, exist_ok=True)
    days_sorted = sorted(days, key=lambda d: d.day)

    lines = [
        f"# Semana {week_key}",
        "",
        "> Gerado automaticamente a partir de `tabelas/diario/`.",
        "",
        "| Dia | Água (ml) | Malhar | Estudar | Creatina | Comer (5/5) | Vôlei | Skate | Festa |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]

    for d in days_sorted:
        agua_str = f"{mark(d.agua_ok)} ({d.agua_ml} ml)"
        comer_str = f"{mark(d.comer_ok)} ({d.comer_count}/5)"
        lines.append(
            f"| {d.day.isoformat()} | {agua_str} | {mark(d.malhar)} | {mark(d.estudar)} | "
            f"{mark(d.creatina)} | {comer_str} | {mark(d.volei)} | {mark(d.skate)} | {mark(d.festa)} |"
        )

    lines.extend(
        [
            "",
            "## Resumo da Semana",
            f"- Dias registrados: **{len(days_sorted)}**",
            f"- Água (>= 2000 ml): **{sum(d.agua_ok for d in days_sorted)}/{len(days_sorted)}**",
            f"- Malhar: **{sum(d.malhar for d in days_sorted)}/{len(days_sorted)}**",
            f"- Estudar: **{sum(d.estudar for d in days_sorted)}/{len(days_sorted)}**",
            f"- Creatina: **{sum(d.creatina for d in days_sorted)}/{len(days_sorted)}**",
            f"- Comer (5/5): **{sum(d.comer_ok for d in days_sorted)}/{len(days_sorted)}**",
            f"- Lazer: Vôlei (**{sum(d.volei for d in days_sorted)}**), "
            f"Skate (**{sum(d.skate for d in days_sorted)}**), "
            f"Festa (**{sum(d.festa for d in days_sorted)}**)",
            "",
        ]
    )

    (SEMANAL_DIR / f"{week_key}.md").write_text("\n".join(lines), encoding="utf-8")


def write_monthly_file(month_key: str, days: list[DaySummary]) -> None:
    MENSAL_DIR.mkdir(parents=True, exist_ok=True)
    by_week: dict[str, list[DaySummary]] = defaultdict(list)
    for d in days:
        iso = d.day.isocalendar()
        by_week[f"{iso.year}-W{iso.week:02d}"].append(d)

    lines = [
        f"# Mês {month_key}",
        "",
        "> Gerado automaticamente a partir dos resumos semanais/diários.",
        "",
        "| Semana | Dias | Água OK | Malhar | Estudar | Creatina | Comer OK | Vôlei | Skate | Festa |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]

    for week_key in sorted(by_week):
        wdays = by_week[week_key]
        n = len(wdays)
        lines.append(
            f"| {week_key} | {n} | {sum(d.agua_ok for d in wdays)}/{n} | "
            f"{sum(d.malhar for d in wdays)}/{n} | {sum(d.estudar for d in wdays)}/{n} | "
            f"{sum(d.creatina for d in wdays)}/{n} | {sum(d.comer_ok for d in wdays)}/{n} | "
            f"{sum(d.volei for d in wdays)} | {sum(d.skate for d in wdays)} | {sum(d.festa for d in wdays)} |"
        )

    total_days = len(days)
    lines.extend(
        [
            "",
            "## Resumo do Mês",
            f"- Total de dias registrados: **{total_days}**",
            f"- Água (>= 2000 ml): **{sum(d.agua_ok for d in days)}/{total_days}**",
            f"- Malhar: **{sum(d.malhar for d in days)}/{total_days}**",
            f"- Estudar: **{sum(d.estudar for d in days)}/{total_days}**",
            f"- Creatina: **{sum(d.creatina for d in days)}/{total_days}**",
            f"- Comer (5/5): **{sum(d.comer_ok for d in days)}/{total_days}**",
            f"- Vôlei: **{sum(d.volei for d in days)}** vez(es)",
            f"- Skate: **{sum(d.skate for d in days)}** vez(es)",
            f"- Festa: **{sum(d.festa for d in days)}** vez(es)",
            "",
        ]
    )

    (MENSAL_DIR / f"{month_key}.md").write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    if not DIARIO_DIR.exists():
        print("Pasta tabelas/diario não encontrada.")
        return

    summaries: list[DaySummary] = []
    for path in sorted(DIARIO_DIR.glob("*.md")):
        match = DATE_RE.match(path.name)
        if not match:
            continue
        day = date.fromisoformat(match.group(1))
        summaries.append(parse_daily_file(path, day))

    by_week: dict[str, list[DaySummary]] = defaultdict(list)
    by_month: dict[str, list[DaySummary]] = defaultdict(list)

    for s in summaries:
        iso = s.day.isocalendar()
        by_week[f"{iso.year}-W{iso.week:02d}"].append(s)
        by_month[s.day.strftime("%Y-%m")].append(s)

    for week_key, days in sorted(by_week.items()):
        write_weekly_file(week_key, days)

    for month_key, days in sorted(by_month.items()):
        write_monthly_file(month_key, days)

    print(f"Sincronizado: {len(summaries)} dia(s), {len(by_week)} semana(s), {len(by_month)} mês(es).")


if __name__ == "__main__":
    main()
