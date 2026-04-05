import frappe
from datetime import datetime

@frappe.whitelist(allow_guest=True)
def scan_entry(barcode, gate):

    settings = frappe.get_single("Pix Gate Settings")
    prefix = settings.prefix or ""

    if prefix and barcode.startswith(prefix):
        barcode = barcode.replace(prefix, "")

    doc = frappe.get_doc({
        "doctype": "Gate Entry Log",
        "barcode": barcode,
        "gate": gate,
        "entry_time": datetime.now()
    })

    doc.insert(ignore_permissions=True)

    return {"status": "success"}