import { describe, expect, it } from 'vitest';
import { parsePostsFilter } from './posts';

describe('parsePostsFilter', () => {
  it('giữ lại các tham số hợp lệ và loại bỏ khoảng trắng thừa ở từ khóa q', () => {
    const result = parsePostsFilter({
      q: '  ví da  ',
      kind: 'Thất lạc',
      place: 'Tòa A2',
      sort: 'date-desc',
    });

    expect(result).toEqual({
      q: 'ví da',
      kind: 'Thất lạc',
      place: 'Tòa A2',
      sort: 'date-desc',
    });
  });

  it('bỏ qua an toàn các giá trị rác, rỗng hoặc dạng mảng', () => {
    const result = parsePostsFilter({
      q: '   ',
      kind: 'Không hợp lệ',
      place: 'Tòa Z9',
      sort: 'random-order',
    });

    expect(result).toEqual({});

    const arrayResult = parsePostsFilter({
      q: ['a', 'b'],
      kind: ['Thất lạc'],
      place: ['Thư viện'],
      sort: ['date-asc'],
    });

    expect(arrayResult).toEqual({});
  });
});
