import { pageHead } from '@/lib/meta';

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
      <div className="pt-6 pb-5 md:pt-8 md:pb-7">
        <h1 className="headline text-2xl leading-tight md:text-[1.875rem]">
          {heading}
        </h1>
        <p className="text-muted-foreground mt-1.5 text-sm text-pretty">
          {tip}
        </p>
      </div>
    )
  };
}
