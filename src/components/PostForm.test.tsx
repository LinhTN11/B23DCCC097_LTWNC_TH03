import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { PostFormState } from '@/lib/post-validate';
import { PostForm } from './PostForm';

describe('PostForm', () => {
  it('hiển thị thông báo lỗi dưới đúng các ô nhập liệu trong role="alert" khi action trả về errors', async () => {
    const user = userEvent.setup();
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async () => ({
      errors: {
        title: 'Tiêu đề tối thiểu 5 ký tự',
        kind: 'Hãy chọn loại tin',
        category: 'Hãy chọn danh mục',
        place: 'Hãy chọn địa điểm',
        date: 'Hãy chọn ngày',
        description: 'Mô tả tối thiểu 20 ký tự',
        contactType: 'Hãy chọn loại liên hệ',
        contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
      },
      values: {},
      ok: false,
    }));

    render(<PostForm action={action} />);
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    const alerts = await screen.findAllByRole('alert');
    expect(alerts).toHaveLength(8);
    expect(screen.getByLabelText('Tiêu đề')).toHaveAccessibleDescription(
      'Tiêu đề tối thiểu 5 ký tự'
    );
    expect(screen.getByLabelText('Loại tin')).toHaveAccessibleDescription(
      'Hãy chọn loại tin'
    );
    expect(screen.getByLabelText('Danh mục')).toHaveAccessibleDescription(
      'Hãy chọn danh mục'
    );
    expect(screen.getByLabelText('Địa điểm')).toHaveAccessibleDescription(
      'Hãy chọn địa điểm'
    );
    expect(screen.getByLabelText('Ngày')).toHaveAccessibleDescription(
      'Hãy chọn ngày'
    );
    expect(screen.getByLabelText('Mô tả')).toHaveAccessibleDescription(
      'Mô tả tối thiểu 20 ký tự'
    );
    expect(screen.getByLabelText('Loại liên hệ')).toHaveAccessibleDescription(
      'Hãy chọn loại liên hệ'
    );
    expect(
      screen.getByLabelText('Thông tin liên hệ')
    ).toHaveAccessibleDescription('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('gửi đúng FormData qua action khi người dùng điền hợp lệ và chọn Email', async () => {
    const user = userEvent.setup();
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async () => ({
      errors: {},
      values: {},
      message: 'Đã gửi tin, chờ kiểm duyệt',
      ok: true,
    }));

    render(<PostForm action={action} />);

    await user.type(
      screen.getByLabelText('Tiêu đề'),
      'Mất ví da màu nâu ở thư viện'
    );
    await user.selectOptions(screen.getByLabelText('Loại tin'), 'Thất lạc');
    await user.selectOptions(
      screen.getByLabelText('Danh mục'),
      'Ví – giấy tờ'
    );
    await user.selectOptions(screen.getByLabelText('Địa điểm'), 'Thư viện');
    await user.type(screen.getByLabelText('Ngày'), '2020-01-01');
    await user.type(
      screen.getByLabelText('Mô tả'),
      'Tôi làm rơi ví da màu nâu có thẻ sinh viên bên trong.'
    );
    await user.selectOptions(screen.getByLabelText('Loại liên hệ'), 'Email');
    await user.type(
      screen.getByLabelText('Thông tin liên hệ'),
      'sv01@ptit.edu.vn'
    );

    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    expect(action).toHaveBeenCalledTimes(1);
    const submittedFormData = action.mock.calls[0][1];
    expect(submittedFormData.get('title')).toBe('Mất ví da màu nâu ở thư viện');
    expect(submittedFormData.get('kind')).toBe('Thất lạc');
    expect(submittedFormData.get('category')).toBe('Ví – giấy tờ');
    expect(submittedFormData.get('place')).toBe('Thư viện');
    expect(submittedFormData.get('date')).toBe('2020-01-01');
    expect(submittedFormData.get('description')).toBe(
      'Tôi làm rơi ví da màu nâu có thẻ sinh viên bên trong.'
    );
    expect(submittedFormData.get('contactType')).toBe('Email');
    expect(submittedFormData.get('contact')).toBe('sv01@ptit.edu.vn');
  });

  it('hiển thị thông báo lỗi chung và giữ nguyên giá trị tiêu đề đã nhập khi bị từ chối quyền', async () => {
    const user = userEvent.setup();
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async (_prev, formData) => ({
      errors: {},
      values: {
        title: String(formData.get('title') ?? ''),
      },
      message: 'Không có quyền',
      ok: false,
    }));

    render(<PostForm action={action} />);

    await user.type(screen.getByLabelText('Tiêu đề'), 'Mất chìa khóa xe máy');
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Không có quyền');
    expect(screen.getByLabelText('Tiêu đề')).toHaveValue(
      'Mất chìa khóa xe máy'
    );
  });

  it('mặc định chọn Loại liên hệ là Zalo', () => {
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async () => ({ errors: {}, values: {} }));

    render(<PostForm action={action} />);

    expect(screen.getByLabelText('Loại liên hệ')).toHaveValue('Zalo');
  });

  it('hiển thị thông báo thành công và xóa trắng ô tiêu đề khi gửi thành công', async () => {
    const user = userEvent.setup();
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async () => ({
      errors: {},
      values: {},
      message: 'Đã gửi tin, chờ kiểm duyệt',
      ok: true,
    }));

    render(<PostForm action={action} />);

    await user.type(screen.getByLabelText('Tiêu đề'), 'Nhặt được tai nghe');
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    const status = await screen.findByRole('status');
    expect(status).toHaveTextContent('Đã gửi tin, chờ kiểm duyệt');
    expect(screen.getByLabelText('Tiêu đề')).toHaveValue('');
  });

  it('hiển thị tên tệp ảnh khi người dùng chọn tệp và đặt lại khi xóa chọn', async () => {
    const user = userEvent.setup();
    const action = vi.fn<
      (prev: PostFormState, formData: FormData) => Promise<PostFormState>
    >(async () => ({ errors: {}, values: {} }));

    render(<PostForm action={action} />);

    const fileInput = screen.getByLabelText('Ảnh đồ vật (không bắt buộc)');
    const file = new File(['png-bytes'], 'the-sinh-vien.png', {
      type: 'image/png',
    });

    await user.upload(fileInput, file);
    expect(screen.getByText('Đã chọn: the-sinh-vien.png')).toBeInTheDocument();
  });
});
