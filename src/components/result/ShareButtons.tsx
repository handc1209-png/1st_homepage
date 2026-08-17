import { useState } from 'react';
import { Button } from '../ui/Button';
import { IconShare } from '../ui/icons';
import './ShareButtons.css';

interface ShareButtonsProps {
  shareText: string;
  challengeUrl: string;
}

export function ShareButtons({ shareText, challengeUrl }: ShareButtonsProps) {
  const [status, setStatus] = useState<string | null>(null);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: '주식 맞추기 게임 결과', text: shareText, url: challengeUrl });
      } catch {
        // 사용자가 공유를 취소한 경우 무시
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${challengeUrl}`);
      setStatus('결과와 도전 링크가 클립보드에 복사됐어요');
      setTimeout(() => setStatus(null), 2000);
    } catch {
      setStatus('공유를 지원하지 않는 환경이에요');
    }
  };

  return (
    <div className="share-buttons">
      <Button variant="primary" icon={<IconShare />} onClick={handleShare}>
        같은 문제 공유하기
      </Button>
      {status && <span className="share-buttons__status">{status}</span>}
    </div>
  );
}
