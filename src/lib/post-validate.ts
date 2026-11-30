import { CATEGORIES, KINDS, PLACES } from '@/data/posts';

export interface PostInput {
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  contactType: string;
  contact: string;
}

export type PostErrors = Partial<Record<keyof PostInput, string>>;

export interface PostFormState {
  errors: PostErrors;
  values: Partial<PostInput>;
  message?: string;
  ok?: boolean;
}

export const CONTACT_TYPES = ['Zalo', 'SĐT', 'Email'] as const;

const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export function today(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readField(
  raw: FormData | Record<string, unknown>,
  key: keyof PostInput
): string {
  const value =
    typeof FormData !== 'undefined' && raw instanceof FormData
      ? raw.get(key)
      : (raw as Record<string, unknown>)[key];
  return typeof value === 'string' ? value : '';
}

export function toPostInput(raw: FormData | Record<string, unknown>): PostInput {
  const contactType = readField(raw, 'contactType');

  return {
    title: readField(raw, 'title'),
    kind: readField(raw, 'kind'),
    category: readField(raw, 'category'),
    place: readField(raw, 'place'),
    date: readField(raw, 'date'),
    description: readField(raw, 'description'),
    contactType: contactType === '' ? 'Zalo' : contactType,
    contact: readField(raw, 'contact'),
  };
}

function isValidCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [yStr, mStr, dStr] = dateStr.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return (
    utcDate.getUTCFullYear() === year &&
    utcDate.getUTCMonth() === month - 1 &&
    utcDate.getUTCDate() === day
  );
}

export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};

  const title = input.title.trim();
  if (title.length < 5) {
    errors.title = 'Tiêu đề tối thiểu 5 ký tự';
  } else if (title.length > 80) {
    errors.title = 'Tiêu đề tối đa 80 ký tự';
  }

  if (!(KINDS as readonly string[]).includes(input.kind)) {
    errors.kind = 'Hãy chọn loại tin';
  }

  if (!(CATEGORIES as readonly string[]).includes(input.category)) {
    errors.category = 'Hãy chọn danh mục';
  }

  if (!(PLACES as readonly string[]).includes(input.place)) {
    errors.place = 'Hãy chọn địa điểm';
  }

  if (!isValidCalendarDate(input.date)) {
    errors.date = 'Hãy chọn ngày';
  } else if (input.date > today()) {
    errors.date = 'Ngày không được ở tương lai';
  }

  if (input.description.trim().length < 20) {
    errors.description = 'Mô tả tối thiểu 20 ký tự';
  }

  const contact = input.contact.trim();
  switch (input.contactType) {
    case 'Zalo':
      if (!/^0\d{9}$/.test(contact)) {
        errors.contact = 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'SĐT':
      if (!/^0\d{9}$/.test(contact)) {
        errors.contact = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'Email':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
        errors.contact = 'Email không hợp lệ';
      }
      break;
    default:
      errors.contact = 'Hãy chọn loại liên hệ';
      break;
  }

  return errors;
}

export function validateImageFile(file: File): string | null {
  if (file.size === 0) {
    return null;
  }
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    return 'Chỉ hỗ trợ ảnh PNG, JPEG hoặc WebP';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return 'Ảnh đính kèm tối đa 2MB';
  }
  return null;
}
