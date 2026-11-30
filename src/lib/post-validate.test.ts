import { describe, expect, it } from 'vitest';
import {
  toPostInput,
  validateImageFile,
  validatePost,
  type PostInput,
} from './post-validate';

const validInput: PostInput = {
  title: 'Mất thẻ sinh viên tại thư viện',
  kind: 'Thất lạc',
  category: 'Thẻ sinh viên',
  place: 'Thư viện',
  date: '2026-11-05',
  description: 'Mình làm rơi thẻ sinh viên màu xanh ở tầng 2 thư viện.',
  contactType: 'Zalo',
  contact: '0912345678',
};

describe('validatePost', () => {
  it('trả về object rỗng {} khi dữ liệu tin đăng hợp lệ', () => {
    expect(validatePost(validInput)).toEqual({});
  });

  it('báo đủ lỗi cho các trường bắt buộc khi form trống', () => {
    const empty = toPostInput({});
    const errors = validatePost(empty);

    expect(errors).toEqual({
      title: 'Tiêu đề tối thiểu 5 ký tự',
      kind: 'Hãy chọn loại tin',
      category: 'Hãy chọn danh mục',
      place: 'Hãy chọn địa điểm',
      date: 'Hãy chọn ngày',
      description: 'Mô tả tối thiểu 20 ký tự',
      contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
    });
  });

  it('báo lỗi khi tiêu đề dưới 5 ký tự (sau trim) hoặc vượt quá 80 ký tự', () => {
    expect(validatePost({ ...validInput, title: '  ab  ' }).title).toBe(
      'Tiêu đề tối thiểu 5 ký tự'
    );
    expect(validatePost({ ...validInput, title: 'a'.repeat(81) }).title).toBe(
      'Tiêu đề tối đa 80 ký tự'
    );
  });

  it('báo đúng lỗi khi loại tin, danh mục hoặc địa điểm không tồn tại', () => {
    const errors = validatePost({
      ...validInput,
      kind: 'Trao đổi',
      category: 'Laptop',
      place: 'Nhà xe',
    });

    expect(errors.kind).toBe('Hãy chọn loại tin');
    expect(errors.category).toBe('Hãy chọn danh mục');
    expect(errors.place).toBe('Hãy chọn địa điểm');
  });

  it('báo lỗi khi ngày ở tương lai hoặc sai định dạng / không hợp lệ', () => {
    expect(validatePost({ ...validInput, date: '2099-12-31' }).date).toBe(
      'Ngày không được ở tương lai'
    );
    expect(validatePost({ ...validInput, date: '2026-02-30' }).date).toBe(
      'Hãy chọn ngày'
    );
    expect(validatePost({ ...validInput, date: '2026-13-01' }).date).toBe(
      'Hãy chọn ngày'
    );
    expect(validatePost({ ...validInput, date: '05/11/2026' }).date).toBe(
      'Hãy chọn ngày'
    );
  });

  it('báo lỗi khi mô tả dưới 20 ký tự sau khi trim', () => {
    const errors = validatePost({
      ...validInput,
      description: '   Mô tả quá ngắn   ',
    });
    expect(errors.description).toBe('Mô tả tối thiểu 20 ký tự');
  });

  it('kiểm tra liên hệ Email hợp lệ và báo lỗi khi sai định dạng', () => {
    expect(
      validatePost({
        ...validInput,
        contactType: 'Email',
        contact: 'sv01@ptit.edu.vn',
      })
    ).toEqual({});

    expect(
      validatePost({
        ...validInput,
        contactType: 'Email',
        contact: 'khong-hop-le',
      }).contact
    ).toBe('Email không hợp lệ');
  });

  it('kiểm tra liên hệ SĐT và Zalo hợp lệ (10 số bắt đầu bằng 0) và báo lỗi khi sai', () => {
    expect(
      validatePost({
        ...validInput,
        contactType: 'SĐT',
        contact: '0987654321',
      })
    ).toEqual({});

    expect(
      validatePost({
        ...validInput,
        contactType: 'SĐT',
        contact: '123456789',
      }).contact
    ).toBe('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0');

    expect(
      validatePost({
        ...validInput,
        contactType: 'Zalo',
        contact: '8491234567',
      }).contact
    ).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('báo lỗi khi loại liên hệ không nằm trong danh sách cho phép', () => {
    expect(
      validatePost({
        ...validInput,
        contactType: 'Telegram',
        contact: '@user',
      }).contact
    ).toBe('Hãy chọn loại liên hệ');
  });
});

describe('toPostInput', () => {
  it('chuẩn hóa từ cả FormData lẫn object và mặc định contactType là Zalo khi thiếu', () => {
    const fromObj = toPostInput({ title: 'Ví da', contact: '0912345678' });
    expect(fromObj.contactType).toBe('Zalo');
    expect(fromObj.title).toBe('Ví da');
    expect(fromObj.description).toBe('');

    const fd = new FormData();
    fd.set('title', 'Chìa khóa');
    fd.set('kind', 'Nhặt được');
    fd.set('contactType', 'Email');
    fd.set('contact', 'a@b.c');

    const fromFd = toPostInput(fd);
    expect(fromFd).toEqual({
      title: 'Chìa khóa',
      kind: 'Nhặt được',
      category: '',
      place: '',
      date: '',
      description: '',
      contactType: 'Email',
      contact: 'a@b.c',
    });
  });
});

describe('validateImageFile', () => {
  it('chấp nhận ảnh PNG/JPEG/WebP dung lượng <= 2MB và file rỗng, từ chối sai định dạng hoặc quá 2MB', () => {
    const emptyFile = new File([], 'empty.png', { type: 'image/png' });
    expect(validateImageFile(emptyFile)).toBeNull();

    const validPng = new File([new Uint8Array(1024)], 'photo.png', {
      type: 'image/png',
    });
    expect(validateImageFile(validPng)).toBeNull();

    const invalidType = new File([new Uint8Array(1024)], 'doc.pdf', {
      type: 'application/pdf',
    });
    expect(validateImageFile(invalidType)).toBe(
      'Chỉ hỗ trợ ảnh PNG, JPEG hoặc WebP'
    );

    const tooLarge = new File(
      [new Uint8Array(2 * 1024 * 1024 + 1)],
      'big.webp',
      { type: 'image/webp' }
    );
    expect(validateImageFile(tooLarge)).toBe('Ảnh đính kèm tối đa 2MB');
  });
});
