import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from 'react';

interface ChildrenProps {
  children: ReactNode;
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

interface TextButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

interface ImagePanelProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  uiId: string;
  eager?: boolean;
  imageClassName?: string;
}

interface ProductCardProps {
  idBase: string;
  title: string;
  description: string;
  price: string;
  image: string;
  model: string;
}

interface FooterColumnProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  links: string[];
}

interface NewsletterFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function PageShell({ children, ...props }: HTMLAttributes<HTMLElement> & ChildrenProps) {
  return (
    <main
      {...props}
      className="min-h-screen overflow-x-clip bg-[#f2f2f0] font-body text-[#050505] antialiased dark:bg-[#10100e] dark:text-[#f7f4ed]"
    >
      {children}
    </main>
  );
}

export function Wordmark({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex items-center text-[22px] font-black uppercase leading-none tracking-[0.01em] text-current transition hover:opacity-70"
    >
      {children}
    </a>
  );
}

export function ScriptMark({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex h-7 min-w-10 items-center justify-center font-display text-[28px] font-bold italic leading-none text-current transition hover:opacity-70"
    >
      {children}
    </a>
  );
}

export function NavTextLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-8 items-center text-[12px] font-medium uppercase leading-none text-current transition hover:text-[#ff5031]"
    >
      {children}
    </a>
  );
}

export function TextButton({ children, ...props }: TextButtonProps) {
  return (
    <button
      {...props}
      className="inline-flex min-h-8 items-center bg-transparent p-0 text-[12px] font-medium uppercase leading-none text-current transition hover:text-[#ff5031]"
    >
      {children}
    </button>
  );
}

export function IconButton({ label, children, ...props }: IconButtonProps) {
  return (
    <button
      {...props}
      aria-label={label}
      title={label}
      className="inline-grid h-8 w-8 place-items-center bg-transparent p-0 text-current transition hover:text-[#ff5031]"
    >
      {children}
    </button>
  );
}

export function OutlineLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-[34px] min-w-[84px] items-center justify-center border border-current bg-transparent px-4 text-center text-[12px] font-medium uppercase leading-none text-current transition hover:border-[#ff5031] hover:bg-[#ff5031] hover:text-white"
    >
      {children}
    </a>
  );
}

export function SolidLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & ChildrenProps) {
  return (
    <a
      {...props}
      className="inline-flex min-h-[34px] min-w-[100px] items-center justify-center bg-[#222222] px-5 text-center text-[12px] font-medium uppercase leading-none text-white transition hover:bg-[#ff5031] dark:bg-[#f7f4ed] dark:text-[#10100e] dark:hover:bg-[#ff5031] dark:hover:text-white"
    >
      {children}
    </a>
  );
}

export function ImagePanel({ src, alt, uiId, eager = false, imageClassName = '', ...props }: ImagePanelProps) {
  return (
    <div
      {...props}
      data-melius-ui-id={uiId}
      data-melius-ui-role="image"
      className="h-full w-full overflow-hidden bg-[#e8e7e3] dark:bg-[#20201d]"
    >
      <img
        data-melius-ui-id={`${uiId}-image`}
        data-melius-ui-role="image"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className={`h-full w-full object-cover transition duration-700 hover:scale-[1.018] ${imageClassName}`}
      />
    </div>
  );
}

export function ProductCard({ idBase, title, description, price, image, model }: ProductCardProps) {
  return (
    <article data-melius-ui-id={idBase} data-melius-ui-role="card" className="group min-w-[255px] bg-[#f2f2f0] text-[#050505] dark:bg-[#10100e] dark:text-[#f7f4ed] md:min-w-[292px]">
      <a href="#collection" data-melius-ui-id={`${idBase}-link`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ebebe8] dark:bg-[#1d1d19]">
          <img
            data-melius-ui-id={`${idBase}-image`}
            data-melius-ui-role="image"
            src={image}
            width="900"
            height="1125"
            alt={title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.018]"
          />
          <span data-melius-ui-id={`${idBase}-quick-dot`} className="absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full bg-white text-[0px] shadow-sm transition group-hover:scale-110 dark:bg-[#f7f4ed]" />
        </div>
        <div className="min-h-[116px] px-0 pt-4">
          <p data-melius-ui-id={`${idBase}-model`} className="text-[14px] font-extrabold uppercase leading-none">
            {model}
          </p>
          <h3 data-melius-ui-id={`${idBase}-title`} className="mt-2 line-clamp-2 text-[13px] font-normal leading-[1.25]">
            {title}
          </h3>
          <p data-melius-ui-id={`${idBase}-description`} className="sr-only">
            {description}
          </p>
          <p data-melius-ui-id={`${idBase}-price`} className="mt-5 text-[13px] leading-none">
            {price}
          </p>
        </div>
      </a>
    </article>
  );
}

export function FooterColumn({ title, links, ...props }: FooterColumnProps) {
  return (
    <div {...props}>
      <h5 className="text-[12px] font-extrabold uppercase leading-none tracking-[0.02em]">{title}</h5>
      <ul className="mt-5 grid gap-2.5 text-[12px] leading-none">
        {links.map((link) => (
          <li key={link}>
            <a href="#footer" className="transition hover:text-[#ff5031]">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NewsletterField({ label, ...props }: NewsletterFieldProps) {
  return (
    <label className="block text-[12px] leading-none text-current">
      <span>{label}</span>
      <input
        {...props}
        className="mt-2 h-9 w-full border border-current/20 bg-white px-3 py-2 text-[13px] leading-none text-current outline-none placeholder:text-current/[0.45] dark:bg-[#181815]"
      />
    </label>
  );
}

export function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="10.6" cy="10.6" r="6" />
      <path d="m15.2 15.2 4.6 4.6" />
    </svg>
  );
}

export function CartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5.2 7.2h14l-1.2 8H7L5.2 7.2Z" />
      <path d="M5.2 7.2 4.6 4.4H2.9" />
      <circle cx="8.2" cy="19" r="1" />
      <circle cx="17" cy="19" r="1" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[20px] w-[20px]" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}
