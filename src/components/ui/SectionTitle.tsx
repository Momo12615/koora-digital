import { Block } from '@/animations/Block';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  trigger?: string;
}

export const SectionTitle = ({
  title,
  subtitle,
  centered = false,
  className = 'mb-12',
  trigger,
}: SectionTitleProps) => (
  <div className={`${centered ? 'text-center' : ''} ${className}`}>
    {subtitle && (
      <Block as="span" trigger={trigger} className="font-poppins text-sm font-semibold text-gray block mb-3">
        {subtitle}
      </Block>
    )}
    <h2 className="text-3xl md:text-[40px] md:leading-[1.25] font-bold text-petrol">
      <Block as="span" key={title} effect="words" trigger={trigger} className="block">{title}</Block>
    </h2>
    <Block
      effect="line"
      delay={0.25}
      trigger={trigger}
      className={`h-1 w-14 mt-4 rounded-full bg-gradient-cta ${centered ? 'mx-auto' : 'origin-left'}`}
    />
  </div>
);
