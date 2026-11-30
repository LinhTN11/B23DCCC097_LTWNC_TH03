import { Box, Flex, Text } from '@radix-ui/themes';

const SKELETON_ROWS = [1, 2, 3, 4, 5, 6, 7];

export default function PostsLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <section className="ptit-page-header">
        <div className="ptit-container ptit-page-header-inner">
          <Flex direction="column" gap="2">
            <span
              className="ptit-skeleton"
              style={{ width: '240px', height: '30px' }}
            />
            <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
              Đang tải tin đăng...
            </Text>
          </Flex>

          <Flex align="center" gap="4">
            <span
              className="ptit-skeleton"
              style={{ width: '160px', height: '20px' }}
            />
            <span
              className="ptit-skeleton"
              style={{ width: '140px', height: '20px' }}
            />
          </Flex>
        </div>
      </section>

      <section className="ptit-band-tinted-grow">
        <div className="ptit-container">
          <div className="ptit-catalog-layout">
            <Box className="ptit-card" p="4">
              <Flex direction="column" gap="4">
                <span
                  className="ptit-skeleton"
                  style={{ width: '130px', height: '20px' }}
                />
                <span className="ptit-skeleton" style={{ height: '64px' }} />
                <span className="ptit-skeleton" style={{ height: '64px' }} />
                <span className="ptit-skeleton" style={{ height: '64px' }} />
                <span className="ptit-skeleton" style={{ height: '64px' }} />
                <span className="ptit-skeleton" style={{ height: '40px' }} />
              </Flex>
            </Box>

            <div className="ptit-table-wrap">
              <table className="ptit-table">
                <thead>
                  <tr>
                    <th scope="col">Tiêu đề</th>
                    <th scope="col">Loại tin</th>
                    <th scope="col">Danh mục</th>
                    <th scope="col">Địa điểm</th>
                    <th scope="col">Ngày</th>
                  </tr>
                </thead>
                <tbody>
                  {SKELETON_ROWS.map((row) => (
                    <tr key={row}>
                      <td>
                        <span
                          className="ptit-skeleton"
                          style={{ width: '75%', height: '20px' }}
                        />
                      </td>
                      <td>
                        <span
                          className="ptit-skeleton"
                          style={{ width: '78px', height: '22px' }}
                        />
                      </td>
                      <td>
                        <span
                          className="ptit-skeleton"
                          style={{ width: '96px', height: '20px' }}
                        />
                      </td>
                      <td>
                        <span
                          className="ptit-skeleton"
                          style={{ width: '80px', height: '20px' }}
                        />
                      </td>
                      <td>
                        <span
                          className="ptit-skeleton"
                          style={{ width: '92px', height: '20px' }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
