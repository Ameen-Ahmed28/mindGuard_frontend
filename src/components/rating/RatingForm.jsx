/**
 * Rating Form Component.
 * Allows users to rate the AI feedback.
 * 
 * Design: Calming healthcare-focused UI with dark text for readability.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Send, MessageSquare, AlertCircle, ArrowLeft } from 'lucide-react';
import { ratingApi, userApi } from '../../services/api';
import { useUser } from '../../context/UserContext';
import Button from '../common/Button';
import Card from '../common/Card';

export function RatingForm() {
  const navigate = useNavigate();
  const { user, isAuthenticated, clearUser } = useUser();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(true);

  // Check if user is authenticated and has an assessment to rate
  useEffect(() => {
    const verifyUserAndAssessment = async () => {
      if (!isAuthenticated) {
        navigate('/register');
        return;
      }

      const assessmentId = sessionStorage.getItem('assessment_id');
      if (!assessmentId) {
        // No assessment to rate, redirect to home
        navigate('/');
        return;
      }

      // Verify user exists in database
      if (user?.id) {
        try {
          await userApi.get(user.id);
          setVerifying(false);
        } catch (err) {
          // User doesn't exist in database - clear local data and redirect to register
          console.error('User verification failed:', err);
          clearUser();
          setError('Your session has expired. Please register again.');
          setTimeout(() => {
            navigate('/register');
          }, 2000);
        }
      }
    };

    verifyUserAndAssessment();
  }, [isAuthenticated, user?.id, navigate, clearUser]);

  const handleSubmit = async () => {
    if (rating === 0) {
      setError('Please select a rating before submitting');
      return;
    }

    const assessmentId = sessionStorage.getItem('assessment_id');
    if (!assessmentId || !user?.id) {
      setError('Unable to submit rating. Please complete an assessment first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await ratingApi.submit({
        user_id: user.id,
        assessment_id: assessmentId,
        rating: rating,
        feedback_comment: comment.trim() || null,
      });

      setSubmitted(true);
      sessionStorage.removeItem('assessment_id');
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Failed to submit rating. Please try again.';
      setError(errorMsg);
      
      // If user not found, they need to re-register
      if (errorMsg.includes('User not found')) {
        clearUser();
        setTimeout(() => {
          navigate('/register');
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  const handleNewAssessment = () => {
    navigate('/game');
  };

  if (verifying) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-stone">Verifying your session...</div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md text-center shadow-card">
          <div className="w-16 h-16 bg-success-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-8 h-8 text-success fill-success" />
          </div>
          <h2 className="text-2xl font-bold text-stone-dark mb-2">Thank You!</h2>
          <p className="text-stone mb-6">
            Your feedback helps us improve our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="outline" onClick={handleViewHistory}>
              View History
            </Button>
            <Button onClick={handleNewAssessment}>
              New Assessment
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-stone-dark mb-2">Rate Your Experience</h1>
          <p className="text-stone">
            How helpful was the AI-generated feedback?
          </p>
        </div>

        <Card className="shadow-card">
          {/* Star Rating */}
          <div className="mb-6">
            <label className="text-stone-dark font-medium text-center block mb-3">
              Select your rating
            </label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHoveredRating(value)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="p-1 transition-transform hover:scale-110 focus:outline-none"
                >
                  <Star
                    className={`w-10 h-10 transition-colors ${
                      value <= (hoveredRating || rating)
                        ? 'text-warning fill-warning'
                        : 'text-stone-light'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-center text-sm text-stone mt-2">
              {rating === 0 ? 'Click a star to rate' :
               rating === 1 ? 'Poor - Not helpful at all' :
               rating === 2 ? 'Fair - Somewhat helpful' :
               rating === 3 ? 'Good - Helpful' :
               rating === 4 ? 'Very Good - Very helpful' :
               'Excellent - Extremely helpful'}
            </p>
          </div>

          {/* Comment */}
          <div className="mb-6">
            <label htmlFor="comment" className="text-stone-dark font-medium flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4" />
              Additional comments (optional)
            </label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us more about your experience..."
              className="w-full p-3 rounded-xl border-2 border-cream-300 bg-white text-stone-dark placeholder-stone-light focus:border-primary focus:outline-none min-h-[100px] resize-none"
              maxLength={500}
            />
            <p className="text-xs text-stone-light mt-1 text-right">
              {comment.length}/500
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-error-light border border-error/30 rounded-xl text-error-dark text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            loading={loading}
            disabled={rating === 0}
            className="w-full"
            icon={Send}
          >
            Submit Rating
          </Button>
        </Card>

        {/* Skip Option */}
        <p className="text-center mt-4">
          <button
            onClick={handleViewHistory}
            className="text-stone-light hover:text-primary-600 text-sm transition-colors inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Skip and view history
          </button>
        </p>
      </div>
    </div>
  );
}

export default RatingForm;
