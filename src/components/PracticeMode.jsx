import React, { useState, useEffect } from 'react';

const TOPIC_RANGES = [
  { id: 'all', name: 'Tất cả 200 câu', ranges: [[1, 200]] },
  { id: 'state', name: 'Lý luận về Nhà nước', ranges: [[1, 32]] },
  { id: 'law_theory', name: 'Lý luận & Hệ thống pháp luật', ranges: [[33, 42], [60, 105]] },
  { id: 'violation', name: 'Vi phạm & Thực hiện pháp luật', ranges: [[43, 59], [106, 132]] },
  { id: 'constitution', name: 'Hiến pháp & Hành chính', ranges: [[133, 152]] },
  { id: 'criminal', name: 'Hình sự & Tố tụng hình sự', ranges: [[153, 179]] },
  { id: 'civil', name: 'Dân sự, Hôn nhân, Lao động & Đất đai', ranges: [[180, 200]] },
];

export default function PracticeMode({
  questions,
  bookmarks,
  onToggleBookmark,
  history,
  onSaveHistory
}) {
  const [selectedTopic, setSelectedTopic] = useState(TOPIC_RANGES[0]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null); // null, 0, 1, 2, 3

  // Load questions for the selected topic
  useEffect(() => {
    const list = [];
    selectedTopic.ranges.forEach(([start, end]) => {
      for (let i = start; i <= end; i++) {
        const q = questions.find(item => item.id === i);
        if (q) list.push(q);
      }
    });
    setFilteredQuestions(list);
    setCurrentIndex(0);
    setSelectedAnswer(null);
  }, [selectedTopic, questions]);

  const currentQuestion = filteredQuestions[currentIndex];

  // Sync selectedAnswer when current question changes
  useEffect(() => {
    if (currentQuestion) {
      const pastAttempt = history[currentQuestion.id];
      if (pastAttempt !== undefined && pastAttempt !== null) {
        // If they already answered in this session/history, show it
        setSelectedAnswer(pastAttempt.selected);
      } else {
        setSelectedAnswer(null);
      }
    }
  }, [currentIndex, currentQuestion, history]);

  if (!currentQuestion) {
    return <div className="empty-state">Không tìm thấy câu hỏi phù hợp.</div>;
  }

  const handleSelectOption = (index) => {
    if (selectedAnswer !== null) return; // Answered already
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
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const isBookmarked = bookmarks.includes(currentQuestion.id);
  const answeredState = history[currentQuestion.id];

  return (
    <div className="practice-layout">
      {/* Sidebar Topics */}
      <div className="practice-sidebar">
        <div className="glass-panel sidebar-panel">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Chủ Đề Ôn Tập</h3>
          <div className="range-list">
            {TOPIC_RANGES.map(topic => {
              // Calculate how many questions are in this topic
              let totalInTopic = 0;
              topic.ranges.forEach(([start, end]) => {
                totalInTopic += (end - start + 1);
              });

              return (
                <button
                  key={topic.id}
                  className={`range-item ${selectedTopic.id === topic.id ? 'active' : ''}`}
                  onClick={() => setSelectedTopic(topic)}
                >
                  <span>{topic.name}</span>
                  <span className="range-count">{totalInTopic}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Quiz Area */}
      <div className="quiz-container">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div className="quiz-header">
            <div className="quiz-meta">
              <span className="category-tag">{currentQuestion.category}</span>
              <span className="question-counter">
                Câu hỏi {currentIndex + 1}/{filteredQuestions.length} (Số thứ tự: {currentQuestion.id})
              </span>
            </div>
            <button
              className={`btn-bookmark ${isBookmarked ? 'bookmarked' : ''}`}
              onClick={() => onToggleBookmark(currentQuestion.id)}
              title={isBookmarked ? 'Hủy lưu câu hỏi' : 'Lưu câu hỏi'}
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
              disabled={currentIndex === filteredQuestions.length - 1}
            >
              Câu sau
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Question Grid Navigation */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.8rem', color: 'var(--text-secondary)' }}>
            Danh sách câu hỏi trong chủ đề
          </h4>
          <div className="navigation-dots">
            {filteredQuestions.map((q, idx) => {
              const attempt = history[q.id];
              let dotClass = '';
              if (idx === currentIndex) {
                dotClass = 'active';
              } else if (attempt !== undefined && attempt !== null) {
                dotClass = attempt.isCorrect ? 'answered' : 'incorrect-dot';
              }

              return (
                <button
                  key={q.id}
                  className={`dot-btn ${dotClass}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
