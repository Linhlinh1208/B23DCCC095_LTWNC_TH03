'use client';

import { useActionState } from 'react';
import { CATEGORIES, KINDS, PLACES } from '@/data/posts';
import type { PostFormState } from '@/lib/post-validate';

interface PostFormProps {
  action: (prev: PostFormState, formData: FormData) => Promise<PostFormState>;
}

const initialState: PostFormState = {
  errors: {},
  values: { contactType: 'Zalo' },
};

export function PostForm({ action }: PostFormProps) {
  const [state, formAction, isPending] = useActionState<PostFormState, FormData>(
    action,
    initialState
  );

  const v = state.values;
  const formKey = JSON.stringify({ v, ok: state.ok });

  return (
    <form
      key={formKey}
      action={formAction}
      noValidate
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: 520,
        marginBottom: '24px',
        padding: '16px',
        border: '1px solid #ccc',
      }}
    >
      <h2>Đăng tin mới</h2>

      <div>
        <label htmlFor="title" style={{ display: 'block', marginBottom: '4px' }}>
          Tiêu đề
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={v.title ?? ''}
          style={{ width: '100%', padding: '6px' }}
        />
        {state.errors.title && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="kind" style={{ display: 'block', marginBottom: '4px' }}>
          Loại tin
        </label>
        <select
          id="kind"
          name="kind"
          defaultValue={v.kind ?? ''}
          style={{ width: '100%', padding: '6px' }}
        >
          <option value="">-- Chọn --</option>
          {KINDS.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        {state.errors.kind && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.kind}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="category"
          style={{ display: 'block', marginBottom: '4px' }}
        >
          Danh mục
        </label>
        <select
          id="category"
          name="category"
          defaultValue={v.category ?? ''}
          style={{ width: '100%', padding: '6px' }}
        >
          <option value="">-- Chọn --</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {state.errors.category && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.category}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="place" style={{ display: 'block', marginBottom: '4px' }}>
          Địa điểm
        </label>
        <select
          id="place"
          name="place"
          defaultValue={v.place ?? ''}
          style={{ width: '100%', padding: '6px' }}
        >
          <option value="">-- Chọn --</option>
          {PLACES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {state.errors.place && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.place}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="date" style={{ display: 'block', marginBottom: '4px' }}>
          Ngày
        </label>
        <input
          id="date"
          name="date"
          type="date"
          defaultValue={v.date ?? ''}
          style={{ width: '100%', padding: '6px' }}
        />
        {state.errors.date && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.date}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          style={{ display: 'block', marginBottom: '4px' }}
        >
          Mô tả
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={v.description ?? ''}
          style={{ width: '100%', padding: '6px' }}
        />
        {state.errors.description && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.description}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contactType"
          style={{ display: 'block', marginBottom: '4px' }}
        >
          Loại liên hệ
        </label>
        <select
          id="contactType"
          name="contactType"
          defaultValue={v.contactType ?? 'Zalo'}
          style={{ width: '100%', padding: '6px' }}
        >
          <option value="Zalo">Zalo</option>
          <option value="SĐT">SĐT</option>
          <option value="Email">Email</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact"
          style={{ display: 'block', marginBottom: '4px' }}
        >
          Thông tin liên hệ
        </label>
        <input
          id="contact"
          name="contact"
          type="text"
          defaultValue={v.contact ?? ''}
          style={{ width: '100%', padding: '6px' }}
        />
        {state.errors.contact && (
          <p role="alert" style={{ color: 'red', margin: '4px 0 0' }}>
            {state.errors.contact}
          </p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? 'Đang gửi...' : 'Đăng tin'}
      </button>

      {state.message && (
        <p
          role="status"
          style={{ color: state.ok ? 'green' : 'red', margin: 0 }}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}