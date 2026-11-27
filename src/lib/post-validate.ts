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

export function today(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toPostInput(
  raw: FormData | Record<string, unknown>
): PostInput {
  const getVal = (key: string): string => {
    if (raw instanceof FormData) {
      const v = raw.get(key);
      return typeof v === 'string' ? v : '';
    }
    const v = raw[key];
    return typeof v === 'string' ? v : '';
  };

  const contactType = getVal('contactType');

  return {
    title: getVal('title'),
    kind: getVal('kind'),
    category: getVal('category'),
    place: getVal('place'),
    date: getVal('date'),
    description: getVal('description'),
    contactType: contactType || 'Zalo',
    contact: getVal('contact'),
  };
}

export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};

  const trimmedTitle = input.title.trim();
  if (trimmedTitle.length < 5) {
    errors.title = 'Tiêu đề tối thiểu 5 ký tự';
  } else if (trimmedTitle.length > 80) {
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

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Hãy chọn ngày';
  } else if (input.date > today()) {
    errors.date = 'Ngày không được ở tương lai';
  }

  if (input.description.trim().length < 20) {
    errors.description = 'Mô tả tối thiểu 20 ký tự';
  }

  const trimmedContact = input.contact.trim();
  switch (input.contactType) {
    case 'Zalo':
      if (!/^0\d{9}$/.test(trimmedContact)) {
        errors.contact = 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'SĐT':
      if (!/^0\d{9}$/.test(trimmedContact)) {
        errors.contact = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'Email':
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)) {
        errors.contact = 'Email không hợp lệ';
      }
      break;
    default:
      errors.contact = 'Hãy chọn loại liên hệ';
      break;
  }

  return errors;
}