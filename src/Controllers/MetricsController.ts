import { Request, Response } from 'express';
import { MetricsService } from '../Services/MetricsService';
import { IInvoiceRepository } from '../Repositories/IInvoiceRepository';
import { paramId } from '../Utils/paramId';

export class MetricsController {
  constructor(
    private metricsService: MetricsService,
    private invoiceRepository: IInvoiceRepository
  ) {}

  getMetrics = (_req: Request, res: Response): void => {
    res.json(this.metricsService.getMetrics());
  };

  getPlans = (_req: Request, res: Response): void => {
    res.json(this.metricsService.getPlans());
  };

  getInvoices = (_req: Request, res: Response): void => {
    res.json(this.invoiceRepository.findAll());
  };

  getInvoicesByUser = (req: Request, res: Response): void => {
    res.json(this.invoiceRepository.findByUserId(paramId(req.params.userId)));
  };
}
