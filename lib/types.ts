export type QuoteStatus = "draft" | "sent" | "paid";
export type VatRate = 20 | 10 | 5.5 | 0;

export type QuoteLine = { id: string; description: string; quantity: number; unit_price_ht: number; vat_rate: VatRate };
export type CompanyProfile = { legal_name: string; legal_form: string; address: string; siret: string; registry: string; vat_number: string; phone: string; email: string; iban: string; bic: string; default_vat_exempt: boolean };

export type Quote = {
  id: string; user_id: string; quote_number: string; issue_date: string; valid_until: string;
  client_name: string; client_email: string; client_address: string; client_siret: string | null;
  service_title: string; amount_ht: number; vat_rate: number; line_items: QuoteLine[]; vat_exempt: boolean;
  discount_value: number; discount_type: "percent" | "amount"; deposit_value: number; deposit_type: "percent" | "amount";
  travel_expenses_ht: number; execution_terms: string; free_quote: boolean;
  payment_terms: "on_receipt" | "30_days" | "30_days_end_month"; payment_methods: string[];
  insurance_info: string; consumer_client: boolean; notes: string; status: QuoteStatus; created_at: string;
};
