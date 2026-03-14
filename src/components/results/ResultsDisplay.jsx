/**
 * Results Display Component.
 * Shows assessment results with AI-generated feedback.
 * 
 * Design: Calming healthcare-focused UI with dark text for readability.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  AlertTriangle,
  ArrowRight,
  Heart,
  Brain,
  Mic
} from 'lucide-react';
import { assessmentApi } from '../../services/api';
import { useUser } from '../../context/UserContext';
import { 
  SEVERITY_LEVELS, 
  RISK_LEVELS, 
  TREND_TYPES,
  CRISIS_HELPLINE 
} from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';
import Loading from '../common/Loading';

export function ResultsDisplay() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);

  useEffect(() => {
    submitAssessment();
  }, []);

  const submitAssessment = async () => {
    // Get data from session storage
    const phqScore = parseInt(sessionStorage.getItem('phq9_score') || '0', 10);
    const emotion = sessionStorage.getItem('voice_emotion') || null;
    const confidence = parseFloat(sessionStorage.getItem('voice_confidence') || '0');

    if (!user?.id) {
      navigate('/register');
      return;
    }

    try {
      setLoading(true);
      const response = await assessmentApi.submit({
        user_id: user.id,
        phq_score: phqScore,
        emotion: emotion,
        confidence: confidence || null,
      });
      
      setResults(response);
      
      // Clear session storage
      sessionStorage.removeItem('phq9_score');
      sessionStorage.removeItem('phq9_responses');
      sessionStorage.removeItem('voice_emotion');
      sessionStorage.removeItem('voice_confidence');
      
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRate = () => {
    if (results) {
      sessionStorage.setItem('assessment_id', results.assessment_id);
    }
    navigate('/rating');
  };

  const handleViewHistory = () => {
    navigate('/history');
  };

  const getSeverityInfo = (severity) => {
    return SEVERITY_LEVELS[severity] || SEVERITY_LEVELS.minimal;
  };

  const getRiskInfo = (riskLevel) => {
    return RISK_LEVELS[riskLevel] || RISK_LEVELS.low;
  };

  const getTrendInfo = (trend) => {
    return TREND_TYPES[trend] || TREND_TYPES.first_assessment;
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'significant_improvement':
      case 'mild_improvement':
        return TrendingDown;
      case 'worsening':
        return TrendingUp;
      default:
        return Minus;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Analyzing your responses..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md text-center shadow-card">
          <AlertTriangle className="w-12 h-12 text-error mx-auto mb-4" />
          <h2 className="text-xl font-bold text-stone-dark mb-2">Something went wrong</h2>
          <p className="text-stone mb-6">{error}</p>
          <Button onClick={() => navigate('/game')}>Try Again</Button>
        </Card>
      </div>
    );
  }

  if (!results) return null;

  const severityInfo = getSeverityInfo(results.severity);
  const riskInfo = getRiskInfo(results.risk_level);
  const trendInfo = getTrendInfo(results.trend);
  const TrendIcon = getTrendIcon(results.trend);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-stone-dark mb-2">Your Assessment Results</h1>
          <p className="text-stone">
            Based on your PHQ-9 responses and voice analysis
          </p>
        </div>

        {/* Crisis Message */}
        {results.crisis_message && (
          <div className="mb-6 p-4 bg-error-light border border-error/30 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-error flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-error-dark mb-1">Important</p>
                <p className="text-stone-dark">{results.crisis_message}</p>
              </div>
            </div>
          </div>
        )}

        {/* Score Overview */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {/* PHQ-9 Score */}
          <Card className="shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary-50 rounded-lg">
                <Brain className="w-5 h-5 text-primary-600" />
              </div>
              <span className="text-sm text-stone-light">PHQ-9 Score</span>
            </div>
            <div className="text-3xl font-bold text-stone-dark mb-1">
              {results.severity === 'severe' || results.severity === 'moderately_severe' ? (
                <span className="text-error">{results.severity === 'severe' ? results.severity.charAt(0).toUpperCase() + results.severity.slice(1) : 'Mod. Severe'}</span>
              ) : (
                <span className="capitalize">{results.severity.replace('_', ' ')}</span>
              )}
            </div>
            <p className="text-sm text-stone-light">
              Score: {results.phq_score}/27
            </p>
          </Card>

          {/* Risk Level */}
          <Card className="shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${
                riskInfo.color === 'error' ? 'bg-error-light' :
                riskInfo.color === 'warning' ? 'bg-warning-light' : 'bg-success-light'
              }`}>
                <Heart className={`w-5 h-5 ${
                  riskInfo.color === 'error' ? 'text-error' :
                  riskInfo.color === 'warning' ? 'text-warning' : 'text-success'
                }`} />
              </div>
              <span className="text-sm text-stone-light">Risk Level</span>
            </div>
            <div className={`text-3xl font-bold ${
              riskInfo.color === 'error' ? 'text-error' :
              riskInfo.color === 'warning' ? 'text-warning' : 'text-success'
            }`}>
              {riskInfo.label}
            </div>
            <p className="text-sm text-stone-light">{riskInfo.description}</p>
          </Card>

          {/* Trend */}
          <Card className="shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${
                trendInfo.color === 'success' ? 'bg-success-light' :
                trendInfo.color === 'warning' ? 'bg-warning-light' : 'bg-cream-200'
              }`}>
                <TrendIcon className={`w-5 h-5 ${
                  trendInfo.color === 'success' ? 'text-success' :
                  trendInfo.color === 'warning' ? 'text-warning' : 'text-stone-light'
                }`} />
              </div>
              <span className="text-sm text-stone-light">Trend</span>
            </div>
            <div className={`text-xl font-bold ${
              trendInfo.color === 'success' ? 'text-success' :
              trendInfo.color === 'warning' ? 'text-warning' : 'text-stone-dark'
            }`}>
              {trendInfo.label}
            </div>
            <p className="text-sm text-stone-light">Compared to last assessment</p>
          </Card>
        </div>

        {/* AI Feedback */}
        <Card className="mb-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-secondary-50 rounded-lg">
              <FileText className="w-5 h-5 text-secondary-600" />
            </div>
            <h2 className="text-lg font-semibold text-stone-dark">Personalized Feedback</h2>
          </div>
          <div className="prose max-w-none">
            <p className="text-stone-dark leading-relaxed whitespace-pre-line">
              {results.feedback_text.split(/(\*\*[^*]+\*\*)/).map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                  return <strong key={index}>{part.slice(2, -2)}</strong>;
                }
                return part;
              })}
            </p>
          </div>
        </Card>

        {/* Severity Details */}
        <Card className="mb-6 shadow-card">
          <h3 className="text-lg font-semibold text-stone-dark mb-4">Understanding Your Score</h3>
          <div className="space-y-3">
            {Object.entries(SEVERITY_LEVELS).map(([key, info]) => (
              <div
                key={key}
                className={`p-3 rounded-xl border-2 ${
                  key === results.severity
                    ? 'border-primary bg-primary-50'
                    : 'border-cream-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`font-medium ${
                      key === results.severity ? 'text-primary-600' : 'text-stone-dark'
                    }`}>
                      {info.label}
                    </span>
                    <span className="text-stone-light text-sm ml-2">
                      (Score {info.range})
                    </span>
                  </div>
                  {key === results.severity && (
                    <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">
                      Your result
                    </span>
                  )}
                </div>
                <p className="text-sm text-stone mt-1">{info.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={handleRate} icon={ArrowRight} iconPosition="right">
            Rate This Feedback
          </Button>
          <Button variant="outline" onClick={handleViewHistory}>
            View History
          </Button>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-stone-light text-xs mt-8">
          This assessment is a screening tool and not a clinical diagnosis.
          Please consult a healthcare professional for proper evaluation.
        </p>
      </div>
    </div>
  );
}

export default ResultsDisplay;
