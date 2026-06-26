import { v4 as uuidv4 } from 'uuid';
import { Invoice } from '../Models/Invoice';
import { IInvoiceRepository } from './IInvoiceRepository';
import { DatabaseConnection } from '../Config/DatabaseConnection';

export class InvoiceRepository implements IInvoiceRepository {
  private db = DatabaseConnection.getInstance();

  create(data: Omit<Invoice, 'id'>): Invoice {
    const invoice: Invoice = { id: uuidv4(), ...data };
    this.db.getStore().invoices.set(invoice.id, invoice);
    return invoice;
  }

  findById(id: string): Invoice | undefined {
    return this.db.getStore().invoices.get(id);
  }

  findByUserId(userId: string): Invoice[] {
    return Array.from(this.db.getStore().invoices.values()).filter(
      (i) => i.userId === userId
    );
  }

  findAll(): Invoice[] {
    return Array.from(this.db.getStore().invoices.values());
  }
}
