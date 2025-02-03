export enum MercadoPagoCurrency {
  ARS = 'ARS',
  BRL = 'BRL',
  CLP = 'CLP',
  MXN = 'MXN',
  COP = 'COP',
  PEN = 'PEN',
  UYU = 'UYU',
}

export interface MercadoPagoPaymentResponse {
  payment_id: number;
  collection_id: number;
  collection_status: string;
  status: string;
  external_reference: string;
  payment_type: string;
  merchant_order_id: number;
  preference_id: string;
  site_id: string;
  processing_mode: string;
  merchant_account_id: string;
}

export interface Product {
  id: string;
  pictureUrl: string;
  title: string;
  quantity: number;
  currencyId: MercadoPagoCurrency;
  categoryId: string;
  unitPrice: number;
  description: string;
}
