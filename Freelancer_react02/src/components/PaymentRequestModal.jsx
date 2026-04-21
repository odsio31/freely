import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle, AlertCircle } from 'lucide-react';
import '../styles/deliverable.css';

/**
 * Modal de demande de paiement par virement CCP
 * Utilisé dans le chat pour demander un paiement et uploader le reçu
 */
export function PaymentRequestModal({ 
  conversationId, 
  conversationName,
  onClose, 
  onSubmitted,
  isPaymentUpload = false 
}) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [receiptPreview, setReceiptPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const submitLockRef = useRef(false);

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });

  const handleReceiptChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type (image or PDF)
      const isImage = selectedFile.type.startsWith('image');
      const isPdf = selectedFile.type === 'application/pdf';

      if (!isImage && !isPdf) {
        setError('Please upload an image or PDF receipt');
        return;
      }

      setReceipt({
        name: selectedFile.name,
        size: selectedFile.size,
        type: selectedFile.type,
        file: selectedFile
      });

      // Create preview only for images
      if (isImage) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setReceiptPreview(reader.result);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setReceiptPreview(null);
      }
      setError(null);
    }
  };

  const removeReceipt = () => {
    setReceipt(null);
    setReceiptPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  const handleSubmit = async () => {
    if (submitLockRef.current) {
      return;
    }

    if (isPaymentUpload) {
      // Mode upload de reçu - validation du reçu
      if (!receipt) {
        setError('Please upload the receipt image');
        return;
      }
    } else {
      // Validation commune pour la demande de paiement
      if (!amount || parseFloat(amount) <= 0) {
        setError('Please enter a valid amount');
        return;
      }

      if (!description.trim()) {
        setError('Please describe the transaction');
        return;
      }
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    try {
      if (isPaymentUpload) {
        const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
        const userId = userProfile.id || localStorage.getItem('userId') || 'user_' + Date.now();
        const userName = userProfile.name || localStorage.getItem('userName') || 'User';
        const userType = localStorage.getItem('userType') || userProfile.role || 'client';

        const receiptDataUrl = await readFileAsDataUrl(receipt.file);
        const normalizedAmount = parseFloat(amount) || 0;
        const normalizedDescription = description.trim() || 'CCP transfer receipt uploaded';

        const paymentReceipt = {
          id: 'receipt_' + Date.now(),
          conversationId,
          conversationName,
          userId,
          userName,
          userType,
          amount: normalizedAmount,
          currency: 'DZD',
          description: normalizedDescription,
          receiptImage: receiptDataUrl,
          receiptFileName: receipt.name,
          receiptFileType: receipt.type,
          status: 'Pending Review',
          uploadedDate: new Date().toISOString().split('T')[0],
          type: 'CCP_TRANSFER'
        };

        // Save receipt for admin review
        const existingPayments = JSON.parse(localStorage.getItem('pendingPayments') || '[]');
        existingPayments.push(paymentReceipt);
        localStorage.setItem('pendingPayments', JSON.stringify(existingPayments));

        if (onSubmitted) {
          onSubmitted({
            type: 'payment_receipt',
            amount: normalizedAmount,
            description: normalizedDescription,
            receipt: receipt.name
          });
        }

        setReceipt(null);
        setReceiptPreview(null);
        setAmount('');
        setDescription('');
        onClose();
      } else {
        // Créer une demande de paiement
        const paymentRequest = {
          id: 'payment_' + Date.now(),
          conversationId,
          conversationName,
          amount: parseFloat(amount),
          currency: 'DZD',
          description: description,
          requestedDate: new Date().toISOString().split('T')[0],
          status: 'Pending',
          type: 'CCP_TRANSFER',
          ccpNumber: '12345678 Key 23',
          beneficiary: 'Freely Platform'
        };

        // Save payment request
        const existingRequests = JSON.parse(localStorage.getItem('paymentRequests') || '[]');
        existingRequests.push(paymentRequest);
        localStorage.setItem('paymentRequests', JSON.stringify(existingRequests));

        if (onSubmitted) {
          onSubmitted({
            type: 'payment_request',
            amount: amount,
            description: description
          });
        }

        setAmount('');
        setDescription('');
        onClose();
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content submit-work-modal">
        <div className="modal-header">
          <h2>
            {isPaymentUpload ? '💳 Upload CCP Transfer Receipt' : '💰 Request Payment'}
          </h2>
          <button onClick={onClose} className="modal-close">
            <X />
          </button>
        </div>

        <div className="modal-body">
          {!isPaymentUpload && (
            <>
              {/* CCP Info Box */}
              <div style={{
                marginBottom: '20px',
                padding: '15px',
                backgroundColor: '#ecfdf5',
                borderLeft: '4px solid #059669',
                borderRadius: '4px'
              }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#047857', fontSize: '14px', fontWeight: 'bold' }}>
                  CCP Account Information
                </h4>
                <p style={{ margin: '5px 0', color: '#065f46', fontSize: '13px' }}>
                  <strong>CCP Number:</strong> 12345678 Key 23
                </p>
                <p style={{ margin: '5px 0', color: '#065f46', fontSize: '13px' }}>
                  <strong>Beneficiary:</strong> Freely Platform
                </p>
              </div>
            </>
          )}

          {/* Amount - demandé pour les deux modes */}
          <div className="form-group">
            <label>Amount (DZD) *</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="number"
                className="form-input"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError(null);
                }}
                style={{ flex: 1 }}
              />
              <span style={{ fontSize: '16px', color: '#666', minWidth: '40px' }}>DZD</span>
            </div>
          </div>

          {/* Description / Reference */}
          <div className="form-group">
            <label>{isPaymentUpload ? 'Transaction Reference *' : 'Payment Reference *'}</label>
            <textarea
              className="form-textarea"
              placeholder={
                isPaymentUpload
                  ? 'Describe the transaction (Project details, reference number, etc.)'
                  : 'Describe what this payment is for (Project name, service, etc.)'
              }
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError(null);
              }}
              rows={4}
            />
          </div>

          {/* Receipt Upload (for payment upload mode) */}
          {isPaymentUpload && (
            <div className="form-group">
              <label>Receipt Image *</label>
              <div className="upload-area">
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleReceiptChange}
                  style={{ display: 'none' }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="upload-button"
                >
                  <Upload className="w-5 h-5" />
                  <span>Click to upload receipt image</span>
                </button>
                <small>PNG, JPG, GIF or PDF - Upload a clear CCP receipt</small>
              </div>

              {/* Receipt Preview */}
              {receiptPreview && (
                <div style={{
                  marginTop: '15px',
                  padding: '15px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '8px'
                }}>
                  <div style={{ marginBottom: '10px' }}>
                    <img 
                      src={receiptPreview} 
                      alt="Receipt preview" 
                      style={{
                        maxWidth: '100%',
                        maxHeight: '300px',
                        borderRadius: '4px',
                        border: '1px solid #ddd'
                      }}
                    />
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px',
                    backgroundColor: '#fff',
                    borderRadius: '4px',
                    border: '1px solid #e0e0e0'
                  }}>
                    <div>
                      <p style={{ margin: '0 0 5px 0', fontSize: '13px', color: '#666' }}>
                        {receipt.name}
                      </p>
                      <p style={{ margin: 0, fontSize: '12px', color: '#999' }}>
                        {formatFileSize(receipt.size)}
                      </p>
                    </div>
                    <button
                      onClick={removeReceipt}
                      className="file-remove"
                      style={{ padding: '8px' }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {receipt && !receiptPreview && (
                <div style={{
                  marginTop: '15px',
                  padding: '12px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0'
                }}>
                  <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#444', fontWeight: 600 }}>
                    {receipt.name}
                  </p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#777' }}>
                    {formatFileSize(receipt.size)}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="alert alert-error">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Checklist */}
          <div className="checklist">
            <h4>Before {isPaymentUpload ? 'submitting receipt' : 'sending request'}</h4>
            <div className="checklist-item">
              <input
                type="checkbox"
                checked={amount && parseFloat(amount) > 0}
                disabled
              />
              <span>Amount specified</span>
            </div>
            <div className="checklist-item">
              <input
                type="checkbox"
                checked={description.trim().length > 0}
                disabled
              />
              <span>Description provided</span>
            </div>
            {isPaymentUpload && (
              <div className="checklist-item">
                <input
                  type="checkbox"
                  checked={!!receipt}
                  disabled
                />
                <span>Receipt uploaded</span>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={
              isSubmitting ||
              (isPaymentUpload
                ? !receipt
                : (!amount || !description.trim() || parseFloat(amount) <= 0))
            }
            className="btn btn-primary"
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                {isPaymentUpload ? 'Uploading receipt...' : 'Sending request...'}
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                {isPaymentUpload ? 'Submit Receipt' : 'Send Request'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentRequestModal;
