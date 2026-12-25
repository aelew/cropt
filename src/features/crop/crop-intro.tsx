import { pageHead } from '@/lib/meta';
import { ShapeDiagram } from './shape-diagram';
import { shapeAt } from './shapes';

interface CropIntro {
  path: string;
  title: string;
  heading: string;
  description: string;
  tip: string;
}

export function cropPage({
  path,
  title,
  heading,
  description,
  tip
}: CropIntro) {
  return {
    head: () => pageHead({ path, title, description }),
    component: () => (
      <div className="flex items-center justify-between gap-8 pt-6 pb-5 md:pt-8 md:pb-7">
        <div>
          <h1 className="headline text-2xl leading-tight md:text-[1.875rem]">
            {heading}
          </h1>
          <p className="text-muted-foreground mt-1.5 text-sm text-pretty">
            {tip}
          </p>
        </div>
        <ShapeDiagram shape={shapeAt(path) ?? 'circle'} />
      </div>
    )
  };
}
