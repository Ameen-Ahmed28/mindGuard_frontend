/**
 * PHQ-9 Questionnaire Form Component.
 * 
 * Design: Calming healthcare-focused UI with dark text for readability.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';
import { PHQ9_QUESTIONS, RESPONSE_OPTIONS } from '../../utils/constants';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import Card from '../common/Card';

export function PHQ9Form() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState(Array(9).fill(null));
  const [error, setError] = useState('');

  const currentQ = PHQ9_QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / PHQ9_QUESTIONS.length) * 100;

  const handleResponse = (value) => {
    const newResponses = [...responses];
    newResponses[currentQuestion] = value;
    setResponses(newResponses);
    setError('');

    // Auto-advance after selection
    setTimeout(() => {
      if (currentQuestion < PHQ9_QUESTIONS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (responses[currentQuestion] === null) {
      setError('Please select an answer before continuing');
      return;
    }
    
    if (currentQuestion < PHQ9_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    // Check if all questions are answered
    if (responses.some(r => r === null)) {
      setError('Please answer all questions before submitting');
      return;
    }

    // Calculate total score
    const totalScore = responses.reduce((sum, r) => sum + r, 0);
    
    // Store in session storage for the next step
    sessionStorage.setItem('phq9_score', totalScore.toString());
    sessionStorage.setItem('phq9_responses', JSON.stringify(responses));
    
    // Navigate to voice recording
    navigate('/voice');
  };

  const totalScore = responses.reduce((sum, r) => sum + (r || 0), 0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full text-primary-600 text-sm font-medium mb-4">
            <ClipboardList className="w-4 h-4" />
            PHQ-9 Questionnaire
          </div>
          <h1 className="text-3xl font-display font-bold text-stone-dark mb-2">Depression Screening</h1>
          <p className="text-stone">
            Over the last 2 weeks, how often have you been bothered by these problems?
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <ProgressBar value={progress} max={100} color="primary" />
          <p className="text-center text-sm text-stone-light mt-2">
            Question {currentQuestion + 1} of {PHQ9_QUESTIONS.length}
          </p>
        </div>

        {/* Question Card */}
        <Card className="mb-6 shadow-card">
          <div className="mb-6">
            <span className="text-sm text-primary-600 font-semibold">Question {currentQuestion + 1}</span>
            <h2 className="text-xl font-bold text-stone-dark mt-2">
              {currentQ.question}
            </h2>
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-error-light border border-error/30 rounded-xl text-error-dark text-sm mb-4">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Response Options */}
          <div className="space-y-3">
            {RESPONSE_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleResponse(option.value)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  responses[currentQuestion] === option.value
                    ? 'border-primary bg-primary-50 text-stone-dark'
                    : 'border-cream-300 bg-white text-stone-dark hover:border-primary-300 hover:bg-primary-50/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.label}</span>
                  <span className={`text-sm font-medium ${
                    responses[currentQuestion] === option.value
                      ? 'text-primary-600'
                      : 'text-stone-light'
                  }`}>
                    ({option.value} point{option.value !== 1 ? 's' : ''})
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Current Score Preview */}
        <div className="text-center mb-6 p-4 bg-white rounded-xl shadow-soft">
          <span className="text-stone text-sm">Current Score: </span>
          <span className="text-xl font-bold text-primary-600">{totalScore}/27</span>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            icon={ChevronLeft}
          >
            Previous
          </Button>

          {currentQuestion < PHQ9_QUESTIONS.length - 1 ? (
            <Button onClick={handleNext} icon={ChevronRight} iconPosition="right">
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} icon={ChevronRight} iconPosition="right">
              Continue to Voice Recording
            </Button>
          )}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-stone-light text-xs mt-8">
          This questionnaire is a screening tool and not a diagnostic instrument.
          Results should be discussed with a healthcare professional.
        </p>
      </div>
    </div>
  );
}

export default PHQ9Form;
