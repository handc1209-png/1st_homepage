import { useState } from 'react';
import { Button } from '../ui/Button';
import { IconDownload, IconShare } from '../ui/icons';
import './ShareButtons.css';

interface ShareButtonsProps {
  targetId: string;
  shareText: string;
  challengeUrl: string;
}

export function ShareButtons({ targetId, shareText, challengeUrl }: ShareButtonsProps) {
  const [status, setStatus] = useState<string | null>(null);

  const handleSaveImage = async () => {
    const target = document.getElementById(targetId);
    if (!target) return;
    setStatus('이미지 생성 중...');
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(target, { backgroundColor: '#ffffff', scale: 2 });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = '주식맞추기게임-결과.png';
      link.click();
      setStatus(null);
    } catch (error) {
      console.error(error);
      setStatus('이미지 저장에 실패했어요');
    }
  };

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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(challengeUrl);
      setStatus('도전 링크가 복사됐어요');
      setTimeout(() => setStatus(null), 2000);
    } catch {
      setStatus('링크 복사를 지원하지 않는 환경이에요');
    }
  };

  return (
    <div className="share-buttons">
      <Button variant="secondary" icon={<IconDownload />} onClick={handleSaveImage}>
        이미지 저장
      </Button>
      <Button variant="secondary" onClick={handleCopyLink}>
        도전 링크 복사
      </Button>
      <Button variant="primary" icon={<IconShare />} onClick={handleShare}>
        공유하기
      </Button>
      {status && <span className="share-buttons__status">{status}</span>}
    </div>
  );
}
