import React, { useRef, useState } from 'react';
import { Download, CheckCircle, X, AlertCircle, FileText, Code, Image as ImageIcon, Archive } from 'lucide-react';
import { useDeliverable } from '../contexts/DeliverableContext';
import { useMessaging } from '../contexts/MessagingContext';
import '../styles/deliverable.css';

/**
 * Composant pour le client de réviser et accepter/rejeter la livraison
 */
export function ReviewDeliverable({ deliverable, deliverableId, conversationId, onReviewed, viewerRole }) {
  const [feedback, setFeedback] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const actionLockRef = useRef(false);
  const { getDeliverable, acceptDeliverable, rejectDeliverable } = useDeliverable();
  const { addMessage } = useMessaging();
  const resolvedViewerRole = viewerRole || localStorage.getItem('userType') || 'client';
  const canReview = resolvedViewerRole === 'client';

  // Si on passe le deliverable directement, l'utiliser
  // Sinon, chercher par ID
  const finalDeliverable = deliverable || (deliverableId ? getDeliverable(deliverableId) : null);

  if (!finalDeliverable) {
    return <div className="alert alert-error">Deliverable not found</div>;
  }

  // Alias pour compatibilité avec le reste du code
  const finalData = finalDeliverable;

  const getFileIcon = (type) => {
    if (type.includes('zip') || type.includes('rar') || type.includes('7z')) {
      return <Archive className="w-4 h-4" />;
    }
    if (type.includes('image')) {
      return <ImageIcon className="w-4 h-4" />;
    }
    if (type.includes('pdf')) {
      return <FileText className="w-4 h-4" />;
    }
    if (type.includes('code') || type.includes('text')) {
      return <Code className="w-4 h-4" />;
    }
    return <FileText className="w-4 h-4" />;
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleAccept = async () => {
    if (actionLockRef.current) {
      return;
    }

    if (!feedback.trim()) {
      setError('Please add a comment');
      return;
    }

    actionLockRef.current = true;
    setIsProcessing(true);
    try {
      acceptDeliverable(finalDeliverable.id, feedback, true);

      // Ajouter message au chat
      if (conversationId && addMessage) {
        addMessage(conversationId, {
          content: `✅ **Deliverable accepted**\n\nComment: ${feedback}`,
          sender: 'me',
          senderRole: resolvedViewerRole,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          type: 'status'
        });
      }

      if (onReviewed) {
        onReviewed(true);
      }

      setFeedback('');
    } catch (err) {
      setError('Error while accepting: ' + err.message);
    } finally {
      actionLockRef.current = false;
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (actionLockRef.current) {
      return;
    }

    if (!feedback.trim()) {
      setError('Please provide feedback for revision');
      return;
    }

    actionLockRef.current = true;
    setIsProcessing(true);
    try {
      rejectDeliverable(finalDeliverable.id, feedback);

      // Ajouter message au chat
      if (conversationId && addMessage) {
        addMessage(conversationId, {
          content: `🔄 **Revision requested**\n\nPlease fix: ${feedback}`,
          sender: 'me',
          senderRole: resolvedViewerRole,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          type: 'status'
        });
      }

      if (onReviewed) {
        onReviewed(false);
      }

      setFeedback('');
    } catch (err) {
      setError('Error while rejecting: ' + err.message);
    } finally {
      actionLockRef.current = false;
      setIsProcessing(false);
    }
  };

  const handleDownloadFile = (file) => {
    if (!file?.url) {
      setError('This file is not available for download. Ask the freelancer to re-upload it.');
      return;
    }

    try {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.name || 'deliverable-file';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      setError('Download failed. Please try again.');
    }
  };

  const statusColor = {
    pending: 'status-pending',
    accepted: 'status-accepted',
    revision: 'status-revision',
    rejected: 'status-rejected'
  };

  return (
    <div className="review-deliverable">
      {/* Header */}
      <div className="review-header">
        <h3>📦 Project Deliverable</h3>
        <span className={`status-badge ${statusColor[finalData.status]}`}>
          {finalData.status === 'pending' && 'Pending review'}
          {finalData.status === 'accepted' && 'Accepted'}
          {finalData.status === 'revision' && 'Revision requested'}
          {finalData.status === 'rejected' && 'Rejected'}
        </span>
      </div>

      {/* Info livraison */}
      <div className="deliverable-info">
        <div className="info-item">
          <span className="label">From:</span>
          <span className="value">{finalData.freelancerName}</span>
        </div>
        <div className="info-item">
          <span className="label">Date:</span>
          <span className="value">{formatDate(finalData.timestamp || finalData.submittedAt)}</span>
        </div>
      </div>

      {/* Message du freelancer */}
      <div className="message-section">
        <h4>Freelancer message</h4>
        <div className="message-box">
          {finalData.message}
        </div>
      </div>

      {/* Fichiers */}
      <div className="files-section">
        <h4>Delivered files ({finalData.files?.length || 0})</h4>
        <div className="files-grid">
          {finalData.files?.map(file => (
            <div key={file.id} className="file-card">
              <div className="file-icon">
                {getFileIcon(file.type)}
              </div>
              <div className="file-details">
                <p className="file-name">{file.name}</p>
                <p className="file-size">{typeof file.size === 'number' ? (file.size / 1024 / 1024).toFixed(2) : file.size} MB</p>
              </div>
              <button
                type="button"
                className="file-download"
                title={`Download ${file.name}`}
                onClick={() => handleDownloadFile(file)}
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      {finalData.timeline && finalData.timeline.length > 0 && (
        <div className="timeline-section">
          <h4>History</h4>
          <div className="timeline">
            {finalData.timeline.map((event, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <p className="timeline-action">{event.action || event.message}</p>
                  <p className="timeline-time">{formatDate(event.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Revision - shown only when pending */}
      {finalData.status === 'pending' && canReview && (
        <div className="revision-section">
          <h4>Your review</h4>
          <textarea
            className="feedback-textarea"
            placeholder="Do you accept this deliverable? Or do you have comments/corrections to request?"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={4}
          />

          {error && (
            <div className="alert alert-error">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="revision-buttons">
            <button
              type="button"
              onClick={handleReject}
              disabled={isProcessing || !feedback.trim()}
              className="btn btn-warning"
            >
              <X className="w-4 h-4" />
              Request revision
            </button>
            <button
              type="button"
              onClick={handleAccept}
              disabled={isProcessing || !feedback.trim()}
              className="btn btn-success"
            >
              <CheckCircle className="w-4 h-4" />
              Accept and release payment
            </button>
          </div>
        </div>
      )}

      {finalData.status === 'pending' && !canReview && (
        <div className="review-result pending">
          <div className="review-status">
            <AlertCircle className="w-6 h-6 text-orange-500" />
            <h4>Awaiting client review</h4>
            <p>The client can accept this deliverable or request revisions.</p>
          </div>
        </div>
      )}

      {/* Display if already reviewed */}
      {finalData.status !== 'pending' && (
        <div className={`review-result ${finalData.status}`}>
          <div className="review-status">
            {finalData.status === 'accepted' && (
              <>
                <CheckCircle className="w-6 h-6 text-green-500" />
                <h4>Deliverable accepted ✅</h4>
                <p>Payment has been released to the freelancer</p>
              </>
            )}
            {finalData.status === 'revision' && (
              <>
                <AlertCircle className="w-6 h-6 text-orange-500" />
                <h4>Revision requested</h4>
                <p>Waiting for freelancer response</p>
              </>
            )}
          </div>
          {finalData.clientFeedback && (
            <div className="review-feedback">
              <strong>Your comment:</strong>
              <p>{finalData.clientFeedback}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ReviewDeliverable;
