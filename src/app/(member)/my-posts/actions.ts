'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { resolvePost, submitPost } from '@/lib/my-posts';
import { can } from '@/lib/permissions';
import {
  toPostInput,
  validateImageFile,
  validatePost,
  type PostFormState,
} from '@/lib/post-validate';

export async function createPostAction(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const values = toPostInput(formData);
  const session = await auth();

  if (!can(session?.user?.role, 'post:create') || !session?.user?.email) {
    return {
      errors: {},
      values,
      message: 'Không có quyền',
      ok: false,
    };
  }

  const errors = validatePost(values);

  let imageUrl: string | undefined;
  const rawImage = formData.get('image');
  if (rawImage instanceof File && rawImage.size > 0) {
    const imageErr = validateImageFile(rawImage);
    if (imageErr) {
      return {
        errors,
        values,
        message: imageErr,
        ok: false,
      };
    }
    const bytes = await rawImage.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    imageUrl = `data:${rawImage.type};base64,${base64}`;
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values,
      ok: false,
    };
  }

  submitPost(session.user.email, values, imageUrl);
  revalidatePath('/my-posts');

  return {
    errors: {},
    values: {},
    message: 'Đã gửi tin, chờ kiểm duyệt',
    ok: true,
  };
}

export async function resolvePostAction(id: number): Promise<void> {
  const session = await auth();
  if (!can(session?.user?.role, 'post:resolve') || !session?.user?.email) {
    throw new Error('Không có quyền');
  }

  const result = resolvePost(session.user.email, id);
  if (result === 'ok') {
    revalidatePath('/my-posts');
    revalidatePath('/posts');
    revalidatePath('/');
    revalidatePath(`/posts/${id}`);
    revalidatePath('/sitemap.xml');
  }
}
