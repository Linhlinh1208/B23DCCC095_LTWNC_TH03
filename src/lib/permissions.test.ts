import { describe, expect, it } from 'vitest';
import { can } from './permissions';

describe('can', () => {
  it('khách chưa đăng nhập chỉ có quyền xem tin (post:view)', () => {
    expect(can(undefined, 'post:view')).toBe(true);
    expect(can(undefined, 'post:create')).toBe(false);
    expect(can(undefined, 'post:resolve')).toBe(false);
    expect(can(undefined, 'post:moderate')).toBe(false);
  });

  it('thành viên (member) có thể xem, đăng tin và đánh dấu đã nhận lại nhưng không thể kiểm duyệt', () => {
    expect(can('member', 'post:view')).toBe(true);
    expect(can('member', 'post:create')).toBe(true);
    expect(can('member', 'post:resolve')).toBe(true);
    expect(can('member', 'post:moderate')).toBe(false);
  });

  it('quản trị viên (admin) có thể xem và kiểm duyệt tin nhưng không thể đăng tin hay đánh dấu đã nhận lại', () => {
    expect(can('admin', 'post:view')).toBe(true);
    expect(can('admin', 'post:moderate')).toBe(true);
    expect(can('admin', 'post:create')).toBe(false);
    expect(can('admin', 'post:resolve')).toBe(false);
  });
});