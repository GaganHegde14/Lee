import React, { useState } from "react";
import "../styles/ReasonCommentSection.css";

const ReasonCommentSection = () => {
  const [reason, setReason] = useState("I have an important personal matter to attend at my Home town.");
  const [comment, setComment] = useState("I have an important personal matter to attend at my Home town.");

  const handleReasonChange = (e) => {
    if (e.target.value.length <= 100) {
      setReason(e.target.value);
    }
  };

  const handleCommentChange = (e) => {
    if (e.target.value.length <= 500) {
      setComment(e.target.value);
    }
  };

  return (
    <div className="reason-comment-section">
      <div className="reason-field">
        <label className="reason-field-label">
          Reason (Max 100 Chars)
        </label>
        <div className="reason-input-frame">
          <textarea
            className="reason-textarea-input"
            value={reason}
            onChange={handleReasonChange}
            rows={3}
          />
        </div>
      </div>

      <div className="comment-field">
        <label className="comment-field-label">
          Comment (Max 500 Chars)
        </label>
        <div className="comment-input-frame">
          <textarea
            className="comment-textarea-input"
            value={comment}
            onChange={handleCommentChange}
            rows={3}
          />
        </div>
      </div>
    </div>
  );
};

export default ReasonCommentSection;
