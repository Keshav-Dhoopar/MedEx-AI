import json
from datetime import datetime, timedelta
from database import SessionLocal, engine
from models import Base, User, Report, Parameter


def seed_database():
    """Seed the database with demo user and 3 mock historical reports."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    if db.query(User).first():
        db.close()
        return

    # Create demo user
    user = User(id=1, name="Demo User")
    db.add(user)
    db.flush()

    # 3 reports spaced ~3 months apart, newest first when creating
    now = datetime.utcnow()
    dates = [
        now - timedelta(days=180),  # ~6 months ago
        now - timedelta(days=90),   # ~3 months ago
        now - timedelta(days=7),    # ~1 week ago
    ]

    report_data = [
        {
            "filename": "blood_work_feb2026.pdf",
            "date": dates[0],
            "parameters": [
                # CBC
                {"term": "Hemoglobin", "value": 13.2, "unit": "g/dL", "ref_range": "13.5-17.5", "status": "borderline",
                 "simple_meaning": "Hemoglobin is the protein in red blood cells that carries oxygen throughout your body. Think of it as your blood's oxygen delivery truck.",
                 "why_it_matters": "Your level of 13.2 g/dL is slightly below the normal range (13.5-17.5). This is mildly low and could mean your blood isn't carrying oxygen as efficiently as it could. You might feel a bit more tired than usual.",
                 "questions": json.dumps(["Could my slightly low hemoglobin be related to my diet or iron intake?", "Should I get a follow-up test to check my iron levels?", "Are there any lifestyle changes that could help bring this up?"])},
                {"term": "White Blood Cell Count", "value": 7.2, "unit": "x10³/µL", "ref_range": "4.5-11.0", "status": "normal",
                 "simple_meaning": "White blood cells are your immune system's soldiers. They fight infections, viruses, and other invaders in your body.",
                 "why_it_matters": "Your WBC count of 7.2 is well within the normal range (4.5-11.0), which suggests your immune system is functioning properly with no signs of infection or immune issues.",
                 "questions": json.dumps(["Is my immune system looking healthy overall based on these results?", "Are there any signs of inflammation I should know about?"])},
                {"term": "Platelet Count", "value": 245, "unit": "x10³/µL", "ref_range": "150-400", "status": "normal",
                 "simple_meaning": "Platelets are tiny cell fragments that help your blood clot when you get a cut. They're like your body's internal bandages.",
                 "why_it_matters": "Your platelet count of 245 is in the healthy normal range (150-400). This means your blood clotting ability is working just fine.",
                 "questions": json.dumps(["Is my clotting ability normal?", "Should I be concerned about any bleeding or bruising issues?"])},
                # Lipid Profile
                {"term": "Total Cholesterol", "value": 215, "unit": "mg/dL", "ref_range": "< 200", "status": "borderline",
                 "simple_meaning": "Total cholesterol measures all the cholesterol in your blood — both the good kind and the bad kind combined.",
                 "why_it_matters": "Your total cholesterol of 215 mg/dL is slightly above the desirable level of under 200. This puts you in the borderline-high category, which means it's worth paying attention to but isn't alarming.",
                 "questions": json.dumps(["Should I make dietary changes to lower my cholesterol?", "Is medication needed at this level, or can lifestyle changes be enough?", "How often should I recheck this?"])},
                {"term": "LDL Cholesterol", "value": 142, "unit": "mg/dL", "ref_range": "< 100", "status": "abnormal",
                 "simple_meaning": "LDL is often called 'bad cholesterol' because high levels can lead to buildup in your arteries, like plaque clogging a pipe.",
                 "why_it_matters": "Your LDL of 142 mg/dL is above the optimal level of under 100. This is considered high and may increase your risk of heart disease over time if not addressed.",
                 "questions": json.dumps(["What steps should I take to lower my LDL cholesterol?", "Given my LDL level, should we discuss medication options?", "Are there specific foods I should avoid or add to my diet?"])},
                {"term": "HDL Cholesterol", "value": 42, "unit": "mg/dL", "ref_range": "> 40", "status": "normal",
                 "simple_meaning": "HDL is the 'good cholesterol.' It acts like a cleanup crew, carrying bad cholesterol away from your arteries and back to your liver.",
                 "why_it_matters": "Your HDL of 42 mg/dL is just above the minimum recommended level of 40. While it's technically normal, higher would be better for heart protection.",
                 "questions": json.dumps(["What can I do to raise my HDL levels?", "Is exercise effective at improving HDL?"])},
                # Thyroid
                {"term": "TSH", "value": 3.8, "unit": "mIU/L", "ref_range": "0.4-4.0", "status": "normal",
                 "simple_meaning": "TSH (Thyroid Stimulating Hormone) tells your thyroid gland how much thyroid hormone to make. It's like a thermostat for your metabolism.",
                 "why_it_matters": "Your TSH of 3.8 mIU/L is within the normal range (0.4-4.0), but it's on the higher end. Your thyroid is functioning normally, but it's worth monitoring.",
                 "questions": json.dumps(["Since my TSH is on the higher end of normal, should we monitor it more closely?", "Are there any symptoms of thyroid issues I should watch for?"])},
                # Blood Sugar
                {"term": "Fasting Blood Sugar", "value": 126, "unit": "mg/dL", "ref_range": "70-100", "status": "abnormal",
                 "simple_meaning": "Fasting blood sugar measures the glucose in your blood after not eating for 8-12 hours. It shows how well your body manages sugar on its own.",
                 "why_it_matters": "Your fasting blood sugar of 126 mg/dL is above the normal range (70-100) and at the threshold for diabetes (126+). This is an important finding that needs attention.",
                 "questions": json.dumps(["My fasting blood sugar is at 126 — does this mean I have diabetes?", "What additional tests do you recommend to confirm this?", "What dietary changes should I start making right away?"])},
            ]
        },
        {
            "filename": "blood_work_may2026.pdf",
            "date": dates[1],
            "parameters": [
                {"term": "Hemoglobin", "value": 13.8, "unit": "g/dL", "ref_range": "13.5-17.5", "status": "normal",
                 "simple_meaning": "Hemoglobin is the protein in red blood cells that carries oxygen throughout your body.",
                 "why_it_matters": "Your hemoglobin has improved to 13.8 g/dL, now within the normal range (13.5-17.5). Your blood is carrying oxygen effectively.",
                 "questions": json.dumps(["My hemoglobin improved — should I continue with any supplements I've been taking?", "Is this level optimal for my age and health?"])},
                {"term": "White Blood Cell Count", "value": 6.8, "unit": "x10³/µL", "ref_range": "4.5-11.0", "status": "normal",
                 "simple_meaning": "White blood cells are your immune system's defense force against infections.",
                 "why_it_matters": "Your WBC of 6.8 remains in the healthy normal range, indicating a well-functioning immune system.",
                 "questions": json.dumps(["Is my immune health consistent with last time?"])},
                {"term": "Platelet Count", "value": 238, "unit": "x10³/µL", "ref_range": "150-400", "status": "normal",
                 "simple_meaning": "Platelets help your blood clot properly when you're injured.",
                 "why_it_matters": "Your platelet count of 238 is perfectly normal and consistent with your previous result.",
                 "questions": json.dumps(["Is the slight decrease in platelets anything to note?"])},
                {"term": "Total Cholesterol", "value": 205, "unit": "mg/dL", "ref_range": "< 200", "status": "borderline",
                 "simple_meaning": "Total cholesterol is the combined measure of all cholesterol types in your blood.",
                 "why_it_matters": "Your total cholesterol has come down from 215 to 205 — good progress! Still slightly above 200 but trending in the right direction.",
                 "questions": json.dumps(["My cholesterol dropped 10 points — is my current approach working?", "Should I continue with the same diet and exercise plan?"])},
                {"term": "LDL Cholesterol", "value": 128, "unit": "mg/dL", "ref_range": "< 100", "status": "abnormal",
                 "simple_meaning": "LDL is 'bad cholesterol' that can build up in artery walls.",
                 "why_it_matters": "Your LDL dropped from 142 to 128, which is encouraging improvement, but still above the optimal level of under 100.",
                 "questions": json.dumps(["My LDL improved — should we keep the current plan or be more aggressive?", "At what LDL level would you consider medication?"])},
                {"term": "HDL Cholesterol", "value": 45, "unit": "mg/dL", "ref_range": "> 40", "status": "normal",
                 "simple_meaning": "HDL is 'good cholesterol' that helps remove bad cholesterol from your arteries.",
                 "why_it_matters": "Your HDL improved slightly from 42 to 45. This is moving in the right direction — higher HDL means better heart protection.",
                 "questions": json.dumps(["What's a good HDL target for me to aim for?"])},
                {"term": "TSH", "value": 3.2, "unit": "mIU/L", "ref_range": "0.4-4.0", "status": "normal",
                 "simple_meaning": "TSH is the hormone that controls your thyroid's activity level.",
                 "why_it_matters": "Your TSH of 3.2 is within normal range and slightly lower than last time (3.8), which is a positive sign.",
                 "questions": json.dumps(["Is my thyroid function looking stable?"])},
                {"term": "Fasting Blood Sugar", "value": 118, "unit": "mg/dL", "ref_range": "70-100", "status": "abnormal",
                 "simple_meaning": "This measures your blood sugar level after fasting, showing how your body handles glucose at rest.",
                 "why_it_matters": "Your fasting blood sugar dropped from 126 to 118 — a meaningful improvement! Still above normal (70-100) but the trend is positive.",
                 "questions": json.dumps(["My blood sugar is improving — are the changes I've made enough?", "Should I consider checking my HbA1c for a longer-term picture?"])},
            ]
        },
        {
            "filename": "blood_work_aug2026.pdf",
            "date": dates[2],
            "parameters": [
                {"term": "Hemoglobin", "value": 14.5, "unit": "g/dL", "ref_range": "13.5-17.5", "status": "normal",
                 "simple_meaning": "Hemoglobin carries oxygen in your red blood cells to all parts of your body.",
                 "why_it_matters": "Your hemoglobin of 14.5 g/dL is solidly in the normal range. Great improvement from 13.2 six months ago!",
                 "questions": json.dumps(["My hemoglobin has steadily improved — what should I keep doing to maintain this?"])},
                {"term": "White Blood Cell Count", "value": 7.0, "unit": "x10³/µL", "ref_range": "4.5-11.0", "status": "normal",
                 "simple_meaning": "White blood cells protect your body from infections and disease.",
                 "why_it_matters": "Your WBC count of 7.0 continues to be in the healthy range, showing consistent immune health.",
                 "questions": json.dumps(["Is my immune system looking consistently healthy across all my reports?"])},
                {"term": "Platelet Count", "value": 252, "unit": "x10³/µL", "ref_range": "150-400", "status": "normal",
                 "simple_meaning": "Platelets are essential for blood clotting and wound healing.",
                 "why_it_matters": "Your platelet count of 252 is well within normal range and your clotting function is healthy.",
                 "questions": json.dumps(["Are all my blood count values looking stable and healthy?"])},
                {"term": "Total Cholesterol", "value": 195, "unit": "mg/dL", "ref_range": "< 200", "status": "normal",
                 "simple_meaning": "This measures all types of cholesterol combined in your blood.",
                 "why_it_matters": "Excellent news — your total cholesterol is now 195, under the 200 target! Down from 215 six months ago. Your efforts are paying off.",
                 "questions": json.dumps(["My cholesterol is now in the normal range — should I maintain my current routine?", "How often should I continue monitoring this?"])},
                {"term": "LDL Cholesterol", "value": 115, "unit": "mg/dL", "ref_range": "< 100", "status": "borderline",
                 "simple_meaning": "LDL is the 'bad' cholesterol that can clog arteries when too high.",
                 "why_it_matters": "Your LDL dropped to 115 from 142 six months ago — significant improvement! Still above the optimal 100 target but great progress.",
                 "questions": json.dumps(["My LDL has dropped significantly — is the current approach sufficient to get below 100?", "Should we set a timeline goal for reaching optimal LDL?"])},
                {"term": "HDL Cholesterol", "value": 48, "unit": "mg/dL", "ref_range": "> 40", "status": "normal",
                 "simple_meaning": "HDL is the 'good' cholesterol that protects your heart by cleaning arteries.",
                 "why_it_matters": "Your HDL has steadily climbed from 42 to 48 over six months. This is great — higher HDL provides better cardiovascular protection.",
                 "questions": json.dumps(["What's the ideal HDL level I should aim for?", "Is regular exercise the best way to keep improving my HDL?"])},
                {"term": "TSH", "value": 2.8, "unit": "mIU/L", "ref_range": "0.4-4.0", "status": "normal",
                 "simple_meaning": "TSH controls how active your thyroid gland is, affecting your metabolism and energy.",
                 "why_it_matters": "Your TSH of 2.8 is in a very healthy range, improved from 3.8 six months ago. Your thyroid is functioning well.",
                 "questions": json.dumps(["My TSH has been improving — is this just natural variation or a real improvement?"])},
                {"term": "Fasting Blood Sugar", "value": 110, "unit": "mg/dL", "ref_range": "70-100", "status": "borderline",
                 "simple_meaning": "This shows your blood sugar level when you haven't eaten, indicating how your body manages glucose.",
                 "why_it_matters": "Your fasting blood sugar is now 110, down from 126 six months ago. You've moved out of the diabetes threshold zone into the pre-diabetic range. The trend is very encouraging!",
                 "questions": json.dumps(["My blood sugar has improved a lot — what should my next target be?", "Am I still considered pre-diabetic at 110?", "Should I continue the dietary changes or adjust anything?"])},
            ]
        }
    ]

    for rdata in report_data:
        report = Report(
            user_id=user.id,
            upload_date=rdata["date"],
            filename=rdata["filename"]
        )
        db.add(report)
        db.flush()

        for pdata in rdata["parameters"]:
            param = Parameter(
                report_id=report.id,
                term=pdata["term"],
                value=pdata["value"],
                unit=pdata["unit"],
                ref_range=pdata["ref_range"],
                status=pdata["status"],
                simple_meaning=pdata["simple_meaning"],
                why_it_matters=pdata["why_it_matters"],
                questions=pdata["questions"]
            )
            db.add(param)

    db.commit()
    db.close()
    print("✓ Database seeded with demo user and 3 mock reports")


if __name__ == "__main__":
    seed_database()
