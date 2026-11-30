import { beforeEach, describe, expect, it } from 'vitest';
import { generatePosts } from '@/data/posts';
import { db } from '@/lib/db';
import { listMine, parseStatus, resolvePost, submitPost } from './my-posts';

describe('my-posts - nghiệp vụ tin của tôi', () => {
  beforeEach(() => {
    db.posts = generatePosts(36);
    db.nextPostId = 37;
  });

  it('parseStatus chỉ chấp nhận pending, approved, hidden và bỏ qua giá trị khác', () => {
    expect(parseStatus('pending')).toBe('pending');
    expect(parseStatus('approved')).toBe('approved');
    expect(parseStatus('hidden')).toBe('hidden');
    expect(parseStatus('invalid')).toBeUndefined();
    expect(parseStatus(undefined)).toBeUndefined();
    expect(parseStatus(['pending'])).toBeUndefined();
  });

  it('listMine phân trang đúng cho sv01 (27 tin) và lọc chính xác theo trạng thái và tác giả', () => {
    const page1 = listMine('sv01@ptit.edu.vn', undefined, 0, 8);
    expect(page1.total).toBe(27);
    expect(page1.items).toHaveLength(8);
    expect(page1.nextCursor).toBe(8);

    const lastPage = listMine('sv01@ptit.edu.vn', undefined, 24, 8);
    expect(lastPage.items).toHaveLength(3);
    expect(lastPage.nextCursor).toBeNull();

    const pendingMine = listMine('sv01@ptit.edu.vn', 'pending', 0, 8);
    expect(pendingMine.total).toBe(3);
    expect(pendingMine.items.every((p) => p.status === 'pending')).toBe(true);

    const sv02 = listMine('sv02@ptit.edu.vn', undefined, 0, 20);
    expect(sv02.total).toBe(9);
  });

  it('submitPost tạo tin trạng thái pending, ghép thông tin liên hệ, chèn đầu danh sách và tăng nextPostId', () => {
    const created = submitPost(
      'sv01@ptit.edu.vn',
      {
        title: '  Nhặt được thẻ sinh viên  ',
        kind: 'Nhặt được',
        category: 'Thẻ sinh viên',
        place: 'Tòa A2',
        date: '2026-11-10',
        description: '  Mình nhặt được ở sảnh tầng 1 tòa A2  ',
        contactType: 'Zalo',
        contact: '0912345678',
      },
      'data:image/png;base64,abc'
    );

    expect(created.id).toBe(37);
    expect(created.status).toBe('pending');
    expect(created.resolved).toBe(false);
    expect(created.title).toBe('Nhặt được thẻ sinh viên');
    expect(created.description).toBe(
      'Mình nhặt được ở sảnh tầng 1 tòa A2\nLiên hệ: Zalo 0912345678'
    );
    expect(created.imageUrl).toBe('data:image/png;base64,abc');
    expect(db.posts[0]).toEqual(created);
    expect(db.nextPostId).toBe(38);
  });

  it('resolvePost kiểm tra đúng quyền sở hữu, tồn tại, trạng thái duyệt và đánh dấu đã nhận lại', () => {
    expect(resolvePost('sv01@ptit.edu.vn', 999)).toBe('not-found');
    expect(resolvePost('sv02@ptit.edu.vn', 2)).toBe('forbidden');
    expect(resolvePost('sv01@ptit.edu.vn', 11)).toBe('not-approved');
    expect(resolvePost('sv01@ptit.edu.vn', 6)).toBe('not-approved');

    expect(resolvePost('sv01@ptit.edu.vn', 2)).toBe('ok');
    const updated = db.posts.find((p) => p.id === 2);
    expect(updated?.resolved).toBe(true);
  });
});
