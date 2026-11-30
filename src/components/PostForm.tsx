'use client';

import { useActionState, useState } from 'react';
import {
  CheckCircle,
  PaperPlaneTilt,
  UploadSimple,
  WarningCircle,
} from '@phosphor-icons/react';
import { CustomDatePicker } from '@/components/ui/CustomDatePicker';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { CATEGORIES, KINDS, PLACES } from '@/data/posts';
import { CONTACT_TYPES, type PostFormState } from '@/lib/post-validate';

const initialState: PostFormState = {
  errors: {},
  values: {},
};

const KIND_OPTIONS = KINDS.map((kind) => ({ value: kind, label: kind }));

const CATEGORY_OPTIONS = CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

const PLACE_OPTIONS = PLACES.map((place) => ({ value: place, label: place }));

const CONTACT_OPTIONS = CONTACT_TYPES.map((type) => ({
  value: type,
  label: type,
}));

export function PostForm({
  action,
}: {
  action: (prev: PostFormState, formData: FormData) => Promise<PostFormState>;
}) {
  const [formKey, setFormKey] = useState(0);
  const [selectedFileName, setSelectedFileName] = useState<string>('');

  const [state, formAction, isPending] = useActionState(
    async (prev: PostFormState, formData: FormData) => {
      const next = await action(prev, formData);
      setFormKey((k) => k + 1);
      if (next.ok) {
        setSelectedFileName('');
      }
      return next;
    },
    initialState
  );

  return (
    <section
      className="ptit-card"
      style={{ padding: '24px' }}
      aria-labelledby="post-form-heading"
    >
      <div style={{ marginBottom: '20px' }}>
        <h2 id="post-form-heading" className="ptit-section-title">
          Đăng tin mới
        </h2>
        <p
          style={{
            margin: '4px 0 0',
            fontSize: '0.875rem',
            color: 'var(--ptit-ink-muted)',
          }}
        >
          Tin mới sẽ ở trạng thái chờ duyệt trước khi hiển thị công khai.
        </p>
      </div>

      <form key={formKey} action={formAction} noValidate>
        <div className="ptit-form-grid">
          <div className="ptit-field ptit-form-span-2">
            <label className="ptit-label" htmlFor="post-title">
              Tiêu đề
            </label>
            <input
              id="post-title"
              name="title"
              type="text"
              className="ptit-input"
              defaultValue={state.values.title ?? ''}
              aria-invalid={Boolean(state.errors.title) || undefined}
              aria-describedby={
                state.errors.title ? 'post-title-error' : undefined
              }
            />
            {state.errors.title ? (
              <p
                id="post-title-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.title}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-kind">
              Loại tin
            </label>
            <CustomSelect
              id="post-kind"
              name="kind"
              options={KIND_OPTIONS}
              defaultValue={state.values.kind ?? ''}
              placeholder="-- Chọn --"
              ariaInvalid={Boolean(state.errors.kind) || undefined}
              ariaDescribedBy={
                state.errors.kind ? 'post-kind-error' : undefined
              }
            />
            {state.errors.kind ? (
              <p
                id="post-kind-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.kind}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-category">
              Danh mục
            </label>
            <CustomSelect
              id="post-category"
              name="category"
              options={CATEGORY_OPTIONS}
              defaultValue={state.values.category ?? ''}
              placeholder="-- Chọn --"
              ariaInvalid={Boolean(state.errors.category) || undefined}
              ariaDescribedBy={
                state.errors.category ? 'post-category-error' : undefined
              }
            />
            {state.errors.category ? (
              <p
                id="post-category-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.category}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-place">
              Địa điểm
            </label>
            <CustomSelect
              id="post-place"
              name="place"
              options={PLACE_OPTIONS}
              defaultValue={state.values.place ?? ''}
              placeholder="-- Chọn --"
              ariaInvalid={Boolean(state.errors.place) || undefined}
              ariaDescribedBy={
                state.errors.place ? 'post-place-error' : undefined
              }
            />
            {state.errors.place ? (
              <p
                id="post-place-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.place}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-date">
              Ngày
            </label>
            <CustomDatePicker
              id="post-date"
              name="date"
              defaultValue={state.values.date ?? ''}
              ariaInvalid={Boolean(state.errors.date) || undefined}
              ariaDescribedBy={
                state.errors.date ? 'post-date-error' : undefined
              }
            />
            {state.errors.date ? (
              <p
                id="post-date-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.date}
              </p>
            ) : null}
          </div>

          <div className="ptit-field ptit-form-span-2">
            <label className="ptit-label" htmlFor="post-description">
              Mô tả
            </label>
            <textarea
              id="post-description"
              name="description"
              rows={4}
              className="ptit-textarea"
              defaultValue={state.values.description ?? ''}
              aria-invalid={Boolean(state.errors.description) || undefined}
              aria-describedby={
                state.errors.description ? 'post-description-error' : undefined
              }
            />
            {state.errors.description ? (
              <p
                id="post-description-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.description}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-contact-type">
              Loại liên hệ
            </label>
            <CustomSelect
              id="post-contact-type"
              name="contactType"
              options={CONTACT_OPTIONS}
              defaultValue={state.values.contactType ?? 'Zalo'}
              ariaInvalid={Boolean(state.errors.contactType) || undefined}
              ariaDescribedBy={
                state.errors.contactType ? 'post-contact-type-error' : undefined
              }
            />
            {state.errors.contactType ? (
              <p
                id="post-contact-type-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.contactType}
              </p>
            ) : null}
          </div>

          <div className="ptit-field">
            <label className="ptit-label" htmlFor="post-contact">
              Thông tin liên hệ
            </label>
            <input
              id="post-contact"
              name="contact"
              type="text"
              className="ptit-input"
              defaultValue={state.values.contact ?? ''}
              aria-invalid={Boolean(state.errors.contact) || undefined}
              aria-describedby={
                state.errors.contact ? 'post-contact-error' : undefined
              }
            />
            {state.errors.contact ? (
              <p
                id="post-contact-error"
                className="ptit-error-text"
                role="alert"
                style={{ margin: 0 }}
              >
                {state.errors.contact}
              </p>
            ) : null}
          </div>

          <div className="ptit-field ptit-form-span-2">
            <label className="ptit-label" htmlFor="post-image">
              Ảnh đồ vật (không bắt buộc)
            </label>
            <div className="ptit-file-dropzone">
              <input
                id="post-image"
                name="image"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="ptit-file-native"
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0];
                  setSelectedFileName(file ? file.name : '');
                }}
              />
              <span className="ptit-file-btn" aria-hidden="true">
                <UploadSimple size={16} weight="bold" />
                <span>Chọn ảnh từ máy</span>
              </span>
              <span className="ptit-file-meta">
                {selectedFileName
                  ? `Đã chọn: ${selectedFileName}`
                  : 'Chưa chọn tệp · Hỗ trợ PNG, JPG, WebP (tối đa 2MB)'}
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div>
            <button
              type="submit"
              className="ptit-btn-primary"
              disabled={isPending}
            >
              <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
              <span>Đăng tin</span>
            </button>
          </div>

          {state.message ? (
            <div
              role={state.ok ? 'status' : 'alert'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                borderRadius: '6px',
                backgroundColor: state.ok ? '#F0FDF4' : '#FEF2F2',
                border: state.ok
                  ? '1px solid #BBF7D0'
                  : '1px solid #FECACA',
                color: state.ok ? '#15803D' : 'var(--ptit-error)',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {state.ok ? (
                <CheckCircle size={18} weight="regular" aria-hidden="true" />
              ) : (
                <WarningCircle size={18} weight="regular" aria-hidden="true" />
              )}
              <span>{state.message}</span>
            </div>
          ) : null}
        </div>
      </form>
    </section>
  );
}
