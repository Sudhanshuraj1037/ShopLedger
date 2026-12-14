# Billing accepts discounts larger than the subtotal

**Scope:** HMS Medico demo Billing flow. One new invoice was created with synthetic test values; existing invoices were not edited.

## Steps to reproduce

1. Open **Billing** and choose **Create invoice**.
2. Select a synthetic QA patient. Add one item with quantity 1 and unit price ₹10; set tax to ₹0 and discount to ₹1,000.
3. Click **Save changes**. The button was enabled; the form showed “Please wait…” and then “Changes saved,” without a validation message.
4. Filter Billing by the selected patient and open the newly created invoice. Its row shows a −₹990 total and balance with status **Unpaid**; the detail view shows subtotal ₹10, discount ₹1,000, total −₹990, balance −₹990, and status **unpaid**.

## Expected behaviour

The form should reject a discount greater than the subtotal, or cap it so the invoice total and balance cannot become negative. It should not save a negative balance as unpaid.

## Actual behaviour

The normal UI flow accepted and saved the values. The invoice total and balance are both −₹990 and its status is **unpaid**.

## Evidence

Two QA invoices, “Repeat over-discount 2” and “Adversarial negative amount test,” show subtotal ₹10, discount ₹1,000, total and balance −₹990, unpaid. Their createdAt times are 2026-12-13 13:12 UTC, during this session. I did not create them; their origin is unknown. The separately UI-created invoice matched.

## Not verified

I did not test API-only submission, other user roles, tax-bearing line items, exports, or downstream accounting/payment effects.


