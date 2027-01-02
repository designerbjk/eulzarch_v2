import imageIndex from './projectImages.json';

export interface ProjectPhoto {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export const getProjectPhotos = (projectId: string): ProjectPhoto[] =>
  ((imageIndex as unknown as Record<string, Array<[number, number, string, number[]]>>)[projectId] ?? []).map(
    ([width, height, name, widths]) => {
      const url = (size: number) => `/sub_images/${projectId}/${name}-${size}.webp`;
      return {
        src: url(widths[widths.length - 1]),
        srcSet: widths.map((size) => `${url(size)} ${size}w`).join(', '),
        width,
        height,
      };
    },
  );
