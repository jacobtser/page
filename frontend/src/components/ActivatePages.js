import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ActivePages({ user }) {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPages = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/pages/');
        setPages(response.data);
        setError('');
      } catch (err) {
        console.error('Error fetching pages:', err);
        setError('Failed to load pages. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchPages();
    
    // Set up polling every 10 seconds
    const interval = setInterval(fetchPages, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const handleAcknowledge = async (pageId) => {
    try {
      await axios.post(`/pages/${pageId}/acknowledge/`);
      setPages(pages.map(page => 
        page.id === pageId ? { ...page, is_acknowledged: true } : page
      ));
    } catch (err) {
      console.error('Error acknowledging page:', err);
    }
  };

  if (loading) return <div>Loading pages...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="active-pages">
      <h2>Active Pages</h2>
      {pages.length === 0 ? (
        <p>No active pages at the moment.</p>
      ) : (
        <ul>
          {pages.map(page => (
            <li 
              key={page.id} 
              className={`priority-${page.priority} ${page.is_acknowledged ? 'acknowledged' : ''}`}
            >
              <div className="page-header">
                <strong>
                  {page.sender.first_name} {page.sender.last_name}
                  <span className="department">({page.recipient.department.name})</span>
                </strong>
                <span className="priority-badge">{page.get_priority_display}</span>
                <span className="time">{new Date(page.created_at).toLocaleTimeString()}</span>
              </div>
              <div className="message">{page.message}</div>
              {!page.is_acknowledged && user.id === page.recipient.user.id && (
                <button 
                  onClick={() => handleAcknowledge(page.id)}
                  className="acknowledge-button"
                >
                  Acknowledge
                </button>
              )}
              {page.is_acknowledged && (
                <div className="acknowledged-label">Acknowledged</div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActivePages;