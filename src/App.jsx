import React, { useState, useEffect } from 'react';
import { questions } from './data/questions';
import Dashboard from './components/Dashboard';
import PracticeMode from './components/PracticeMode';
import ExamMode from './components/ExamMode';
import ReviewMode from './components/ReviewMode';
import QuestionList from './components/QuestionList';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard'); // 'dashboard', 'practice', 'exam', 'review', 'list'
  const [bookmarks, setBookmarks] = useState([]);
  const [history, setHistory] = useState({}); // { questionId: { selected: number, isCorrect: boolean } }
  const [examHistory, setExamHistory] = useState([]); // [ { score, date, correctCount, ... } ]

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const storedBookmarks = localStorage.getItem('quiz_pldc_bookmarks');
      if (storedBookmarks) setBookmarks(JSON.parse(storedBookmarks));

      const storedHistory = localStorage.getItem('quiz_pldc_history');
      if (storedHistory) setHistory(JSON.parse(storedHistory));

      const storedExamHistory = localStorage.getItem('quiz_pldc_exam_history');
      if (storedExamHistory) setExamHistory(JSON.parse(storedExamHistory));
    } catch (e) {
      console.error("Failed to load state from localStorage:", e);
    }
  }, []);

  // Sync state to localStorage when changed
  const handleToggleBookmark = (id) => {
    const nextBookmarks = bookmarks.includes(id)
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id];
    setBookmarks(nextBookmarks);
    localStorage.setItem('quiz_pldc_bookmarks', JSON.stringify(nextBookmarks));
  };

  const handleSaveHistory = (questionId, selected, isCorrect) => {
    const nextHistory = {
      ...history,
      [questionId]: { selected, isCorrect }
    };
    setHistory(nextHistory);
    localStorage.setItem('quiz_pldc_history', JSON.stringify(nextHistory));
  };

  const handleSaveExamResult = (result) => {
    const nextExamHistory = [result, ...examHistory];
    setExamHistory(nextExamHistory);
    localStorage.setItem('quiz_pldc_exam_history', JSON.stringify(nextExamHistory));
  };

  const handleClearData = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử ôn tập và câu hỏi đã lưu?")) {
      setBookmarks([]);
      setHistory({});
      setExamHistory([]);
      localStorage.removeItem('quiz_pldc_bookmarks');
      localStorage.removeItem('quiz_pldc_history');
      localStorage.removeItem('quiz_pldc_exam_history');
      alert("Đã xóa toàn bộ dữ liệu.");
      setActiveScreen('dashboard');
    }
  };

  // Stats calculation
  const totalAttempted = Object.keys(history).length;
  const correctCount = Object.values(history).filter(h => h.isCorrect).length;
  const correctRate = totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;
  const examCount = examHistory.length;
  const examAvgScore = examCount > 0
    ? parseFloat((examHistory.reduce((sum, item) => sum + item.score, 0) / examCount).toFixed(1))
    : 0;

  const stats = {
    totalAttempted,
    correctRate,
    examCount,
    examAvgScore
  };

  const bookmarkedCount = bookmarks.length;
  const incorrectCount = Object.values(history).filter(h => !h.isCorrect).length;

  return (
    <>
      {/* Navigation Header */}
      <header className="navbar">
        <div className="nav-brand" onClick={() => setActiveScreen('dashboard')}>
          <span className="nav-logo">QuizPLDC</span>
          <span className="nav-badge">200 Câu hỏi</span>
        </div>
        <nav className="nav-menu">
          <button
            className={`nav-btn ${activeScreen === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveScreen('dashboard')}
          >
            Trang chủ
          </button>
          <button
            className={`nav-btn ${activeScreen === 'practice' ? 'active' : ''}`}
            onClick={() => setActiveScreen('practice')}
          >
            Luyện tập
          </button>
          <button
            className={`nav-btn ${activeScreen === 'exam' ? 'active' : ''}`}
            onClick={() => setActiveScreen('exam')}
          >
            Thi thử
          </button>
          <button
            className={`nav-btn ${activeScreen === 'review' ? 'active' : ''}`}
            onClick={() => setActiveScreen('review')}
          >
            Ôn câu sai/đã lưu
          </button>
          <button
            className={`nav-btn ${activeScreen === 'list' ? 'active' : ''}`}
            onClick={() => setActiveScreen('list')}
          >
            Tra cứu câu hỏi
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {activeScreen === 'dashboard' && (
          <Dashboard
            stats={stats}
            onSelectMode={setActiveScreen}
            bookmarkedCount={bookmarkedCount}
            incorrectCount={incorrectCount}
          />
        )}
        {activeScreen === 'practice' && (
          <PracticeMode
            questions={questions}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            history={history}
            onSaveHistory={handleSaveHistory}
          />
        )}
        {activeScreen === 'exam' && (
          <ExamMode
            questions={questions}
            onSaveExamResult={handleSaveExamResult}
            onBackToDashboard={() => setActiveScreen('dashboard')}
          />
        )}
        {activeScreen === 'review' && (
          <ReviewMode
            questions={questions}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            history={history}
            onSaveHistory={handleSaveHistory}
          />
        )}
        {activeScreen === 'list' && (
          <QuestionList
            questions={questions}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          <span>© 2026 <strong>QuizPLDC</strong></span>
          <span>•</span>
          <span>Hệ thống ôn luyện Pháp luật đại cương</span>
          <span>•</span>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); handleClearData(); }} style={{ color: 'var(--error)' }}>
            Xóa lịch sử học tập
          </a>
        </p>
      </footer>
    </>
  );
}
