import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import './StartPage.css';

export function StartPage() {
  const startGame = useGameStore((s) => s.startGame);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const challengeSeed = searchParams.get('seed');
  const challengeScore = searchParams.get('score');
  const challengeTotal = searchParams.get('total');

  const handleStart = () => {
    const opponent =
      challengeScore && challengeTotal ? { score: Number(challengeScore), total: Number(challengeTotal) } : undefined;
    startGame(challengeSeed ?? undefined, opponent);
    navigate('/game');
  };

  return (
    <div className="start-page">
      <div className="start-page__hero">
        <span className="start-page__badge">TIME TRAVEL TRADER</span>
        <h1 className="start-page__title">주식 맞추기 게임</h1>
        <p className="start-page__desc">
          두 달치 주식 차트를 보고, 다음 한 주가 오를지 내릴지 맞혀보세요.
          <br />
          뉴스를 참고해 10번의 기회 안에 최고의 적중률에 도전하세요.
        </p>
        {challengeSeed && (
          <p className="start-page__challenge">
            {challengeScore && challengeTotal
              ? `🔥 친구가 보낸 도전장이에요! 상대는 ${challengeScore}/${challengeTotal}을 맞췄어요. 같은 문제로 실력을 겨뤄보세요.`
              : '🔥 친구가 보낸 도전장이에요! 같은 문제로 실력을 겨뤄보세요.'}
          </p>
        )}
        <Button variant="primary" onClick={handleStart}>
          {challengeSeed ? '도전 시작하기' : '게임 시작하기'}
        </Button>
      </div>

      <div className="start-page__rules">
        <Card className="start-page__rule">
          <h3>📈 차트를 확인하세요</h3>
          <p>일봉 두 달치가 주어집니다. 오른쪽은 가려져 있어요.</p>
        </Card>
        <Card className="start-page__rule">
          <h3>📰 뉴스로 힌트를 얻으세요</h3>
          <p>그 시점의 뉴스를 확인하고 흐름을 예상해보세요.</p>
        </Card>
        <Card className="start-page__rule">
          <h3>🎯 10번의 기회</h3>
          <p>매수 또는 매도를 선택해 다음 한 주를 예측하세요.</p>
        </Card>
      </div>
    </div>
  );
}
