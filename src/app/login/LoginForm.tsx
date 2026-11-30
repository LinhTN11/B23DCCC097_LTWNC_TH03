'use client';

import { useActionState } from 'react';
import { SignIn, WarningCircle } from '@phosphor-icons/react';
import { Flex, Heading, Text } from '@radix-ui/themes';
import { loginAction, type LoginFormState } from './actions';

const initialState: LoginFormState = {};

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <form action={formAction}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <Flex direction="column" gap="4">
        <Flex direction="column" gap="1">
          <Heading as="h1" className="ptit-page-title">
            Đăng nhập
          </Heading>
          <Text size="2" style={{ color: 'var(--ptit-ink-muted)' }}>
            Sử dụng tài khoản PTIT để đăng tin đồ thất lạc hoặc kiểm duyệt tin.
          </Text>
        </Flex>

        <div className="ptit-field">
          <label className="ptit-label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="ptit-input"
            placeholder="sv01@ptit.edu.vn"
          />
        </div>

        <div className="ptit-field">
          <label className="ptit-label" htmlFor="login-password">
            Mật khẩu
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="ptit-input"
          />
        </div>

        {state.error ? (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '4px',
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              color: 'var(--ptit-error)',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            <WarningCircle size={18} weight="regular" aria-hidden="true" />
            <span>{state.error}</span>
          </div>
        ) : null}

        <button
          type="submit"
          className="ptit-btn-primary"
          disabled={isPending}
          style={{ width: '100%' }}
        >
          <SignIn size={16} weight="bold" aria-hidden="true" />
          <span>{isPending ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
        </button>
      </Flex>
    </form>
  );
}
