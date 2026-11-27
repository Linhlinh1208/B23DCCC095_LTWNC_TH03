import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PostForm } from './PostForm';
import type { PostFormState } from '@/lib/post-validate';

describe('PostForm', () => {
  it('mặc định chọn Loại liên hệ là Zalo', () => {
    const mockAction = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >();
    render(<PostForm action={mockAction} />);

    const contactTypeSelect = screen.getByLabelText('Loại liên hệ') as HTMLSelectElement;
    expect(contactTypeSelect.value).toBe('Zalo');
  });

  it('hiển thị thông báo lỗi dưới đúng trường khi action trả về errors', async () => {
    const user = userEvent.setup();
    const mockAction = vi.fn(
      async (): Promise<PostFormState> => ({
        errors: {
          title: 'Tiêu đề tối thiểu 5 ký tự',
          contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
        },
        values: { title: 'abc', contactType: 'Zalo', contact: '123' },
      })
    );

    render(<PostForm action={mockAction} />);
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    const alerts = await screen.findAllByRole('alert');
    expect(alerts.map((el) => el.textContent)).toEqual([
      'Tiêu đề tối thiểu 5 ký tự',
      'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
    ]);
  });

  it('gọi action 1 lần với FormData chứa đúng kind, contactType, contact khi điền hợp lệ', async () => {
    const user = userEvent.setup();
    const mockAction = vi.fn(
      async (_prev: PostFormState, _formData: FormData): Promise<PostFormState> => ({
        errors: {},
        values: { contactType: 'Zalo' },
        message: 'Đã gửi tin, chờ kiểm duyệt',
        ok: true,
      })
    );

    render(<PostForm action={mockAction} />);

    await user.type(screen.getByLabelText('Tiêu đề'), 'Mất ví da màu nâu');
    await user.selectOptions(screen.getByLabelText('Loại tin'), 'Thất lạc');
    await user.selectOptions(screen.getByLabelText('Danh mục'), 'Ví - giấy tờ');
    await user.selectOptions(screen.getByLabelText('Địa điểm'), 'Thư viện');
    await user.type(screen.getByLabelText('Ngày'), '2020-01-01');
    await user.type(
      screen.getByLabelText('Mô tả'),
      'Mình làm rơi ví ở khu tự học thư viện vào buổi chiều.'
    );
    await user.selectOptions(screen.getByLabelText('Loại liên hệ'), 'Email');
    await user.type(screen.getByLabelText('Thông tin liên hệ'), 'sv01@ptit.edu.vn');

    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    expect(mockAction).toHaveBeenCalledTimes(1);
    const submittedFormData = mockAction.mock.calls[0]?.[1];
    expect(submittedFormData).toBeDefined();
    if (!submittedFormData) throw new Error('Action không nhận được FormData');

    expect(submittedFormData.get('kind')).toBe('Thất lạc');
    expect(submittedFormData.get('contactType')).toBe('Email');
    expect(submittedFormData.get('contact')).toBe('sv01@ptit.edu.vn');
  });

  it('hiển thị thông báo lỗi chung và giữ nguyên tiêu đề đã nhập khi action trả về message', async () => {
    const user = userEvent.setup();
    const mockAction = vi.fn(
      async (): Promise<PostFormState> => ({
        errors: {},
        values: {
          title: 'Nhặt được chìa khóa xe',
          contactType: 'Zalo',
        },
        message: 'Không có quyền',
        ok: false,
      })
    );

    render(<PostForm action={mockAction} />);
    await user.type(screen.getByLabelText('Tiêu đề'), 'Nhặt được chìa khóa xe');
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    expect(await screen.findByText('Không có quyền')).toBeInTheDocument();
    const titleInput = screen.getByLabelText('Tiêu đề') as HTMLInputElement;
    expect(titleInput.value).toBe('Nhặt được chìa khóa xe');
  });
});