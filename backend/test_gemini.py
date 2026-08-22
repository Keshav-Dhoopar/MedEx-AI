from dotenv import load_dotenv
load_dotenv()
from ai_explain import explain_parameters
import traceback
print(explain_parameters([{'term': 'Cholesterol', 'value': 220, 'unit': 'mg/dL', 'ref_range': '125-200'}]))
