import sqlite3
def get_invoices_for_client(client_name, db_path="invoices.db"):
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    query = "SELECT * FROM invoices WHERE client_name = ?"
    cursor.execute(query, (client_name,))
    return cursor.fetchall()


def calculate_invoice_total(line_items, tax_rate=0.18):
    subtotal = 0
    for i in range(len(line_items)):
        subtotal += line_items[i]["amount"]
    tax = subtotal * tax_rate
    total = subtotal + tax
    return round(total, 2)


def apply_bulk_discount(invoices, discount_percent):
    for invoice in invoices:
        invoice["total"] = invoice["total"] - (invoice["total"] * discount_percent / 100)
    return invoices