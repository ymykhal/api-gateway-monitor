export class ServiceSummaryDto {
  serviceId: number;
  name: string;
  baseUrl: string;
  lastStatus: 'OK' | 'DOWN' | null;
  lastResponseTimeMs: number | null;
  lastCheckedAt: Date | null;

  checksLast24h: number;
  uptimePercentLast24h: number | null;
}
