'use client';

import { useActionState } from 'react';
import { loginAction, type LoginState } from './actions';

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(
    loginAction,
    {}
  );

  return (
    <form
      action={formAction}
      style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 360 }}
    >
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <div>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '4px' }}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>

      <div>
        <label htmlFor="password" style={{ display: 'block', marginBottom: '4px' }}>
          Mật khẩu
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>

      {state.error && (
        <p role="alert" style={{ color: 'red', margin: 0 }}>
          {state.error}
        </p>
      )}

      <button type="submit" disabled={isPending}>
        {isPending ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </button>
    </form>
  );
}