import { Invoice } from '../Models/Invoice';

export interface IInvoiceRepository {
  create(invoice: Omit<Invoice, 'id'>): Invoice;
  findById(id: string): Invoice | undefined;
  findByUserId(userId: string): Invoice[];
  findAll(): Invoice[];
}
