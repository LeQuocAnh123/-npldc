import React, { useState, useEffect, useRef } from 'react';

export default function ExamMode({ questions, onSaveExamResult, onBackToDashboard }) {
  const [examStarted, setExamStarted] = useState(false);
  const [examQuestions, setExamQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionId: selectedIndex }
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  const timerRef = useRef(null);

  // Initialize/Start Exam
  const startExam = () => {
    // Pick 30 random questions from 200
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 30);
    setExamQuestions(selected);
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeft(30 * 60);
    setExamSubmitted(false);
    setResults(null);
    setExamStarted(true);
  };

  // Timer Countdown
  useEffect(() => {
    if (examStarted && !examSubmitted && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            submitExam(true); // Auto-submit when timer hits 0
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examStarted, examSubmitted, timeLeft]);

  // Submit Exam
  const submitExam = (auto = false) => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    if (!auto) {
      const confirmSubmit = window.confirm("Bạn có chắc chắn muốn nộp bài thi không?");
      if (!confirmSubmit) return;
    }

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    examQuestions.forEach(q => {
      const selected = answers[q.id];
      if (selected === undefined || selected === null) {
        unansweredCount++;
      } else if (selected === q.answer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    });

    const score = parseFloat(((correctCount / 30) * 10).toFixed(1));
    const timeSpentSeconds = 30 * 60 - timeLeft;
    
    const examResult = {
      score,
      correctCount,
      incorrectCount,
      unansweredCount,
      timeSpentSeconds,
      date: new Date().toLocaleDateString('vi-VN')
    };

    setResults(examResult);
    setExamSubmitted(true);
    onSaveExamResult(examResult);
  };

  const handleSelectOption = (questionId, index) => {
    if (examSubmitted) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: index
    }));
  };

  // Format Time (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper for performance rating
  const getRating = (score) => {
    if (score >= 9) return { label: 'Xuất sắc', class: 'pass' };
    if (score >= 8) return { label: 'Giỏi', class: 'pass' };
    if (score >= 6.5) return { label: 'Khá', class: 'pass' };
    if (score >= 5) return { label: 'Trung bình', class: 'pass' };
    return { label: 'Yếu', class: 'fail' };
  };

  // Pre-exam Start screen
  if (!examStarted) {
    return (
      <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '2rem auto' }}>
        <div style={{ color: '#22d3ee', marginBottom: '1.5rem' }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Thi Thử Pháp Luật Đại Cương</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Đề thi mô phỏng thực tế gồm **30 câu hỏi** trắc nghiệm được rút ngẫu nhiên từ ngân hàng 200 câu hỏi. Bạn có **30 phút** để hoàn thành bài thi. Hệ thống sẽ tự động chấm điểm và đánh giá kết quả sau khi nộp bài.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn btn-secondary" onClick={onBackToDashboard}>
            Quay lại trang chủ
          </button>
          <button className="btn btn-primary" onClick={startExam}>
            Bắt đầu thi ngay
          </button>
        </div>
      </div>
    );
  }

  // Post-exam Results Review
  if (examSubmitted && results) {
    const rating = getRating(results.score);
    return (
      <div className="exam-layout">
        <div className="glass-panel result-header-panel">
          <div className={`result-score-ring ${rating.class}`}>
            <span className="score-num">{results.score}</span>
            <span className="score-lbl">Điểm số</span>
          </div>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>
              Xếp loại: <span style={{ color: rating.class === 'pass' ? 'var(--success)' : 'var(--error)' }}>{rating.label}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Hoàn thành vào ngày {results.date}</p>
          </div>

          <div className="result-stats-row">
            <div className="result-stat-col">
              <div className="result-stat-val" style={{ color: 'var(--success)' }}>{results.correctCount}</div>
              <div className="result-stat-lbl">Đúng</div>
            </div>
            <div className="result-stat-col">
              <div className="result-stat-val" style={{ color: 'var(--error)' }}>{results.incorrectCount}</div>
              <div className="result-stat-lbl">Sai</div>
            </div>
            <div className="result-stat-col">
              <div className="result-stat-val" style={{ color: 'var(--text-muted)' }}>{results.unansweredCount}</div>
              <div className="result-stat-lbl">Chưa trả lời</div>
            </div>
            <div className="result-stat-col">
              <div className="result-stat-val">
                {Math.floor(results.timeSpentSeconds / 60)}m {results.timeSpentSeconds % 60}s
              </div>
              <div className="result-stat-lbl">Thời gian làm bài</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button className="btn btn-secondary" onClick={onBackToDashboard}>
              Quay lại trang chủ
            </button>
            <button className="btn btn-primary" onClick={startExam}>
              Thi đề khác
            </button>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>Xem lại chi tiết bài làm</h3>

        <div className="result-review-list">
          {examQuestions.map((q, idx) => {
            const userChoice = answers[q.id];
            const isCorrect = userChoice === q.answer;
            const statusLabel = userChoice === undefined ? 'Chưa trả lời' : isCorrect ? 'Chính xác' : 'Sai';
            const statusClass = userChoice === undefined ? 'unanswered' : isCorrect ? 'correct' : 'incorrect';

            return (
              <div key={q.id} className="glass-panel review-item">
                <div className="review-question-header">
                  <span className="question-counter">Câu {idx + 1} (Số thứ tự: {q.id})</span>
                  <span className={`review-status-badge ${statusClass}`}>{statusLabel}</span>
                </div>
                
                <h4 className="question-text" style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>{q.question}</h4>

                <div className="options-list">
                  {q.options.map((opt, oIdx) => {
                    let optClass = '';
                    if (oIdx === q.answer) {
                      optClass = 'correct';
                    } else if (oIdx === userChoice) {
                      optClass = 'incorrect';
                    }

                    return (
                      <div key={oIdx} className={`option-btn ${optClass}`} style={{ cursor: 'default' }}>
                        <span className="option-indicator">
                          {oIdx === q.answer ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          ) : oIdx === userChoice ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                            </svg>
                          ) : (
                            String.fromCharCode(65 + oIdx)
                          )}
                        </span>
                        <span>{opt}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="explanation-panel" style={{ marginTop: '1.25rem' }}>
                  <div className="explanation-title" style={{ color: '#a78bfa' }}>Gợi ý giải thích</div>
                  <div className="explanation-content">{q.explanation || 'Chưa cập nhật chi tiết giải thích cho câu hỏi này.'}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Exam screen
  const currentQuestion = examQuestions[currentIndex];
  if (!currentQuestion) return null;

  return (
    <div className="exam-layout">
      <div className="exam-sticky-bar">
        <span className="question-counter" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
          Bài thi thử (Câu {currentIndex + 1}/30)
        </span>
        <div className={`timer-box ${timeLeft < 5 * 60 ? 'warning' : ''}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span>{formatTime(timeLeft)}</span>
        </div>
        <button className="btn btn-success" onClick={() => submitExam(false)}>
          Nộp bài
        </button>
      </div>

      <div className="exam-grid-layout">
        {/* Main Quiz Area */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div className="quiz-header">
            <span className="category-tag">{currentQuestion.category}</span>
            <span className="question-counter">Số thứ tự câu hỏi: {currentQuestion.id}</span>
          </div>

          <div className="quiz-body">
            <h3 className="question-text">{currentQuestion.question}</h3>
            
            <div className="options-list">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    className={`option-btn ${isSelected ? 'correct' : ''}`}
                    onClick={() => handleSelectOption(currentQuestion.id, idx)}
                  >
                    <span className="option-indicator" style={{ borderColor: isSelected ? 'var(--success)' : 'var(--text-muted)' }}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="quiz-footer">
            <button
              className="btn btn-secondary"
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"/>
              </svg>
              Câu trước
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setCurrentIndex(prev => Math.min(29, prev + 1))}
              disabled={currentIndex === 29}
            >
              Câu sau
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Grid (Sidebar) */}
        <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Danh sách câu hỏi
          </h4>
          <div className="exam-nav-grid">
            {examQuestions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isActive = idx === currentIndex;

              return (
                <button
                  key={q.id}
                  className={`exam-nav-btn ${isActive ? 'active' : ''} ${isAnswered ? 'filled' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '12px', height: '12px', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid var(--secondary)', borderRadius: '3px' }}></span>
              <span>Đã trả lời</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '12px', height: '12px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--panel-border)', borderRadius: '3px' }}></span>
              <span>Chưa trả lời</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
