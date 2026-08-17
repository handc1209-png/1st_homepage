import { useEffect } from 'react';

/** 라우트 진입 시 문서 제목과 메타 설명을 바꾸고, 이탈 시 이전 값으로 되돌린다 */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const descTag = document.querySelector('meta[name="description"]');
    const prevDescription = descTag?.getAttribute('content') ?? null;

    document.title = title;
    descTag?.setAttribute('content', description);

    return () => {
      document.title = prevTitle;
      if (prevDescription !== null) descTag?.setAttribute('content', prevDescription);
    };
  }, [title, description]);
}
