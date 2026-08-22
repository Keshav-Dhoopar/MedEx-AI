import re
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import Report, Parameter

router = APIRouter()


def parse_ref_range(ref_range: str) -> tuple:
    """Parse reference range string into (min, max) floats."""
    if not ref_range:
        return None, None
    
    # Handle "< 200" style
    if ref_range.strip().startswith("<"):
        try:
            val = float(ref_range.replace("<", "").strip())
            return 0, val
        except ValueError:
            return None, None
    
    # Handle "> 40" style
    if ref_range.strip().startswith(">"):
        try:
            val = float(ref_range.replace(">", "").strip())
            return val, val * 3  # Approximate upper bound for display
        except ValueError:
            return None, None
    
    # Handle "13.5-17.5" style
    match = re.match(r'(\d+\.?\d*)\s*[-–]\s*(\d+\.?\d*)', ref_range)
    if match:
        return float(match.group(1)), float(match.group(2))
    
    return None, None


@router.get("/api/trends")
def get_trends(db: Session = Depends(get_db)):
    """
    Get parameter trends across all reports for the demo user.
    Groups by parameter term, returns data points sorted by date.
    """
    # Get all reports for user 1, ordered by date
    reports = db.query(Report).filter(
        Report.user_id == 1
    ).order_by(Report.upload_date.asc()).all()

    if not reports:
        return {"trends": []}

    report_ids = [r.id for r in reports]
    report_dates = {r.id: r.upload_date.isoformat() for r in reports}

    # Get all parameters for these reports
    parameters = db.query(Parameter).filter(
        Parameter.report_id.in_(report_ids)
    ).all()

    # Group by term
    term_data = {}
    for p in parameters:
        if p.term not in term_data:
            term_data[p.term] = {
                "term": p.term,
                "unit": p.unit or "",
                "ref_range": p.ref_range or "",
                "data_points": []
            }

        term_data[p.term]["data_points"].append({
            "date": report_dates[p.report_id],
            "value": p.value,
            "status": p.status,
            "report_id": p.report_id
        })

    # Calculate trends and parse ref ranges
    trends = []
    for term, data in term_data.items():
        # Sort data points by date
        data["data_points"].sort(key=lambda x: x["date"])

        # Only include terms with 2+ data points for trending
        ref_min, ref_max = parse_ref_range(data["ref_range"])

        # Calculate trend direction
        if len(data["data_points"]) >= 2:
            values = [dp["value"] for dp in data["data_points"] if dp["value"] is not None]
            if len(values) >= 2:
                first_val = values[0]
                last_val = values[-1]
                change_pct = ((last_val - first_val) / first_val * 100) if first_val != 0 else 0

                if abs(change_pct) < 3:
                    trend = "stable"
                elif change_pct > 0:
                    trend = "up"
                else:
                    trend = "down"
            else:
                trend = "stable"
        else:
            trend = "stable"

        trends.append({
            "term": data["term"],
            "unit": data["unit"],
            "ref_range": data["ref_range"],
            "ref_min": ref_min,
            "ref_max": ref_max,
            "trend": trend,
            "data_points": data["data_points"]
        })

    # Sort by term name for consistent display
    trends.sort(key=lambda x: x["term"])

    return {"trends": trends}
