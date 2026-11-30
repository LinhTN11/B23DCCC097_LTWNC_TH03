import { ImageResponse } from 'next/og';
import { formatDate } from '@/lib/format';
import { getPublicPostById, getPublicPostsImmediate } from '@/lib/posts';

export const revalidate = 30;
export const alt = 'PTIT Found – Chi tiết tin đăng';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getPublicPostsImmediate()
    .slice(0, 10)
    .map((p) => ({ id: String(p.id) }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPublicPostById(Number(id));

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#F8F9FB',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px',
            borderTop: '12px solid #C8102E',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '28px',
              fontWeight: 700,
              color: '#C8102E',
            }}
          >
            PTIT FOUND
          </div>
          <div
            style={{
              fontSize: '52px',
              fontWeight: 700,
              color: '#111827',
            }}
          >
            Tìm đồ thất lạc trong trường PTIT
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#4B5563',
            }}
          >
            Tòa A2 · Tòa B1 · Tòa C3 · Thư viện
          </div>
        </div>
      ),
      { ...size }
    );
  }

  const isLost = post.kind === 'Thất lạc';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#F8F9FB',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          borderTop: '14px solid #C8102E',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '26px',
              fontWeight: 700,
              color: '#111827',
            }}
          >
            PTIT Found · Tìm đồ thất lạc
          </div>
          <div
            style={{
              display: 'flex',
              padding: '8px 18px',
              borderRadius: '6px',
              backgroundColor: isLost ? '#FEE2E2' : '#CCFBF1',
              color: isLost ? '#C8102E' : '#0D7A6F',
              fontSize: '24px',
              fontWeight: 700,
            }}
          >
            {post.kind}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#FFFFFF',
            border: '2px solid #D8DEE6',
            borderRadius: '12px',
            padding: '40px',
          }}
        >
          <div
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: '#111827',
              lineHeight: 1.2,
              marginBottom: '20px',
            }}
          >
            {post.title}
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#4B5563',
              lineHeight: 1.4,
            }}
          >
            {post.description.slice(0, 120)}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            fontSize: '24px',
            color: '#4B5563',
          }}
        >
          <div style={{ display: 'flex' }}>
            {`${post.category} · ${post.place}`}
          </div>
          <div style={{ display: 'flex', color: '#111827', fontWeight: 700 }}>
            {`#${String(post.id).padStart(3, '0')} · ${formatDate(post.date)}`}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
