import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { ResultSummary, getResultShareText } from '../components/result/ResultSummary';
import { ShareButtons } from '../components/result/ShareButtons';
import { Button } from '../components/ui/Button';
import './ResultPage.css';

export function ResultPage() {
  const phase = useGameStore((s) => s.phase);
  const results = useGameStore((s) => s.results);
  const startGame = useGameStore((s) => s.startGame);
  const resetGame = useGameStore((s) => s.resetGame);
  const navigate = useNavigate();

  useEffect(() => {
    if (phase !== 'finished') navigate('/', { replace: true });
  }, [phase, navigate]);

  if (phase !== 'finished') return null;

  const handleRestart = () => {
    startGame();
    navigate('/game');
  };

  const handleHome = () => {
    resetGame();
    navigate('/');
  };

  return (
    <div className="result-page">
      <ResultSummary results={results} />
      <ShareButtons targetId="result-summary-capture" shareText={getResultShareText(results)} />
      <div className="result-page__actions">
        <Button variant="secondary" onClick={handleHome}>
          처음으로
        </Button>
        <Button variant="primary" onClick={handleRestart}>
          다시 도전하기
        </Button>
      </div>
    </div>
  );
}
