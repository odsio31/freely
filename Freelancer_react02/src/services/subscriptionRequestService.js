import { subscriptionService } from './subscriptionService';
import { normalizePlatformRole, userAccountService } from './userAccountService';

const SUBSCRIPTION_REQUESTS_KEY = 'subscriptionRequests';
const SUBSCRIPTION_REQUESTS_EVENT = 'platform-subscription-requests-updated';

function readRequests() {
  try {
    const raw = localStorage.getItem(SUBSCRIPTION_REQUESTS_KEY) || '[]';
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRequests(requests) {
  localStorage.setItem(SUBSCRIPTION_REQUESTS_KEY, JSON.stringify(requests));
  window.dispatchEvent(new CustomEvent(SUBSCRIPTION_REQUESTS_EVENT, { detail: requests }));
}

function buildRequestId() {
  return `receipt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function sortByNewest(requests) {
  return [...requests].sort(
    (a, b) => new Date(b.submittedAt || b.createdAt || 0).getTime() - new Date(a.submittedAt || a.createdAt || 0).getTime()
  );
}

function getSafeUserStatus(user, hasActiveSubscription) {
  if (!user) {
    return 'Pending';
  }

  if (user.status === 'Suspended') {
    return 'Suspended';
  }

  if (normalizePlatformRole(user.role) === 'admin') {
    return 'Active';
  }

  return hasActiveSubscription ? 'Active' : 'Pending';
}

export const subscriptionRequestService = {
  getAllRequests() {
    return sortByNewest(readRequests());
  },

  getRequestsForUser(userId) {
    return this.getAllRequests().filter((request) => request.userId === userId);
  },

  getLatestRequestForUser(userId) {
    return this.getRequestsForUser(userId)[0] || null;
  },

  createSubscriptionRequest({
    userId,
    userName,
    userEmail,
    userType,
    amount = 3000,
    currency = 'DZD',
    receiptImage,
    receiptFileName,
    receiptFileType,
    subscriptionType = 'premium_monthly',
  }) {
    if (!userId) {
      throw new Error('A signed-in user is required before uploading a receipt.');
    }

    if (!receiptImage) {
      throw new Error('A receipt file is required.');
    }

    const latestRequest = this.getLatestRequestForUser(userId);
    if (latestRequest?.status === 'Pending Review') {
      throw new Error('A receipt is already waiting for admin review.');
    }

    const request = {
      id: buildRequestId(),
      userId,
      userName: String(userName || '').trim() || 'User',
      userEmail: String(userEmail || '').trim().toLowerCase(),
      userType: normalizePlatformRole(userType),
      amount: Number(amount) || 3000,
      currency,
      receiptImage,
      receiptFileName: String(receiptFileName || 'receipt'),
      receiptFileType: String(receiptFileType || 'application/octet-stream'),
      subscriptionType,
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
      reviewedAt: null,
      reviewerId: null,
      reviewerEmail: null,
      reviewNote: '',
    };

    const requests = readRequests();
    requests.unshift(request);
    writeRequests(requests);

    userAccountService.updateUser(userId, (user) => {
      const hasActiveSubscription = subscriptionService.isSubscriptionActiveForUser(userId);
      return {
        ...user,
        latestReceiptRequestId: request.id,
        subscriptionReceiptStatus: 'Pending Review',
        status: getSafeUserStatus(user, hasActiveSubscription),
      };
    });

    return request;
  },

  reviewSubscriptionRequest(requestId, decision, reviewNote = '') {
    const normalizedDecision = decision === 'approved' ? 'Approved' : decision === 'refused' ? 'Refused' : null;
    if (!normalizedDecision) {
      throw new Error('Invalid review decision.');
    }

    const requests = readRequests();
    const existingRequest = requests.find((request) => request.id === requestId);
    if (!existingRequest) {
      throw new Error('Receipt request not found.');
    }

    const reviewerId = localStorage.getItem('userId') || null;
    const reviewerEmail = localStorage.getItem('userEmail') || null;
    const reviewedAt = new Date().toISOString();

    const updatedRequest = {
      ...existingRequest,
      status: normalizedDecision,
      reviewedAt,
      reviewerId,
      reviewerEmail,
      reviewNote: String(reviewNote || '').trim(),
    };

    writeRequests(requests.map((request) => (request.id === requestId ? updatedRequest : request)));

    if (normalizedDecision === 'Approved') {
      subscriptionService.createSubscription(existingRequest.userId, existingRequest.userType, existingRequest.amount, {
        userName: existingRequest.userName,
        userEmail: existingRequest.userEmail,
        receiptRequestId: existingRequest.id,
      });

      userAccountService.updateUser(existingRequest.userId, (user) => ({
        ...user,
        status: user?.status === 'Suspended' ? 'Suspended' : 'Active',
        verified: true,
        subscriptionValue: existingRequest.amount,
        subscriptionReceiptStatus: 'Approved',
        latestReceiptRequestId: existingRequest.id,
      }));
    } else {
      userAccountService.updateUser(existingRequest.userId, (user) => {
        const hasActiveSubscription = subscriptionService.isSubscriptionActiveForUser(existingRequest.userId);
        return {
          ...user,
          status: getSafeUserStatus(user, hasActiveSubscription),
          verified: hasActiveSubscription || normalizePlatformRole(user?.role) === 'admin' ? true : !!user?.verified,
          subscriptionReceiptStatus: 'Refused',
          latestReceiptRequestId: existingRequest.id,
        };
      });
    }

    return updatedRequest;
  },

  deleteRequestsForUser(userId) {
    writeRequests(readRequests().filter((request) => request.userId !== userId));
  },

  subscribe(callback) {
    const emit = () => callback(this.getAllRequests());
    emit();

    const handleRequestsUpdate = () => emit();
    const handleStorage = (event) => {
      if (!event.key || event.key === SUBSCRIPTION_REQUESTS_KEY) {
        emit();
      }
    };

    window.addEventListener(SUBSCRIPTION_REQUESTS_EVENT, handleRequestsUpdate);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(SUBSCRIPTION_REQUESTS_EVENT, handleRequestsUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  },
};

export const subscriptionRequestEvents = {
  updated: SUBSCRIPTION_REQUESTS_EVENT,
};
