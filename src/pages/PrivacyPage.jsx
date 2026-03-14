/**
 * Privacy Page - Shows privacy notice and disclaimer.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Heart, AlertTriangle, Database, UserCheck } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export function PrivacyPage() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2 text-stone-dark">Privacy & Data Protection</h1>
          <p className="text-stone">
            Your privacy and safety are our top priorities
          </p>
        </div>

        {/* Important Disclaimer */}
        <Card className="mb-6 border-warning/30 bg-warning/5">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-warning flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-warning mb-2">
                Important Disclaimer
              </h2>
              <p className="text-stone-dark">
                This tool is for <strong>screening purposes only</strong> and is
                <strong> not a clinical diagnosis</strong>. The PHQ-9 questionnaire
                is a validated screening tool, but results should be interpreted by
                a qualified healthcare professional.
              </p>
              <p className="text-stone-dark mt-2">
                If you are experiencing a mental health crisis or having thoughts
                of self-harm, please contact emergency services or a crisis helpline
                immediately.
              </p>
            </div>
          </div>
        </Card>

        {/* Crisis Resources */}
        <Card className="mb-6 border-error/30 bg-error/5">
          <h2 className="text-lg font-semibold text-error mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Crisis Resources (India)
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-white/50 rounded-lg">
              <p className="font-semibold text-stone-dark">KIRAN Mental Health Helpline</p>
              <p className="text-2xl font-bold text-primary">1800-599-0019</p>
              <p className="text-sm text-stone">Available 24/7</p>
            </div>
            <div className="p-3 bg-white/50 rounded-lg">
              <p className="font-semibold text-stone-dark">iCall (Tata Institute of Social Sciences)</p>
              <p className="text-xl font-bold text-primary">9152987821</p>
              <p className="text-sm text-stone">Mon-Sat, 8 AM - 10 PM</p>
            </div>
            <div className="p-3 bg-white/50 rounded-lg">
              <p className="font-semibold text-stone-dark">Vandrevala Foundation</p>
              <p className="text-xl font-bold text-primary">1860-2662-345 / 1800-2333-333</p>
              <p className="text-sm text-stone">Available 24/7</p>
            </div>
          </div>
        </Card>

        {/* Data Collection */}
        <Card className="mb-6" title="Data We Collect" icon={Database}>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <p className="font-semibold text-stone-dark">User Information</p>
                <p className="text-stone text-sm">
                  Your name (optional) and unique user ID for tracking your assessment history.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <p className="font-semibold text-stone-dark">PHQ-9 Responses</p>
                <p className="text-stone text-sm">
                  Your answers to the 9-question screening tool and calculated scores.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <p className="font-semibold text-stone-dark">Voice Emotion Analysis</p>
                <p className="text-stone text-sm">
                  Only the detected emotion label and confidence score.
                  <strong> Raw audio is NOT stored</strong>.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <p className="font-semibold text-stone-dark">Feedback Ratings</p>
                <p className="text-stone text-sm">
                  Your ratings (1-5 stars) and optional comments about the AI feedback.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Privacy Principles */}
        <Card className="mb-6" title="Our Privacy Principles" icon={UserCheck}>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-white/50 rounded-lg">
              <Lock className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-stone-dark mb-1">Data Security</h3>
              <p className="text-sm text-stone">
                All data is stored securely using industry-standard encryption and
                access controls.
              </p>
            </div>
            <div className="p-4 bg-white/50 rounded-lg">
              <Shield className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-stone-dark mb-1">No Audio Storage</h3>
              <p className="text-sm text-stone">
                Voice recordings are processed in real-time and immediately discarded.
                Only emotion labels are saved.
              </p>
            </div>
            <div className="p-4 bg-white/50 rounded-lg">
              <Heart className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-stone-dark mb-1">Your Control</h3>
              <p className="text-sm text-stone">
                You can view your complete assessment history at any time through
                the dashboard.
              </p>
            </div>
            <div className="p-4 bg-white/50 rounded-lg">
              <AlertTriangle className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-stone-dark mb-1">Not for Diagnosis</h3>
              <p className="text-sm text-stone">
                This tool provides screening only. Always consult a healthcare
                professional for diagnosis.
              </p>
            </div>
          </div>
        </Card>

        {/* How We Use Data */}
        <Card className="mb-6" title="How We Use Your Data">
          <ul className="space-y-2 text-stone-dark">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Generate personalized feedback using AI (Groq API)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Track your mental health trends over time
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Improve our services through aggregated analytics
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Provide appropriate risk-level recommendations
            </li>
          </ul>
        </Card>

        {/* Technical Details */}
        <Card className="mb-6" title="Technical Implementation">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-stone">Database</span>
              <span className="text-stone-dark">SQLite with SQLAlchemy ORM</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-stone">Backend</span>
              <span className="text-stone-dark">FastAPI (Python)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-stone">Voice Analysis</span>
              <span className="text-stone-dark">HuggingFace Transformers</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-stone">AI Feedback</span>
              <span className="text-stone-dark">Groq API (LLM)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-stone">Data Retention</span>
              <span className="text-stone-dark">Stored locally, user-controlled</span>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button variant="outline">
              Back to Home
            </Button>
          </Link>
          <Link to="/register">
            <Button>
              Start Assessment
            </Button>
          </Link>
        </div>

        {/* Footer Note */}
        <p className="text-center text-stone text-sm mt-8">
          Last updated: March 2024 | Version 1.0
        </p>
      </div>
    </div>
  );
}

export default PrivacyPage;
