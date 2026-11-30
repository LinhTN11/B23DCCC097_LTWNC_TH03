import { describe, expect, it } from 'vitest';
import { can } from './permissions';

describe('can - ma trận phân quyền', () => {
  it('khách (undefined) chỉ được xem tin, không được tạo, đánh dấu hoặc kiểm duyệt', () => {
    expect(can(undefined, 'post:view')).toBe(true);
    expect(can(undefined, 'post:create')).toBe(false);
    expect(can(undefined, 'post:resolve')).toBe(false);
    expect(can(undefined, 'post:moderate')).toBe(false);
  });

  it('thành viên (member) được xem, tạo và đánh dấu tin của mình, không được kiểm duyệt', () => {
    expect(can('member', 'post:view')).toBe(true);
    expect(can('member', 'post:create')).toBe(true);
    expect(can('member', 'post:resolve')).toBe(true);
    expect(can('member', 'post:moderate')).toBe(false);
  });

  it('quản trị viên (admin) được xem và kiểm duyệt tin, không được tạo hoặc đánh dấu nhận lại', () => {
    expect(can('admin', 'post:view')).toBe(true);
    expect(can('admin', 'post:moderate')).toBe(true);
    expect(can('admin', 'post:create')).toBe(false);
    expect(can('admin', 'post:resolve')).toBe(false);
  });
});
