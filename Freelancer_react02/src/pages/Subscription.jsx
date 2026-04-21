import { useEffect, useMemo, useState } from "react";
import { Upload, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { useSubscription } from "../contexts/SubscriptionContext";
import { useNotifications } from "../contexts/NotificationContext";
import { subscriptionRequestService } from "../services/subscriptionRequestService";
import { userAccountEvents, userAccountService } from "../services/userAccountService";
import "../styles/subscription.css";

function getDashboardPath(role) {
  if (role === "freelancer") {
    return "/dashboard-freelancer";
  }
  if (role === "admin") {
    return "/dashboard-admin";
  }
  return "/dashboard-client";
}

function formatDate(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function Subscription() {
  const [currentUser, setCurrentUser] = useState(() => userAccountService.getCurrentUser());
  const [latestRequest, setLatestRequest] = useState(() =>
    currentUser?.id ? subscriptionRequestService.getLatestRequestForUser(currentUser.id) : null
  );
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { subscription, isActive } = useSubscription();
  const { addNotification } = useNotifications();

  useEffect(() => {
    const refreshPageState = () => {
      const nextUser = userAccountService.getCurrentUser();
      setCurrentUser(nextUser);
      setLatestRequest(nextUser?.id ? subscriptionRequestService.getLatestRequestForUser(nextUser.id) : null);
    };

    refreshPageState();
    const unsubscribeRequests = subscriptionRequestService.subscribe(() => refreshPageState());
    const handleSessionUpdate = () => refreshPageState();
    window.addEventListener(userAccountEvents.sessionUpdated, handleSessionUpdate);

    return () => {
      unsubscribeRequests();
      window.removeEventListener(userAccountEvents.sessionUpdated, handleSessionUpdate);
    };
  }, []);

  const isRenewing = Boolean(
    currentUser?.id &&
      subscription &&
      isActive &&
      subscription.status === "active" &&
      subscription.userId === currentUser.id
  );

  const latestRequestStatus = latestRequest?.status || "Not Submitted";
  const hasPendingReview = latestRequestStatus === "Pending Review";
  const wasRefused = latestRequestStatus === "Refused";
  const isPdfFile = String(file?.type || "").toLowerCase().includes("pdf");

  const receiptLabel = useMemo(() => {
    if (!file) {
      return "Click to upload your receipt";
    }
    return file.name;
  }, [file]);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) {
      return;
    }

    setFile(selectedFile);

    if (!String(selectedFile.type || "").startsWith("image/")) {
      setPreview(null);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(String(reader.result || ""));
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!currentUser) {
      addNotification({
        title: "Session required",
        message: "Please sign in before sending a payment receipt.",
        type: "error",
      });
      return;
    }

    if (hasPendingReview) {
      addNotification({
        title: "Review in progress",
        message: "Your previous receipt is still waiting for admin review.",
        type: "warning",
      });
      return;
    }

    if (!file) {
      addNotification({
        title: "Receipt required",
        message: "Please upload your receipt.",
        type: "error",
      });
      return;
    }

    setUploading(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      try {
        subscriptionRequestService.createSubscriptionRequest({
          userId: currentUser.id,
          userName: currentUser.name,
          userEmail: currentUser.email,
          userType: currentUser.role,
          amount: 3000,
          currency: "DZD",
          receiptImage: String(reader.result || ""),
          receiptFileName: file.name,
          receiptFileType: file.type || "application/octet-stream",
          subscriptionType: isRenewing ? "premium_renewal" : "premium_monthly",
        });

        addNotification({
          title: "Receipt sent",
          message: "Your receipt has been sent to the admin for approval.",
          type: "success",
        });

        setFile(null);
        setPreview(null);
        setLatestRequest(subscriptionRequestService.getLatestRequestForUser(currentUser.id));
      } catch (submissionError) {
        addNotification({
          title: "Unable to submit receipt",
          message: submissionError?.message || "Please try again.",
          type: "error",
        });
      } finally {
        setUploading(false);
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="subscription-page">
      <div className="subscription-card">
        <p className="subscription-kicker">Premium Access</p>

        <div className="subscription-header">
          <h1>{isRenewing ? "Renew" : "Activate"} your subscription</h1>
          <p className="subtitle">
            {isRenewing
              ? "Upload a new payment receipt and the admin will review it before your next 30-day cycle is activated."
              : "Upload your payment receipt and wait for admin approval before premium access is activated."}
          </p>
        </div>

        {isActive && subscription?.expirationDate && (
          <div className="activation-info">
            <p>
              <CheckCircle className="w-4 h-4 inline mr-2" />
              Your current subscription is active until {formatDate(subscription.expirationDate)}.
            </p>
          </div>
        )}

        {hasPendingReview && (
          <div className="renewal-info">
            <p>
              <Clock className="w-4 h-4 inline mr-2" />
              Your receipt was uploaded on {formatDate(latestRequest?.submittedAt)} and is waiting for admin review.
            </p>
          </div>
        )}

        {wasRefused && (
          <div className="payment-info">
            <div className="instructions">
              <div className="instruction-item">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                <p>
                  Your previous receipt was refused. Please upload a new and clearer receipt to continue.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="payment-info">
          <div className="price">3000 DA <span>/ month</span></div>

          <div className="ccp-box">
            <p><strong>CCP Number:</strong> 12345678 Key 23</p>
            <p><strong>Beneficiary:</strong> Freely Platform</p>
          </div>

          <div className="instructions">
            <div className="instruction-item">
              <AlertCircle className="w-5 h-5 text-orange-500" />
              <p>
                Make a CCP transfer, then upload a clear image or PDF of your receipt. The admin will approve or refuse it from User Management.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="upload-form">
          {!preview ? (
            <label className={`upload-box ${hasPendingReview ? "opacity-60 cursor-not-allowed" : ""}`}>
              <div className="upload-content">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <span className="upload-text">{receiptLabel}</span>
                <span className="upload-hint">Formats: JPG, PNG, PDF</span>
                {isPdfFile && <span className="upload-hint">PDF selected. Preview will be available to admin.</span>}
              </div>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                hidden
                disabled={hasPendingReview || uploading}
              />
            </label>
          ) : (
            <div className="receipt-preview">
              <div className="preview-header">
                <h3>Receipt preview</h3>
              </div>
              <img src={preview} alt="Receipt preview" className="preview-image" />
              <div className="preview-actions">
                <label className="change-btn">
                  <Upload className="w-4 h-4" />
                  Change file
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    hidden
                    disabled={hasPendingReview || uploading}
                  />
                </label>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={!file || uploading || hasPendingReview}
          >
            {uploading ? (
              <>
                <span className="inline-block animate-spin">...</span> Uploading...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 inline mr-2" />
                {isRenewing ? "Send renewal receipt" : "Send activation receipt"}
              </>
            )}
          </button>
        </form>

        {latestRequest && (
          <div className="success-message">
            <CheckCircle className="w-5 h-5" />
            <p>
              Latest receipt status: <strong>{latestRequest.status}</strong>
              {latestRequest.reviewedAt ? ` on ${formatDate(latestRequest.reviewedAt)}` : ""}
            </p>
          </div>
        )}

        {currentUser && (
          <div className="success-message">
            <Clock className="w-5 h-5" />
            <p>
              Connected as <strong>{currentUser.name}</strong>. After approval, your account will be visible in the admin subscription section.
            </p>
          </div>
        )}

        {!currentUser && (
          <div className="success-message">
            <AlertCircle className="w-5 h-5" />
            <p>
              No active session was found. Please sign in first, then return here to upload your receipt.
            </p>
          </div>
        )}

        {currentUser && currentUser.role !== "admin" && (
          <div className="success-message">
            <CheckCircle className="w-5 h-5" />
            <p>
              Once approved, continue from <strong>{getDashboardPath(currentUser.role)}</strong> with your activated subscription.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Subscription;
