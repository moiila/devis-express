export type QuoteStatus = "draft" | "sent" | "paid";

export type Quote = {
  id: string;
  user_id: string;
  client_name: string;
  client_email: string;
  service_title: string;
  amount_ht: number;
  vat_rate: number;
  status: QuoteStatus;
  created_at: string;
};
