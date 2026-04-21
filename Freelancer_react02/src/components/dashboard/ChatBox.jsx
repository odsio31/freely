import { useEffect, useState, useRef } from 'react';
import { Search, Send, MoreVertical, Paperclip, X, File, Image as ImageIcon, Package, Wallet, Trash2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMessaging } from '../../contexts/MessagingContext';
import ReviewDeliverable from '../ReviewDeliverable';
import SubmitWorkModal from '../SubmitWorkModal';
import PaymentRequestModal from '../PaymentRequestModal';

import '../../styles/chatbox.css';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const CHATBOX_I18N = {
  en: {
    conversations: 'Conversations',
    searchConversations: 'Search conversations...',
    online: 'Online',
    offline: 'Offline',
    submit: 'Submit',
    submitWorkToClient: 'Submit work to client',
    uploadReceipt: 'Upload Receipt',
    uploadTransferReceipt: 'Upload CCP transfer receipt',
    conversationActions: 'Conversation actions',
    deleteConversation: 'Delete conversation',
    deleteConversationTitle: 'Delete conversation?',
    deleteConversationDesc: 'This will permanently delete your conversation with',
    cancel: 'Cancel',
    delete: 'Delete',
    selectConversation: 'Select a conversation to start messaging',
    typeMessage: 'Type your message...',
    send: 'Send',
    attachment: 'Attachment',
    sentAttachment: 'Sent an attachment',
    lastSeenJustNow: 'Last seen just now',
    lastSeenMinutesAgo: 'Last seen {count}m ago',
    lastSeenHoursAgo: 'Last seen {count}h ago',
    paymentRequestHeader: 'PAYMENT REQUEST',
    paymentReceiptHeader: 'CCP TRANSFER RECEIPT UPLOADED',
    amount: 'Amount',
    reference: 'Reference',
    ccpAccount: 'CCP Account',
    beneficiary: 'Beneficiary',
    receipt: 'Receipt',
  },
  fr: {
    conversations: 'Conversations',
    searchConversations: 'Rechercher des conversations...',
    online: 'En ligne',
    offline: 'Hors ligne',
    submit: 'Soumettre',
    submitWorkToClient: 'Soumettre le travail au client',
    uploadReceipt: 'Télécharger le reçu',
    uploadTransferReceipt: 'Telecharger le recu de virement CCP',
    conversationActions: 'Actions de la conversation',
    deleteConversation: 'Supprimer la conversation',
    deleteConversationTitle: 'Supprimer la conversation ?',
    deleteConversationDesc: 'Cela supprimera définitivement votre conversation avec',
    cancel: 'Annuler',
    delete: 'Supprimer',
    selectConversation: 'Sélectionnez une conversation pour commencer à discuter',
    typeMessage: 'Tapez votre message...',
    send: 'Envoyer',
    attachment: 'Pièce jointe',
    sentAttachment: 'Piece jointe envoyee',
    lastSeenJustNow: 'Vu a l instant',
    lastSeenMinutesAgo: 'Vu il y a {count} min',
    lastSeenHoursAgo: 'Vu il y a {count} h',
    paymentRequestHeader: 'DEMANDE DE PAIEMENT',
    paymentReceiptHeader: 'RECU DE VIREMENT CCP TELECHARGE',
    amount: 'Montant',
    reference: 'Reference',
    ccpAccount: 'Compte CCP',
    beneficiary: 'Beneficiaire',
    receipt: 'Recu',
  },
  ar: {
    conversations: 'المحادثات',
    searchConversations: 'ابحث في المحادثات...',
    online: 'متصل',
    offline: 'غير متصل',
    submit: 'إرسال',
    submitWorkToClient: 'تسليم العمل للعميل',
    uploadReceipt: 'رفع الإيصال',
    uploadTransferReceipt: 'رفع ايصال تحويل CCP',
    conversationActions: 'إجراءات المحادثة',
    deleteConversation: 'حذف المحادثة',
    deleteConversationTitle: 'حذف المحادثة؟',
    deleteConversationDesc: 'سيتم حذف محادثتك مع',
    cancel: 'إلغاء',
    delete: 'حذف',
    selectConversation: 'اختر محادثة لبدء المراسلة',
    typeMessage: 'اكتب رسالتك...',
    send: 'إرسال',
    attachment: 'مرفق',
    sentAttachment: 'تم ارسال مرفق',
    lastSeenJustNow: 'آخر ظهور الآن',
    lastSeenMinutesAgo: 'آخر ظهور منذ {count} د',
    lastSeenHoursAgo: 'آخر ظهور منذ {count} س',
    paymentRequestHeader: 'طلب دفع',
    paymentReceiptHeader: 'تم رفع ايصال تحويل CCP',
    amount: 'المبلغ',
    reference: 'المرجع',
    ccpAccount: 'حساب CCP',
    beneficiary: 'المستفيد',
    receipt: 'الايصال',
  },
};

export function ChatBox({ scope = 'client' }) {
  const { language } = useScopedLanguage(scope);
  const tr = (key) => CHATBOX_I18N[language]?.[key] || CHATBOX_I18N.en[key] || key;
  const location = useLocation();
  const navigate = useNavigate();
  const { conversations, addMessage, markAsRead, deleteConversation, startConversation } = useMessaging();
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]?.id || null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isPaymentUploadMode, setIsPaymentUploadMode] = useState(false);
  const [showConversationMenu, setShowConversationMenu] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const fileInputRef = useRef(null);
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
  const viewerRole = scope === 'freelancer' ? 'freelancer' : 'client';
  const isFreelancerView = viewerRole === 'freelancer';

  const isImageSource = (value) => {
    if (!value || typeof value !== 'string') {
      return false;
    }

    const normalized = value.trim().toLowerCase();
    return (
      normalized.startsWith('http://') ||
      normalized.startsWith('https://') ||
      normalized.startsWith('/') ||
      normalized.startsWith('data:image/')
    );
  };

  const getDefaultAvatarPhoto = (role = 'freelancer') =>
    role === 'client' ? '/images/v2.png' : '/images/v3.png';

  const getConversationAvatarPhoto = (conversation) => {
    if (isImageSource(conversation?.avatarPhoto)) {
      return conversation.avatarPhoto;
    }
    if (isImageSource(conversation?.avatar)) {
      return conversation.avatar;
    }
    return getDefaultAvatarPhoto(conversation?.userType || 'freelancer');
  };

  const handleAvatarError = (event, conversation) => {
    event.currentTarget.src = getDefaultAvatarPhoto(conversation?.userType || 'freelancer');
  };

  const getPresenceText = (conversation) => {
    if (conversation?.online) {
      return tr('online');
    }

    const normalized = String(conversation?.presenceLabel || '').trim();
    const lower = normalized.toLowerCase();
    const minuteMatch = lower.match(/^last seen (\d+)m ago$/);
    if (minuteMatch) {
      return tr('lastSeenMinutesAgo').replace('{count}', minuteMatch[1]);
    }
    const hourMatch = lower.match(/^last seen (\d+)h ago$/);
    if (hourMatch) {
      return tr('lastSeenHoursAgo').replace('{count}', hourMatch[1]);
    }
    if (lower === 'last seen just now') {
      return tr('lastSeenJustNow');
    }
    if (lower === 'offline') {
      return tr('offline');
    }

    return normalized || tr('offline');
  };

  useEffect(() => {
    document.body.classList.add('chatbox-active');

    return () => {
      document.body.classList.remove('chatbox-active');
    };
  }, []);

  useEffect(() => {
    if (!location.state?.openMessaging || !location.state?.freelancerName) {
      return;
    }

    const requestedName = location.state.freelancerName;
    const existingConversation = conversations.find((conv) => conv.name === requestedName);

    if (existingConversation) {
      setSelectedConversation(existingConversation.id);
      navigate(location.pathname, { replace: true, state: {} });
      return;
    }

    const newConversationId = startConversation({
      name: requestedName,
      avatar: location.state?.freelancerAvatar || 'FR',
      avatarPhoto: location.state?.freelancerAvatarPhoto || (isImageSource(location.state?.freelancerAvatar) ? location.state.freelancerAvatar : ''),
      userType: 'freelancer',
    });
    setSelectedConversation(newConversationId);
    navigate(location.pathname, { replace: true, state: {} });
  }, [conversations, location.pathname, location.state, navigate, startConversation]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachment({
        name: file.name,
        size: file.size < 1024 ? `${file.size} B` : `${(file.size / 1024).toFixed(2)} KB`,
        type: file.type,
      });
    }
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSendMessage = () => {
    if ((messageInput.trim() || attachment) && selectedConversation) {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });

      addMessage(selectedConversation, {
        content: messageInput.trim() || tr('sentAttachment'),
        sender: 'me',
        senderRole: viewerRole,
        timestamp: timeString,
        attachment: attachment || undefined,
      });

      setMessageInput('');
      setAttachment(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };
  const handlePaymentSubmit = (paymentData) => {
    if (!selectedConversation) {
      return;
    }

    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    if (paymentData.type === 'payment_request') {
      addMessage(selectedConversation, {
        content: `**${tr('paymentRequestHeader')}**\n\n${tr('amount')}: ${paymentData.amount} DZD\n\n${tr('reference')}: ${paymentData.description}\n\n${tr('ccpAccount')}: 12345678 Key 23\n${tr('beneficiary')}: Freely Platform`,
        sender: 'me',
        senderRole: viewerRole,
        timestamp: timeString,
        type: 'system',
        isPaymentRequest: true
      });
    } else if (paymentData.type === 'payment_receipt') {
      addMessage(selectedConversation, {
        content: `**${tr('paymentReceiptHeader')}**\n\n${tr('amount')}: ${paymentData.amount} DZD\n\n${tr('reference')}: ${paymentData.description}\n\n${tr('receipt')}: ${paymentData.receipt}`,
        sender: 'me',
        senderRole: viewerRole,
        timestamp: timeString,
        type: 'system',
        isPaymentReceipt: true
      });
    }

    setShowPaymentModal(false);
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeConversation = conversations.find((conv) => conv.id === selectedConversation);

  useEffect(() => {
    if (selectedConversation && activeConversation?.unread > 0) {
      markAsRead(selectedConversation);
    }
  }, [activeConversation?.unread, markAsRead, selectedConversation]);

  const handleSelectConversation = (id) => {
    setSelectedConversation(id);
    markAsRead(id);
    setShowConversationMenu(false);
  };

  const handleDeleteConversation = () => {
    if (!activeConversation) {
      return;
    }

    setShowConversationMenu(false);
    setShowDeleteConfirmModal(true);
  };

  const handleConfirmDeleteConversation = () => {
    if (!activeConversation) {
      setShowDeleteConfirmModal(false);
      return;
    }

    const nextConversation = conversations.find((conv) => conv.id !== activeConversation.id);
    deleteConversation(activeConversation.id);
    setSelectedConversation(nextConversation?.id || null);
    setShowDeleteConfirmModal(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden chatbox-shell">
      <div className="grid grid-cols-12 chatbox-grid">
        {/* Conversations List */}
        <div className="col-span-12 lg:col-span-4 border-r flex flex-col chatbox-sidebar">
          {/* Search */}
          <div className="p-4 border-b chatbox-sidebar-header">
            <p className="chatbox-sidebar-kicker">{tr('conversations')}</p>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder={tr('searchConversations')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent chatbox-search-input"
              />
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => handleSelectConversation(conversation.id)}
                className={`w-full p-4 border-b hover:bg-gray-50 transition-colors text-left chatbox-conversation-item ${
                  selectedConversation === conversation.id ? 'bg-blue-50 chatbox-conversation-item-active' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden chatbox-avatar">
                      <img
                        src={getConversationAvatarPhoto(conversation)}
                        alt={conversation.name}
                        onError={(event) => handleAvatarError(event, conversation)}
                        className="chatbox-avatar-image"
                      />
                    </div>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-gray-900 truncate">
                        {conversation.name}
                      </h4>
                      <span className="text-xs text-gray-500 chatbox-conversation-time">
                        {getPresenceText(conversation)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      {conversation.unread > 0 && (
                        <span className="ml-2 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="col-span-12 lg:col-span-8 flex flex-col chatbox-pane">
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between chatbox-header">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden chatbox-avatar">
                      <img
                        src={getConversationAvatarPhoto(activeConversation)}
                        alt={activeConversation.name}
                        onError={(event) => handleAvatarError(event, activeConversation)}
                        className="chatbox-avatar-image"
                      />
                    </div>
                    {activeConversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{activeConversation.name}</h3>
                    <p className="text-sm text-gray-500">
                      {getPresenceText(activeConversation)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {isFreelancerView && (
                    <button 
                      onClick={() => setShowSubmitModal(true)}
                      className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200 transition-colors flex items-center gap-1 chatbox-action-btn"
                      title={tr('submitWorkToClient')}
                    >
                      <Package className="w-3 h-3" />
                      {tr('submit')}
                    </button>
                  )}
                  
                  {!isFreelancerView && (
                    <button 
                      onClick={() => {
                        setIsPaymentUploadMode(true);
                        setShowPaymentModal(true);
                      }}
                      className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors flex items-center gap-1 chatbox-action-btn"
                      title={tr('uploadTransferReceipt')}
                    >
                      <Wallet className="w-3 h-3" />
                      {tr('uploadReceipt')}
                    </button>
                  )}

                  <div className="relative">
                    <button
                      onClick={() => setShowConversationMenu((prev) => !prev)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title={tr('conversationActions')}
                    >
                      <MoreVertical className="w-5 h-5 text-gray-600" />
                    </button>

                    {showConversationMenu && (
                      <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                        <button
                          onClick={handleDeleteConversation}
                          className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          {tr('deleteConversation')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 chatbox-messages">
                {activeConversation.messages.map((message) => (
                  (() => {
                    const isOwnMessage = message.senderRole
                      ? message.senderRole === viewerRole
                      : message.sender === 'me';

                    return (
                  <div
                    key={message.id}
                    className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.type === 'deliverable' && message.deliverableId ? (
                      <div className="w-full max-w-3xl">
                        <ReviewDeliverable
                          deliverableId={message.deliverableId}
                          conversationId={selectedConversation}
                          viewerRole={viewerRole}
                        />
                      </div>
                    ) : (message.isPaymentRequest || message.isPaymentReceipt) ? (
                      <div className={`max-w-[70%] rounded-lg px-4 py-3 chatbox-bubble chatbox-bubble-payment ${
                        message.isPaymentRequest
                          ? 'bg-green-50 border-l-4 border-green-500 text-gray-800 chatbox-bubble-payment-request'
                          : 'bg-blue-50 border-l-4 border-blue-500 text-gray-800 chatbox-bubble-payment-receipt'
                      }`}>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{message.content}</p>
                        <p
                          className="text-xs mt-2 chatbox-message-time"
                          style={{ color: message.isPaymentRequest ? '#059669' : '#1976d2' }}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    ) : (
                      <div
                        className={`max-w-[70%] rounded-lg px-4 py-2 chatbox-bubble ${
                          isOwnMessage
                            ? 'bg-blue-600 text-white chatbox-bubble-me'
                            : 'bg-gray-100 text-gray-900 chatbox-bubble-them'
                        }`}
                      >
                        <p>{message.content}</p>
                        {message.attachment && (
                          <div className="flex items-center mt-1">
                            {message.attachment.type.startsWith('image') ? (
                              <ImageIcon className="w-4 h-4 text-gray-500" />
                            ) : (
                              <File className="w-4 h-4 text-gray-500" />
                            )}
                            <p
                              className={`text-xs ml-1 ${
                                isOwnMessage ? 'text-blue-100' : 'text-gray-500'
                              }`}
                            >
                              {message.attachment.name} ({message.attachment.size})
                            </p>
                          </div>
                        )}
                        <p
                          className={`text-xs mt-1 chatbox-message-time ${
                            isOwnMessage ? 'text-blue-100' : 'text-gray-500'
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    )}
                  </div>
                    );
                  })()
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t chatbox-footer">
                {attachment && (
                  <div className="mb-2 flex items-center bg-gray-100 px-3 py-2 rounded-lg w-fit chatbox-attachment-preview">
                    {attachment.type.startsWith('image') ? (
                      <ImageIcon className="w-4 h-4 text-gray-500" />
                    ) : (
                      <File className="w-4 h-4 text-gray-500" />
                    )}
                    <p className="text-sm ml-2 text-gray-700">
                      {attachment.name} ({attachment.size})
                    </p>
                    <button
                      onClick={handleRemoveAttachment}
                      className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                )}
                <div className="flex items-end gap-2 chatbox-composer-row">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors chatbox-icon-btn"
                  >
                    <Paperclip className="w-5 h-5 text-gray-600" />
                  </button>
                  <div className="flex-1">
                    <textarea
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder={tr('typeMessage')}
                      rows={1}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none chatbox-composer-input"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors chatbox-send-btn"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Submit Work Modal */}
              {isFreelancerView && showSubmitModal && (
                <SubmitWorkModal
                  projectId="project_1"
                  freelancerId={userProfile.id || 'freelancer_1'}
                  freelancerName={userProfile.name || 'Freelancer'}
                  conversationId={selectedConversation}
                  onSubmitted={() => {}}
                  onClose={() => setShowSubmitModal(false)}
                />
              )}

              {/* Payment Request/Upload Modal */}
              {showPaymentModal && (
                <PaymentRequestModal
                  conversationId={selectedConversation}
                  conversationName={activeConversation?.name}
                  isPaymentUpload={isPaymentUploadMode}
                  onSubmitted={handlePaymentSubmit}
                  onClose={() => setShowPaymentModal(false)}
                />
              )}

              {showDeleteConfirmModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div
                    className="absolute inset-0 bg-black/40"
                    onClick={() => setShowDeleteConfirmModal(false)}
                  />
                  <div className="relative w-full max-w-md rounded-xl bg-white shadow-2xl border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {tr('deleteConversationTitle')}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6">
                      {tr('deleteConversationDesc')}{' '}
                      <span className="font-medium text-gray-800">{activeConversation?.name}</span>.
                    </p>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setShowDeleteConfirmModal(false)}
                        className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {tr('cancel')}
                      </button>
                      <button
                        onClick={handleConfirmDeleteConversation}
                        className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
                      >
                        {tr('delete')}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <p>{tr('selectConversation')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
