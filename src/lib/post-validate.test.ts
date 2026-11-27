import { describe, expect, it } from 'vitest';
import { validatePost, type PostInput } from './post-validate';

const validInput: PostInput = {
  title: 'Mất tai nghe không dây',
  kind: 'Thất lạc',
  category: 'Khác',
  place: 'Thư viện',
  date: '2026-11-10',
  description: 'Mình để quên ở tầng 2 thư viện, ai nhặt được cho mình xin lại.',
  contactType: 'Zalo',
  contact: '0912345678',
};

describe('validatePost', () => {
  it('trả về object rỗng khi dữ liệu tin hợp lệ', () => {
    expect(validatePost(validInput)).toEqual({});
  });

  it('báo đầy đủ lỗi khi gửi form trống', () => {
    const errors = validatePost({
      title: '',
      kind: '',
      category: '',
      place: '',
      date: '',
      description: '',
      contactType: 'Zalo',
      contact: '',
    });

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

  it('báo lỗi khi ngày đăng ở tương lai', () => {
    const errors = validatePost({
      ...validInput,
      date: '2099-12-31',
    });
    expect(errors.date).toBe('Ngày không được ở tương lai');
  });

  it('báo lỗi khi tiêu đề dưới 5 ký tự sau khi trim hoặc vượt quá 80 ký tự', () => {
    const shortErr = validatePost({ ...validInput, title: '  abc  ' });
    expect(shortErr.title).toBe('Tiêu đề tối thiểu 5 ký tự');

    const longErr = validatePost({ ...validInput, title: 'a'.repeat(81) });
    expect(longErr.title).toBe('Tiêu đề tối đa 80 ký tự');
  });

  it('báo lỗi khi chọn loại tin không tồn tại', () => {
    const errors = validatePost({ ...validInput, kind: 'Trao đổi' });
    expect(errors.kind).toBe('Hãy chọn loại tin');
  });

  it('kiểm tra định dạng liên hệ Email sai và đúng', () => {
    const invalidEmail = validatePost({
      ...validInput,
      contactType: 'Email',
      contact: 'abc@invalid',
    });
    expect(invalidEmail.contact).toBe('Email không hợp lệ');

    const validEmail = validatePost({
      ...validInput,
      contactType: 'Email',
      contact: 'sv01@ptit.edu.vn',
    });
    expect(validEmail.contact).toBeUndefined();
  });

  it('báo lỗi khi liên hệ SĐT thiếu số hoặc loại liên hệ lạ', () => {
    const invalidPhone = validatePost({
      ...validInput,
      contactType: 'SĐT',
      contact: '091234',
    });
    expect(invalidPhone.contact).toBe('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0');

    const unknownType = validatePost({
      ...validInput,
      contactType: 'Telegram',
      contact: '@user',
    });
    expect(unknownType.contact).toBe('Hãy chọn loại liên hệ');
  });
});