import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const gallerySourceDir = join(rootDir, 'public', 'project_img');
const galleryOutputDir = join(gallerySourceDir, 'optimized');
const detailSourceDir = join(rootDir, 'src', 'sub_images');
const detailOutputDir = join(rootDir, 'public', 'sub_images');
const projectsSource = await readFile(join(rootDir, 'src', 'data', 'Projects_Data.ts'), 'utf8');
const projectIds = Array.from(
  projectsSource.matchAll(/\bimageUrl:\s*getImageUrl\(['"]([^'"]+)['"]\)/g),
  (match) => match[1],
);

const naturalSort = (left, right) =>
  left.localeCompare(right, 'ko', { numeric: true, sensitivity: 'base' });

const writeWebpVariants = async (sourcePath, outputBase, requestedWidths, options = {}) => {
  const metadata = await sharp(sourcePath).metadata();
  if (!metadata.width || !metadata.height) {
    throw new Error(`Unable to read image dimensions: ${sourcePath}`);
  }

  const widths = [...new Set(requestedWidths.map((width) => Math.min(width, metadata.width)))].sort(
    (left, right) => left - right,
  );

  await Promise.all(
    widths.map(async (width) => {
      const outputPath = `${outputBase}-${width}.webp`;
      await mkdir(dirname(outputPath), { recursive: true });
      await sharp(sourcePath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: options.quality ?? 76, effort: 5, smartSubsample: true })
        .toFile(outputPath);
    }),
  );

  return {
    width: metadata.autoOrient?.width ?? metadata.width,
    height: metadata.autoOrient?.height ?? metadata.height,
    widths,
  };
};

await Promise.all([
  rm(galleryOutputDir, { recursive: true, force: true }),
  rm(detailOutputDir, { recursive: true, force: true }),
]);

for (const projectId of projectIds) {
  const sourcePath = join(gallerySourceDir, `${projectId}.jpg`);
  await writeWebpVariants(sourcePath, join(galleryOutputDir, projectId), [96, 320, 640, 790], {
    quality: 74,
  });
}

// Bundled with the app, so project pages know their photos without another request.
const imageIndex = {};

for (const projectId of projectIds) {
  const sourceDirectory = join(detailSourceDir, projectId);
  const files = (await readdir(sourceDirectory).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  }))
    .filter((fileName) => /\.(png|jpe?g|gif)$/i.test(fileName))
    .sort(naturalSort);

  const images = [];
  for (const fileName of files) {
    const sourcePath = join(sourceDirectory, fileName);
    const outputName = basename(fileName, extname(fileName));
    const dimensions = await writeWebpVariants(
      sourcePath,
      join(detailOutputDir, projectId, outputName),
      [640, 1280],
      { quality: 78 },
    );
    imageIndex[projectId] = [
      ...(imageIndex[projectId] ?? []),
      [dimensions.width, dimensions.height, outputName, dimensions.widths],
    ];
    images.push({
      altIndex: images.length + 1,
      width: dimensions.width,
      height: dimensions.height,
      sources: dimensions.widths.map((width) => ({
        src: `/sub_images/${projectId}/${outputName}-${width}.webp`,
        width,
      })),
    });
  }

  await writeFile(
    join(detailOutputDir, projectId, 'manifest.json'),
    `${JSON.stringify({ images })}\n`,
    'utf8',
  );
}

await writeFile(
  join(rootDir, 'src', 'data', 'projectImages.json'),
  `{\n${Object.entries(imageIndex)
    .map(([projectId, images]) => `  "${projectId}": ${JSON.stringify(images)}`)
    .join(',\n')}\n}\n`,
  'utf8',
);

// First photo of the homepage (src/sections/MainVisualSection.tsx, preloaded in index.html).
await writeWebpVariants(
  join(detailSourceDir, '86', 'image_2.jpg'),
  join(rootDir, 'public', 'hero', 'gallery-86'),
  [480, 800, 1230],
  { quality: 72 },
);
