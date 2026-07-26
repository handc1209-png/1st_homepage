import { useMemo, useState } from 'react';
import type { NewsItem } from '../../types/game';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { IconNewspaper } from '../ui/icons';
import './NewsPanel.css';

interface NewsPanelProps {
  news: NewsItem[];
}

export function NewsPanel({ news }: NewsPanelProps) {
  const [open, setOpen] = useState(true);
  const sortedNews = useMemo(() => [...news].sort((a, b) => a.daysAgo - b.daysAgo), [news]);

  return (
    <div className="news-panel">
      <Button variant="secondary" icon={<IconNewspaper />} onClick={() => setOpen((v) => !v)}>
        {open ? '뉴스 닫기' : `이 시점 뉴스 보기 (${news.length})`}
      </Button>
      {open && (
        <div className="news-panel__list">
          {sortedNews.map((item) => (
            <Card key={item.id} className="news-panel__item">
              <p className="news-panel__meta">{item.daysAgo}일 전</p>
              <h3 className="news-panel__headline">{item.headline}</h3>
              <p className="news-panel__body">{item.body}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
