import frappe

def execute(filters=None):

    columns = [
        {"label": "ID", "fieldname": "name", "fieldtype": "Data"},
        {"label": "Barcode", "fieldname": "barcode", "fieldtype": "Data"},
        {"label": "Gate", "fieldname": "gate", "fieldtype": "Data"},
        {"label": "Entry Time", "fieldname": "entry_time", "fieldtype": "Datetime"}
    ]

    conditions = ""

    if filters.get("from_date"):
        conditions += " AND entry_time >= %(from_date)s"

    if filters.get("to_date"):
        conditions += " AND entry_time <= %(to_date)s"

    data = frappe.db.sql(f"""
        SELECT name, barcode, gate, entry_time
        FROM `tabGate Entry Log`
        WHERE 1=1 {conditions}
        ORDER BY entry_time DESC
    """, filters, as_dict=1)

    return columns, data