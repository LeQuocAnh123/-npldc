import React, { useState, useEffect } from 'react';

export default function ReviewMode({
  questions,
  bookmarks,
  onToggleBookmark,
  history,
  onSaveHistory
}) {
  const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks' or 'incorrect'
  const [reviewQuestions, setReviewQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // Sync questions list based on activeTab
  useEffect(() => {
    let list = [];
    if (activeTab === 'bookmarks') {
      list = questions.filter(q => bookmarks.includes(q.id));
    } else {
      // Find questions in history where isCorrect is false
      list = questions.filter(q => {
        const attempt = history[q.id];
        return attempt && !attempt.isCorrect;
      });
    }
    setReviewQuestions(list);
    setCurrentIndex(0);
    setSelectedAnswer(null);
  }, [activeTab, bookmarks, history, questions]);

  const currentQuestion = reviewQuestions[currentIndex];

  // Sync selected answer state
  useEffect(() => {
    if (currentQuestion) {
      const attempt = history[currentQuestion.id];
      // In review mode, we let them try again. So if they click a tab or navigate to a new question,
      // we reset their input so they can practice again, but we still track bookmarks.
      // Wait, let's reset answer to null so they can retry, OR show their previous wrong answer.
      // Let's reset it so they can practice it again to see if they got it right this time! That's better.
      setSelectedAnswer(null);
    }
  }, [currentIndex, currentQuestion]);

  const handleSelectOption = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const isCorrect = index === currentQuestion.answer;
    onSaveHistory(currentQuestion.id, index, isCorrect);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < reviewQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const isBookmarked = currentQuestion ? bookmarks.includes(currentQuestion.id) : false;

  return (
    <div className="list-layout">
      {/* Tab Select Header */}
      <div className="glass-panel" style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem' }}>
        <button
          className={`btn ${activeTab === 'bookmarks' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('bookmarks')}
          style={{ flex: 1, padding: '0.6rem 1rem' }}
        >
          Câu đã lưu ({bookmarks.length})
        </button>
        <button
          className={`btn ${activeTab === 'incorrect' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('incorrect')}
          style={{ flex: 1, padding: '0.6rem 1rem' }}
        >
          Câu làm sai ({questions.filter(q => history[q.id] && !history[q.id].isCorrect).length})
        </button>
      </div>

      {reviewQuestions.length === 0 ? (
        <div className="glass-panel empty-state">
          <div className="empty-state-icon">
            {activeTab === 'bookmarks' ? (
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ) : (
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="m9 11.5 2 2 4-4"/>
              </svg>
            )}
          </div>
          <h3>
            {activeTab === 'bookmarks'
              ? 'Không có câu hỏi đã lưu nào!'
              : 'Tuyệt vời! Bạn không có câu sai nào.'}
          </h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            {activeTab === 'bookmarks'
              ? 'Trong lúc luyện tập, hãy ấn nút ngôi sao ở góc để lưu lại những câu cần chú ý.'
              : 'Hãy tiếp tục làm các bài thi thử hoặc luyện tập tự do để kiểm tra năng lực.'}
          </p>
        </div>
      ) : (
        <div className="quiz-container">
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="quiz-header">
              <div className="quiz-meta">
                <span className="category-tag">{currentQuestion.category}</span>
                <span className="question-counter">
                  Câu {currentIndex + 1}/{reviewQuestions.length} (Số thứ tự: {currentQuestion.id})
                </span>
              </div>
              <button
                className={`btn-bookmark ${isBookmarked ? 'bookmarked' : ''}`}
                onClick={() => onToggleBookmark(currentQuestion.id)}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </button>
            </div>

            <div className="quiz-body">
              <h3 className="question-text">{currentQuestion.question}</h3>
              
              <div className="options-list">
                {currentQuestion.options.map((option, idx) => {
                  let optionClass = '';
                  if (selectedAnswer !== null) {
                    if (idx === currentQuestion.answer) {
                      optionClass = 'correct';
                    } else if (idx === selectedAnswer) {
                      optionClass = 'incorrect';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      className={`option-btn ${optionClass}`}
                      onClick={() => handleSelectOption(idx)}
                      disabled={selectedAnswer !== null}
                    >
                      <span className="option-indicator">
                        {selectedAnswer !== null && idx === currentQuestion.answer ? (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        ) : selectedAnswer !== null && idx === selectedAnswer ? (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        ) : (
                          String.fromCharCode(65 + idx)
                        )}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="explanation-panel">
                  <div className="explanation-title">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    Gợi ý giải thích
                  </div>
                  <div className="explanation-content">
                    {currentQuestion.explanation || 'Chưa cập nhật chi tiết giải thích cho câu hỏi này.'}
                  </div>
                </div>
              )}
            </div>

            <div className="quiz-footer">
              <button
                className="btn btn-secondary"
                onClick={handlePrev}
                disabled={currentIndex === 0}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
                Câu trước
              </button>
              <button
                className="btn btn-primary"
                onClick={handleNext}
                disabled={currentIndex === reviewQuestions.length - 1}
              >
                Câu sau
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <div className="navigation-dots">
              {reviewQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  className={`dot-btn ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {q.id}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
