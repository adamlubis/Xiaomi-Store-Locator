from pathlib import Path
import pandas as pd

# Sesuaikan path file Excel kamu di bawah ini:
EXCEL_FILE = Path("output/city_demographics.xlsx")
OUTPUT_JSON = Path("output/city_demographics.json")


def to_number(val):
    if pd.isna(val):
        return None
    if isinstance(val, (int, float)):
        return float(val)
    s = str(val).strip()
    if not s or s == "-":
        return None
    s = s.replace("Rp", "").replace("rp", "").strip()
    # Jika format ribuan titik ala Indonesia (misal 1.057.270 atau 73.642.917)
    if s.count(".") >= 1 and "," not in s:
        parts = s.split(".")
        if len(parts[-1]) == 3 and all(p.isdigit() for p in parts):
            s = "".join(parts)
    elif "," in s and "." in s:
        if s.rfind(",") > s.rfind("."):
            s = s.replace(".", "").replace(",", ".")
        else:
            s = s.replace(",", "")
    elif "," in s:
        parts = s.split(",")
        if len(parts[-1]) == 3 and all(p.isdigit() for p in parts):
            s = "".join(parts)
        else:
            s = s.replace(",", ".")
    try:
        return float(s)
    except ValueError:
        return None


def main():
    df = pd.read_excel(EXCEL_FILE)
    df.columns = [str(col).strip() for col in df.columns]

    rows = []
    for _, r in df.iterrows():
        city = str(r.get("City") or "").strip()
        if not city or city == "-":
            continue

        region = str(r.get("Region") or "").strip()
        province = str(r.get("Province") or "").strip()
        pop_num = to_number(r.get("Population"))
        gdp_year_num = to_number(r.get("GDP/Year"))
        gdp_month_num = to_number(r.get("GDP/Month"))

        if gdp_month_num is None and gdp_year_num is not None:
            gdp_month_num = round(gdp_year_num / 12)

        rows.append({
            "Region": region,
            "Province": province,
            "City": city,
            "Population": int(round(pop_num)) if pop_num is not None else "",
            "GDP/Year": int(round(gdp_year_num)) if gdp_year_num is not None else "",
            "GDP/Month": int(round(gdp_month_num)) if gdp_month_num is not None else "",
        })

    OUTPUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    pd.DataFrame(rows).to_json(OUTPUT_JSON, orient="records", force_ascii=False, indent=2)
    print(f"Selesai: {len(rows)} data kota tersimpan ke {OUTPUT_JSON}")


if __name__ == "__main__":
    main()