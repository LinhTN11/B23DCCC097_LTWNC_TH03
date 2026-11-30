import { beforeEach, describe, expect, it, vi } from 'vitest';
import { generatePosts } from '@/data/posts';
import { db } from '@/lib/db';
import type { Role } from '@/types';

interface MockSession {
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
  };
}

const { mockAuth, mockRevalidatePath } = vi.hoisted(() => ({
  mockAuth: vi.fn<() => Promise<MockSession | null>>(),
  mockRevalidatePath: vi.fn<(path: string) => void>(),
}));

vi.mock('@/auth', () => ({
  auth: mockAuth,
}));

vi.mock('next/cache', () => ({
  revalidatePath: mockRevalidatePath,
}));

import { createPostAction } from './actions';

function makeValidFormData(): FormData {
  const fd = new FormData();
  fd.set('title', 'Mất thẻ sinh viên ở tòa A2');
  fd.set('kind', 'Thất lạc');
  fd.set('category', 'Thẻ sinh viên');
  fd.set('place', 'Tòa A2');
  fd.set('date', '2026-11-10');
  fd.set('description', 'Mình làm rơi thẻ sinh viên ở tầng 3 tòa A2 lúc sáng.');
  fd.set('contactType', 'Zalo');
  fd.set('contact', '0912345678');
  return fd;
}

describe('createPostAction', () => {
  beforeEach(() => {
    db.posts = generatePosts(36);
    db.nextPostId = 37;
    vi.clearAllMocks();
  });

  it('cho phép member gửi dữ liệu hợp lệ thành công, thêm tin vào db và gọi revalidatePath("/my-posts")', async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: 'u1',
        name: 'Nguyễn Văn A',
        email: 'sv01@ptit.edu.vn',
        role: 'member',
      },
    });

    const result = await createPostAction(
      { errors: {}, values: {} },
      makeValidFormData()
    );

    expect(result).toEqual({
      errors: {},
      values: {},
      message: 'Đã gửi tin, chờ kiểm duyệt',
      ok: true,
    });
    expect(mockRevalidatePath).toHaveBeenCalledWith('/my-posts');
    expect(db.posts).toHaveLength(37);
    expect(db.posts[0].id).toBe(37);
    expect(db.posts[0].authorEmail).toBe('sv01@ptit.edu.vn');
  });

  it('từ chối admin gửi tin với thông báo Không có quyền, giữ nguyên values và không gọi revalidatePath', async () => {
    mockAuth.mockResolvedValue({
      user: {
        id: 'u3',
        name: 'Quản trị viên',
        email: 'admin@ptit.edu.vn',
        role: 'admin',
      },
    });

    const result = await createPostAction(
      { errors: {}, values: {} },
      makeValidFormData()
    );

    expect(result.ok).toBe(false);
    expect(result.message).toBe('Không có quyền');
    expect(result.values.title).toBe('Mất thẻ sinh viên ở tòa A2');
    expect(mockRevalidatePath).not.toHaveBeenCalled();
    expect(db.posts).toHaveLength(36);
  });

  it('từ chối khách chưa đăng nhập với thông báo Không có quyền', async () => {
    mockAuth.mockResolvedValue(null);

    const result = await createPostAction(
      { errors: {}, values: {} },
      makeValidFormData()
    );

    expect(result.ok).toBe(false);
    expect(result.message).toBe('Không có quyền');
    expect(result.values.title).toBe('Mất thẻ sinh viên ở tòa A2');
    expect(mockRevalidatePath).not.toHaveBeenCalled();
  });
});
