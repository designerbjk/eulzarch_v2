import { mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { posts } from '../src/data/posts/index.ts';

// 글 사진을 1200×630으로 잘라 카카오톡·네이버 공유 이미지로 만든다.
// 글을 추가하거나 사진을 바꾼 뒤 `pnpm run post-images`로 다시 만든다.
const publicDir = resolve(import.meta.dirname, '..', 'public');
const outDir = join(publicDir, 'post_img', 'og');
await mkdir(outDir, { recursive: true });

for (const { slug, image } of posts) {
  if (!image) continue;
  await sharp(join(publicDir, image.src))
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(outDir, `${slug}.jpg`));
  console.log(slug);
}
