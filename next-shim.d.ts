declare module 'next' {
  export type Metadata = Record<string, unknown>;
  export type Viewport = Record<string, unknown>;
  export * from 'next/dist/client/components/app-router';
}

declare module 'next/link' {
  const Link: any;
  export default Link;
}

declare module 'next/image' {
  const Image: any;
  export default Image;
}

declare module 'next/navigation' {
  export function notFound(): never;
  export const useRouter: any;
  export const usePathname: any;
  export const useSearchParams: any;
}

declare module 'next/script' {
  const Script: any;
  export default Script;
}

declare module 'next/head' {
  const Head: any;
  export default Head;
}

declare module 'next/headers' {
  export function cookies(): any;
  export function headers(): any;
}

declare module 'next/cache' {
  export function revalidateTag(): any;
  export function revalidatePath(): any;
}
