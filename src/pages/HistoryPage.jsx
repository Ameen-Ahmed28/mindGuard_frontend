/**
 * History Page - Shows assessment history with trend chart.
 * 
 * Design: Calming healthcare-focused UI with dark text for readability.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { History as HistoryIcon, TrendingUp, Calendar, ChevronRight, AlertCircle } from 'lucide-react';
import { assessmentApi } from '../services/api';
import { useUser } from '../context/UserContext';
import { SEVERITY_LEVELS, RISK_LEVELS, TREND_TYPES } from '../utils/constants';
import HistoryChart from '../components/history/HistoryChart';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';

export function HistoryPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useUser();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [history, setHistory] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/register');
      return;
    }
    
    fetchHistory();
  }, [isAuthenticated, user]);

  const fetchHistory = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const response = await assessmentApi.getHistory(user.id);
      setHistory(response);
    } catch (err) {
      setError('Failed to load history. Please try again.');
    } finally {
      setLoading(false);
    }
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Loading your history..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-stone-dark mb-2">Assessment History</h1>
            <p className="text-stone">
              Track your mental health journey over time
            </p>
          </div>
          <Link to="/game">
            <Button icon={ChevronRight} iconPosition="right">
              New Assessment
            </Button>
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-light border border-error/30 rounded-xl text-error-dark flex items-center gap-3">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {history && (
          <>
            {/* Trend Chart */}
            {history.assessments.length > 0 && (
              <Card className="mb-6 shadow-card" title="PHQ-9 Score Trend" icon={TrendingUp}>
                <HistoryChart assessments={history.assessments} />
              </Card>
            )}

            {/* Stats Summary */}
            {history.assessments.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card className="shadow-card">
                  <p className="text-sm text-stone-light mb-1">Total Assessments</p>
                  <p className="text-2xl font-bold text-stone-dark">
                    {history.assessments.length}
                  </p>
                </Card>
                <Card className="shadow-card">
                  <p className="text-sm text-stone-light mb-1">Latest Score</p>
                  <p className="text-2xl font-bold text-primary-600">
                    {history.assessments[0]?.phq_score}/27
                  </p>
                </Card>
                <Card className="shadow-card">
                  <p className="text-sm text-stone-light mb-1">Average Score</p>
                  <p className="text-2xl font-bold text-stone-dark">
                    {Math.round(
                      history.assessments.reduce((sum, a) => sum + a.phq_score, 0) /
                        history.assessments.length
                    )}
                  </p>
                </Card>
                <Card className="shadow-card">
                  <p className="text-sm text-stone-light mb-1">Ratings Given</p>
                  <p className="text-2xl font-bold text-stone-dark">
                    {history.ratings.length}
                  </p>
                </Card>
              </div>
            )}

            {/* Assessment List */}
            <Card className="shadow-card" title="Assessment Records" icon={HistoryIcon}>
              {history.assessments.length === 0 ? (
                <div className="text-center py-8">
                  <HistoryIcon className="w-12 h-12 text-stone-light mx-auto mb-4" />
                  <p className="text-stone mb-4">No assessments yet</p>
                  <Link to="/game">
                    <Button>Start Your First Assessment</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.assessments.map((assessment) => {
                    const severityInfo = getSeverityInfo(assessment.severity);
                    const riskInfo = getRiskInfo(assessment.risk_level);
                    const trendInfo = getTrendInfo(assessment.trend);

                    return (
                      <div
                        key={assessment.id}
                        className="p-4 bg-white rounded-xl border-2 border-cream-300 hover:border-primary-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-stone-light" />
                            <span className="text-sm text-stone">
                              {formatDate(assessment.created_at)}
                            </span>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            severityInfo.color === 'error' ? 'bg-error-light text-error-dark' :
                            severityInfo.color === 'warning' ? 'bg-warning-light text-warning-dark' :
                            severityInfo.color === 'success' ? 'bg-success-light text-success-dark' : 
                            'bg-primary-50 text-primary-600'
                          }`}>
                            {severityInfo.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-stone-light">Score</p>
                            <p className="font-semibold text-stone-dark">{assessment.phq_score}/27</p>
                          </div>
                          <div>
                            <p className="text-stone-light">Risk Level</p>
                            <p className={`font-semibold ${
                              riskInfo.color === 'error' ? 'text-error' :
                              riskInfo.color === 'warning' ? 'text-warning' : 'text-success'
                            }`}>
                              {riskInfo.label}
                            </p>
                          </div>
                          <div>
                            <p className="text-stone-light">Trend</p>
                            <p className={`font-semibold ${
                              trendInfo.color === 'success' ? 'text-success' :
                              trendInfo.color === 'warning' ? 'text-warning' : 'text-stone-dark'
                            }`}>
                              {trendInfo.label}
                            </p>
                          </div>
                          {assessment.emotion && (
                            <div>
                              <p className="text-stone-light">Emotion</p>
                              <p className="font-semibold text-secondary-600 capitalize">
                                {assessment.emotion}
                              </p>
                            </div>
                          )}
                        </div>

                        {assessment.feedback && (
                          <div className="mt-3 pt-3 border-t border-cream-300">
                            <p className="text-sm text-stone line-clamp-2">
                              {assessment.feedback}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </>
        )}

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link to="/" className="text-stone-light hover:text-primary-600 text-sm transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HistoryPage;
