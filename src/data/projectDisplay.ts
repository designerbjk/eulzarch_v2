import { projects_data, type Project, type ProjectCategory } from './Projects_Data';
import imageIndex from './projectImages.json';

export interface ProjectDisplay {
  project: Project;
  /** Year written at the start of the project title, if there is one. */
  year?: number;
  /** Title without the year. */
  name: string;
  /** Floors, area or number of units, without the "면적:" label the data starts with. */
  size?: string;
  path: string;
}

const toDisplay = (project: Project): ProjectDisplay => {
  const [, year, name] = project.title.match(/^(\d{4})\s+(.+)$/) ?? [];
  const size = project.description?.replace(/^(면적|규모):\s*/, '').replace(/(?<=\d)[mM]2/g, '㎡').replace(/\s*,\s*(?=지상|지하)/g, ', ').trim();

  return {
    project,
    year: year ? Number(year) : undefined,
    name: name ?? project.title,
    size: size || undefined,
    path: `/project/gallery/${project.slug}`,
  };
};

export const projectDisplays: ProjectDisplay[] = projects_data.map(toDisplay);

export const projectCategories: Exclude<ProjectCategory, '전체'>[] = [
  '산업시설/기타',
  '주상복합/공동주택',
  '일반상업분야/업무시설',
  '종교시설',
  '인테리어',
];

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

export const thumbnailSrcSet = (projectId: string) =>
  [320, 640, 790].map((width) => `/project_img/optimized/${projectId}-${width}.webp ${width}w`).join(', ');
