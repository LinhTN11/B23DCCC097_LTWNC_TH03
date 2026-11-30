import { describe, expect, it } from 'vitest';
import { formatDate } from './format';

describe('formatDate', () => {
  it('định dạng chuỗi ngày ISO YYYY-MM-DD sang dd/mm/yyyy', () => {
    expect(formatDate('2026-11-05')).toBe('05/11/2026');
    expect(formatDate('2025-01-19')).toBe('19/01/2025');
  });
});
