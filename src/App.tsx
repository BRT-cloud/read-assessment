import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { questions, Question, QuestionLevel } from './data/questions';
import { Header, GameState } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuizScreen, AnswerFeedback } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';

const QUESTION_LEVELS: QuestionLevel[] = ['자모음', '단어', '문장', '이해', '문단'];
const QUESTIONS_PER_LEVEL: Record<QuestionLevel, number> = {
  자모음: 4,
  단어: 4,
  문장: 4,
  이해: 14,
  문단: 4,
};

function shuffle<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }
  return shuffled;
}

function selectQuizQuestions(): Question[] {
  return QUESTION_LEVELS.flatMap((level) => {
    const levelQuestions = questions.filter((question) => question.level === level);
    const questionCount = QUESTIONS_PER_LEVEL[level];
    if (levelQuestions.length < questionCount) {
      throw new Error(`${level} 문항이 ${questionCount}개보다 적습니다.`);
    }
    return shuffle(levelQuestions).slice(0, questionCount);
  });
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentAttempts, setCurrentAttempts] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [wrongAnswer, setWrongAnswer] = useState<string | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<AnswerFeedback>(null);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const timeoutRef = useRef<number | null>(null);

  const clearPendingTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimeout();
  }, [clearPendingTimeout]);

  const startQuiz = useCallback(() => {
    clearPendingTimeout();
    const selectedQuestions = selectQuizQuestions();
    setCurrentQuizQuestions(selectedQuestions);
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers({});
    setResults({});
    setCurrentAttempts(0);
    setSelectedOption(null);
    setWrongAnswer(null);
    setAnswerFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearPendingTimeout]);

  const goHome = useCallback(() => {
    clearPendingTimeout();
    setGameState('welcome');
    setCurrentAttempts(0);
    setSelectedOption(null);
    setWrongAnswer(null);
    setAnswerFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearPendingTimeout]);

  const moveToNext = useCallback(
    (nextIndex: number, totalCount: number) => {
      setCurrentAttempts(0);
      setSelectedOption(null);
      setWrongAnswer(null);
      setAnswerFeedback(null);

      if (nextIndex < totalCount) {
        setCurrentQuestionIndex(nextIndex);
      } else {
        setGameState('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handleAnswer = useCallback(
    (answer: string) => {
      if (answerFeedback !== null) return;

      const currentQuestion = currentQuizQuestions[currentQuestionIndex];
      if (!currentQuestion) return;

      const isCorrect = answer === currentQuestion.answer;
      setSelectedOption(answer);
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: answer }));

      if (isCorrect) {
        setResults((prev) => ({ ...prev, [currentQuestion.id]: true }));
        setScore((prev) => prev + 1);
        setAnswerFeedback('correct');
        timeoutRef.current = window.setTimeout(() => {
          moveToNext(currentQuestionIndex + 1, currentQuizQuestions.length);
        }, 650);
      } else if (currentAttempts === 0) {
        setCurrentAttempts(1);
        setWrongAnswer(answer);
        setAnswerFeedback('retry');
        timeoutRef.current = window.setTimeout(() => {
          setSelectedOption(null);
          setWrongAnswer(null);
          setAnswerFeedback(null);
        }, 1200);
      } else {
        setResults((prev) => ({ ...prev, [currentQuestion.id]: false }));
        setAnswerFeedback('incorrect');
        timeoutRef.current = window.setTimeout(() => {
          moveToNext(currentQuestionIndex + 1, currentQuizQuestions.length);
        }, 950);
      }
    },
    [answerFeedback, currentAttempts, currentQuestionIndex, currentQuizQuestions, moveToNext]
  );

  const currentQuestion = currentQuizQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink selection:bg-accent-soft selection:text-accent">
      <Header
        gameState={gameState}
        currentLevel={currentQuestion?.level}
        currentIndex={currentQuestionIndex}
        totalQuestions={currentQuizQuestions.length}
        onGoHome={goHome}
      />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {gameState === 'welcome' && (
            <WelcomeScreen key="welcome" onStart={startQuiz} />
          )}

          {gameState === 'quiz' && currentQuestion && (
            <QuizScreen
              key={currentQuestion.id}
              question={currentQuestion}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={currentQuizQuestions.length}
              onAnswer={handleAnswer}
              selectedOption={selectedOption}
              wrongAnswer={wrongAnswer}
              currentAttempts={currentAttempts}
              answerFeedback={answerFeedback}
            />
          )}

          {gameState === 'result' && (
            <ResultScreen
              key="result"
              score={score}
              total={currentQuizQuestions.length}
              quizQuestions={currentQuizQuestions}
              answers={answers}
              results={results}
              onRestart={startQuiz}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
