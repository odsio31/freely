import React, { useState, useRef } from 'react';
import { Upload, X, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useDeliverable } from '../contexts/DeliverableContext';
import { useMessaging } from '../contexts/MessagingContext';
import '../styles/deliverable.css';

/**
 * Modal de soumission de travail par le freelancer
 */
export function SubmitWorkModal({ projectId, freelancerId, freelancerName, conversationId, onClose, onSubmitted }) {
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const { submitDeliverable } = useDeliverable();
  const { addMessage } = useMessaging();

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(prev => [...prev, ...selectedFiles.map(f => ({
      id: 'temp_' + Math.random(),
      name: f.name,
      size: f.size,
      type: f.type,
      file: f
    }))]);
  };

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      setError('Please upload at least one file');
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizedMessage = message.trim() || 'Deliverable submitted with attached file(s).';

      // En production, uploader les fichiers au serveur
      // Pour cette démo, simuler l'upload
      const processedFiles = files.map(f => ({
        name: f.name,
        size: f.size,
        type: f.type,
        url: URL.createObjectURL(f.file) // Simule une URL
      }));

      // Soumettre la livraison
      const deliverable = submitDeliverable(
        projectId,
        freelancerId,
        freelancerName,
        processedFiles,
        normalizedMessage
      );

      // Ajouter un message au chat
      if (conversationId && addMessage) {
        const userType = localStorage.getItem('userType') || 'freelancer';
        addMessage(conversationId, {
          content: `📦 **Deliverable submitted**\n\n${normalizedMessage}\n\nFiles: ${files.map(f => f.name).join(', ')}`,
          sender: 'me',
          senderRole: userType,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          type: 'deliverable',
          deliverableId: deliverable.id
        });
      }

      // Callback
      if (onSubmitted) {
        onSubmitted(deliverable);
      }

      setFiles([]);
      setMessage('');
      onClose();
    } catch (err) {
      setError('Error while submitting: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content submit-work-modal">
        <div className="modal-header">
          <h2>📦 Submit project deliverable</h2>
          <button onClick={onClose} className="modal-close">
            <X />
          </button>
        </div>

        <div className="modal-body">
          {/* Message d'explication */}
          <div className="form-group">
            <label>Delivery message</label>
            <textarea
              className="form-textarea"
              placeholder="Explain what was done, how to use the project, etc..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
            />
            <small>Describe completed work and provide usage instructions</small>
          </div>

          {/* Upload de fichiers */}
          <div className="form-group">
            <label>Files to upload *</label>
            <div className="upload-area">
              <input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".zip,.pdf,.png,.jpg,.jpeg,.gif,.rar,.7z,.js,.jsx,.ts,.tsx,.py,.java,.html,.css"
                style={{ display: 'none' }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="upload-button"
              >
                <Upload className="w-5 h-5" />
                <span>Click to upload or drag and drop</span>
              </button>
              <small>ZIP, PDF, images, source code, etc.</small>
            </div>

            {/* Liste des fichiers */}
            {files.length > 0 && (
              <div className="files-list">
                <h4>Selected files ({files.length})</h4>
                {files.map(file => (
                  <div key={file.id} className="file-item">
                    <div className="file-info">
                      <span className="file-name">{file.name}</span>
                      <span className="file-size">{formatFileSize(file.size)}</span>
                    </div>
                    <button
                      onClick={() => removeFile(file.id)}
                      className="file-remove"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Messages d'erreur */}
          {error && (
            <div className="alert alert-error">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Checklist */}
          <div className="checklist">
            <h4>Before submitting</h4>
            <div className="checklist-item">
              <input
                type="checkbox"
                checked={message.trim().length > 0}
                disabled
              />
              <span>Optional note added</span>
            </div>
            <div className="checklist-item">
              <input
                type="checkbox"
                checked={files.length > 0}
                disabled
              />
              <span>File(s) uploaded</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || files.length === 0}
            className="btn btn-primary"
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                Uploading...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Submit deliverable
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubmitWorkModal;
