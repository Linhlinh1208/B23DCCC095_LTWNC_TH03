'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import {
  toPostInput,
  validatePost,
  type PostFormState,
} from '@/lib/post-validate';
import { resolvePost, submitPost } from '@/lib/my-posts';

export async function createPostAction(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const session = await auth();
  const input = toPostInput(formData);

  if (!session?.user?.email || !can(session.user.role, 'post:create')) {
    return {
      errors: {},
      values: input,
      message: 'Không có quyền',
      ok: false,
    };
  }

  const errors = validatePost(input);
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: input,
    };
  }

  submitPost(session.user.email, input);
  revalidatePath('/my-posts');

  return {
    errors: {},
    values: { contactType: 'Zalo' },
    message: 'Đã gửi tin, chờ kiểm duyệt',
    ok: true,
  };
}

export async function resolvePostAction(id: number): Promise<void> {
  const session = await auth();
  if (!session?.user?.email || !can(session.user.role, 'post:resolve')) {
    throw new Error('Không có quyền');
  }

  const result = resolvePost(session.user.email, id);
  if (result === 'ok') {
    revalidatePath('/my-posts');
    revalidatePath('/posts');
    revalidatePath('/');
    revalidatePath(`/posts/${id}`);
  }
}