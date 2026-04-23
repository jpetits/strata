import { type IngestedFormat } from '../ingestion';

const INGESTED_FORMATS: ReadonlyArray<IngestedFormat> = ['txt', 'pdf'];

export function isIngestedFormat(value: unknown): value is IngestedFormat {
  return INGESTED_FORMATS.includes(value as IngestedFormat);
}
