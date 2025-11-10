-- Clear existing data
DELETE FROM "check_logs";
DELETE FROM "services";

-- Insert demo services
INSERT INTO "services"
  ("id", "name", "baseUrl", "description", "isActive",
   "checkIntervalMinutes", "lastCheckedAt", "lastResponseTimeMs", "lastStatus")
VALUES
  (1, 'Billing API', 'https://api.stripe.com/v1/charges',
   'Monitors billing and payment gateway health', TRUE, 5,
   '2025-11-10T10:30:00Z', 152.4, 'OK'),
  (2, 'CRM Backend', 'https://crm.alturacodeworks.com/api/health',
   'Tracks CRM data synchronization service', TRUE, 10,
   '2025-11-10T10:27:00Z', 982.7, 'DOWN'),
  (3, 'Public Weather API', 'https://api.open-meteo.com/v1/forecast',
   'External weather provider used for ETL jobs', TRUE, 15,
   '2025-11-10T10:25:00Z', 235.6, 'OK');

-- Insert sample check logs
INSERT INTO "check_logs"
  ("serviceId", "checkedAt", "responseTimeMs", "status", "statusCode", "errorMessage")
VALUES
  -- Billing API (OK)
  (1, '2025-11-10T10:30:00Z', 152.4, 'OK', 200, NULL),
  (1, '2025-11-10T10:25:00Z', 160.0, 'OK', 200, NULL),
  (1, '2025-11-10T10:20:00Z', 147.2, 'OK', 200, NULL),

  -- CRM Backend (mixed)
  (2, '2025-11-10T10:27:00Z', 982.7, 'DOWN', 504, 'Gateway Timeout'),
  (2, '2025-11-10T10:22:00Z', 243.1, 'OK', 200, NULL),
  (2, '2025-11-10T10:17:00Z', 889.4, 'DOWN', 500, 'Internal Server Error'),

  -- Weather API (OK)
  (3, '2025-11-10T10:25:00Z', 235.6, 'OK', 200, NULL),
  (3, '2025-11-10T10:20:00Z', 212.9, 'OK', 200, NULL);
