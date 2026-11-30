import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CustomDatePicker } from './CustomDatePicker';
import { CustomSelect } from './CustomSelect';

describe('CustomSelect', () => {
  const OPTIONS = [
    { value: 'Thẻ sinh viên', label: 'Thẻ sinh viên' },
    { value: 'Ví – giấy tờ', label: 'Ví – giấy tờ' },
  ];

  it('mở menu dropdown tùy biến (không chứa mục placeholder), chọn mục và đồng bộ giá trị', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <label htmlFor="cat">Danh mục</label>
        <CustomSelect
          id="cat"
          name="category"
          options={OPTIONS}
          placeholder="-- Chọn --"
        />
      </div>
    );

    const trigger = screen.getByRole('button', { name: '-- Chọn --' });
    await user.click(trigger);

    const listbox = await screen.findByRole('listbox');
    expect(
      within(listbox).queryByRole('option', { name: '-- Chọn --' })
    ).not.toBeInTheDocument();

    const option = within(listbox).getByRole('option', {
      name: 'Ví – giấy tờ',
    });
    await user.click(option);

    expect(screen.getByLabelText('Danh mục')).toHaveValue('Ví – giấy tờ');
    expect(
      screen.getByRole('button', { name: 'Ví – giấy tờ' })
    ).toBeInTheDocument();
  });

  it('đóng menu dropdown khi nhấn Escape', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <label htmlFor="cat-esc">Danh mục</label>
        <CustomSelect
          id="cat-esc"
          name="category"
          options={OPTIONS}
          placeholder="-- Chọn --"
        />
      </div>
    );

    await user.click(screen.getByRole('button', { name: '-- Chọn --' }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});

describe('CustomDatePicker', () => {
  it('mở lịch tùy biến, chuyển tháng, chọn ngày và đồng bộ input date', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <label htmlFor="date-test">Ngày</label>
        <CustomDatePicker
          id="date-test"
          name="date"
          defaultValue="2026-11-10"
        />
      </div>
    );

    await user.click(screen.getByRole('button', { name: '10/11/2026' }));
    expect(screen.getByRole('dialog', { name: 'Chọn ngày' })).toBeInTheDocument();
    expect(screen.getByText('Tháng 11, 2026')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Tháng trước' }));
    expect(screen.getByText('Tháng 10, 2026')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '15/10/2026' }));
    expect(screen.getByLabelText('Ngày')).toHaveValue('2026-10-15');
    expect(
      screen.getByRole('button', { name: '15/10/2026' })
    ).toBeInTheDocument();
  });

  it('hỗ trợ nút Hôm nay và nút Xóa trên lịch tùy biến', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <label htmlFor="date-actions">Ngày</label>
        <CustomDatePicker
          id="date-actions"
          name="date"
          defaultValue="2026-11-10"
        />
      </div>
    );

    await user.click(screen.getByRole('button', { name: '10/11/2026' }));
    await user.click(screen.getByRole('button', { name: 'Xóa' }));
    expect(screen.getByLabelText('Ngày')).toHaveValue('');

    await user.click(
      screen.getByRole('button', { name: 'Chọn ngày (dd/mm/yyyy)' })
    );
    await user.click(screen.getByRole('button', { name: 'Hôm nay' }));
    expect(
      (screen.getByLabelText('Ngày') as HTMLInputElement).value
    ).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
