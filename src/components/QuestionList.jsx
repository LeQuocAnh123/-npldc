import React, { useState, useMemo } from 'react';

export default function QuestionList({ questions, bookmarks, onToggleBookmark }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(null); // id of expanded question

  // Extract unique categories for filter dropdown
  const categories = useMemo(() => {
    const cats = new Set(questions.map(q => q.category));
    return ['all', ...Array.from(cats)];
  }, [questions]);

  // Filter questions based on search and category
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch =
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.options.some(opt => opt.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [questions, searchQuery, selectedCategory]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="list-layout">
      {/* Search and Filters Panel */}
      <div className="glass-panel filters-panel">
        <div className="search-input-wrapper">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Tìm kiếm câu hỏi hoặc nội dung đáp án..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <select
          className="select-filter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">Tất cả chủ đề</option>
          {categories.filter(cat => cat !== 'all').map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Questions Count Indicator */}
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', padding: '0 0.5rem' }}>
        <span>Tìm thấy <strong>{filteredQuestions.length}</strong> câu hỏi</span>
        <span>Ấn vào câu hỏi để xem đáp án chi tiết</span>
      </div>

      {/* Accordion Questions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredQuestions.length === 0 ? (
          <div className="glass-panel empty-state">
            <div className="empty-state-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/>
              </svg>
            </div>
            <h3>Không tìm thấy câu hỏi nào!</h3>
            <p>Hãy thử thay đổi từ khóa tìm kiếm hoặc chọn bộ lọc chủ đề khác.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isExpanded = expandedId === q.id;
            const isBookmarked = bookmarks.includes(q.id);

            return (
              <div
                key={q.id}
                className="glass-panel"
                style={{
                  padding: '1.25rem 1.5rem',
                  transition: 'all 0.2s ease',
                  borderLeft: isExpanded ? '4px solid var(--primary)' : '1px solid var(--panel-border)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    cursor: 'pointer'
                  }}
                  onClick={() => toggleExpand(q.id)}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--primary)', fontSize: '1rem' }}>
                        Câu {q.id}
                      </span>
                      <span className="category-tag" style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem' }}>
                        {q.category}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 600,
                        color: isExpanded ? 'var(--text-primary)' : 'var(--text-secondary)',
                        lineHeight: 1.4,
                        marginTop: '0.25rem',
                        transition: 'color 0.2s'
                      }}
                    >
                      {q.question}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={(e) => e.stopPropagation()}>
                    <button
                      className={`btn-bookmark ${isBookmarked ? 'bookmarked' : ''}`}
                      onClick={() => onToggleBookmark(q.id)}
                      style={{ padding: '0.25rem' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    </button>
                    <button
                      className="btn-bookmark"
                      onClick={() => toggleExpand(q.id)}
                      style={{ transform: isExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', padding: '0.25rem' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ marginTop: '1.25rem', animation: 'slideUp 0.2s ease-out' }}>
                    <div className="options-list" style={{ marginBottom: '1.25rem' }}>
                      {q.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === q.answer;
                        return (
                          <div
                            key={oIdx}
                            className={`option-btn ${isCorrect ? 'correct' : ''}`}
                            style={{ cursor: 'default' }}
                          >
                            <span className="option-indicator">
                              {isCorrect ? (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12"/>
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

                    <div className="explanation-panel">
                      <div className="explanation-title" style={{ color: '#a78bfa' }}>Gợi ý giải thích</div>
                      <div className="explanation-content">
                        {q.explanation || 'Chưa cập nhật chi tiết giải thích cho câu hỏi này.'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
