import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Report, Parameter

router = APIRouter()


@router.get("/api/reports")
def get_reports(db: Session = Depends(get_db)):
    """Get all reports for the demo user, newest first."""
    reports = db.query(Report).filter(Report.user_id == 1).order_by(Report.upload_date.desc()).all()
    
    result = []
    for r in reports:
        param_count = db.query(Parameter).filter(Parameter.report_id == r.id).count()
        result.append({
            "id": r.id,
            "filename": r.filename,
            "upload_date": r.upload_date.isoformat(),
            "parameter_count": param_count
        })
    
    return {"reports": result}


@router.get("/api/reports/{report_id}")
def get_report(report_id: int, db: Session = Depends(get_db)):
    """Get a single report with all its parameters."""
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")

    parameters = db.query(Parameter).filter(Parameter.report_id == report_id).all()

    return {
        "id": report.id,
        "filename": report.filename,
        "upload_date": report.upload_date.isoformat(),
        "parameters": [
            {
                "id": p.id,
                "term": p.term,
                "value": p.value,
                "unit": p.unit,
                "ref_range": p.ref_range,
                "status": p.status,
                "simple_meaning": p.simple_meaning,
                "why_it_matters": p.why_it_matters,
                "questions": json.loads(p.questions) if p.questions else []
            }
            for p in parameters
        ]
    }
