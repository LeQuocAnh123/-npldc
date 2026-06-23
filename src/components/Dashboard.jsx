import React from 'react';

export default function Dashboard({ stats, onSelectMode, bookmarkedCount, incorrectCount }) {
  const { totalAttempted, correctRate, examCount, examAvgScore } = stats;

  return (
    <div className="dashboard-grid">
      <div className="glass-panel hero-panel dashboard-hero animate-fade-in">
        <h2 className="hero-title">Ôn Thi Pháp Luật Đại Cương</h2>
        <p className="hero-subtitle">
          Trải nghiệm học tập và ôn tập thông minh với bộ ngân hàng câu hỏi chuẩn gồm <strong>200 câu hỏi trắc nghiệm</strong>. Theo dõi tiến độ học tập, kiểm tra ngẫu nhiên và nâng cao kết quả thi thử của bạn ngay hôm nay!
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => onSelectMode('practice')}>
            Bắt đầu luyện tập
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button className="btn btn-secondary" onClick={() => onSelectMode('list')}>
            Tra cứu câu hỏi
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="glass-panel stats-card">
        <div className="stats-icon-wrapper purple">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>
            <path d="M6 6h10M6 10h10"/>
          </svg>
        </div>
        <div className="stats-info">
          <span className="stats-value">{totalAttempted}/200</span>
          <span className="stats-label">Số câu đã luyện tập</span>
        </div>
      </div>

      <div className="glass-panel stats-card">
        <div className="stats-icon-wrapper green">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div className="stats-info">
          <span className="stats-value">{correctRate}%</span>
          <span className="stats-label">Tỷ lệ trả lời chính xác</span>
        </div>
      </div>

      <div className="glass-panel stats-card">
        <div className="stats-icon-wrapper blue">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"/>
          </svg>
        </div>
        <div className="stats-info">
          <span className="stats-value">{examAvgScore > 0 ? `${examAvgScore}/10` : 'N/A'}</span>
          <span className="stats-label">Điểm thi thử trung bình ({examCount} lượt)</span>
        </div>
      </div>

      {/* Modes Grid */}
      <div className="modes-container">
        <h3 className="section-header">Các Chế Độ Ôn Tập</h3>
        <div className="modes-grid">
          
          <div className="glass-panel mode-card practice" onClick={() => onSelectMode('practice')}>
            <div className="mode-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
            </div>
            <h4 className="mode-name">Luyện Tập Tự Do</h4>
            <p className="mode-desc">Luyện tập theo từng nhóm câu hỏi phân loại. Hiển thị đáp án chính xác và lời giải thích chi tiết ngay lập tức.</p>
            <div className="mode-footer">
              Luyện tập ngay
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <div className="glass-panel mode-card exam" onClick={() => onSelectMode('exam')}>
            <div className="mode-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h4 className="mode-name">Thi Thử Khách Quan</h4>
            <p className="mode-desc">Làm đề thi thử ngẫu nhiên 30 câu trong 30 phút. Trải nghiệm áp lực thời gian thực tế và nhận đánh giá xếp loại cuối bài.</p>
            <div className="mode-footer">
              Vào thi thử
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <div className="glass-panel mode-card review" onClick={() => onSelectMode('review')}>
            <div className="mode-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h4 className="mode-name">Ôn Câu Sai / Đã Lưu</h4>
            <p className="mode-desc">
              Tập trung ôn luyện lại những câu hỏi bạn đã làm sai ({incorrectCount} câu) hoặc đã chủ động đánh dấu lưu lại ({bookmarkedCount} câu).
            </p>
            <div className="mode-footer">
              Xem danh sách
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

          <div className="glass-panel mode-card all" onClick={() => onSelectMode('list')}>
            <div className="mode-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12h18M3 6h18M3 18h18"/>
              </svg>
            </div>
            <h4 className="mode-name">Tra Cứu 200 Câu</h4>
            <p className="mode-desc">Duyệt qua danh sách toàn bộ 200 câu hỏi. Tìm kiếm theo từ khóa hoặc lọc theo từng phân môn pháp luật vô cùng tiện lợi.</p>
            <div className="mode-footer">
              Tra cứu nhanh
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
