/**
 * Voice Recorder Component.
 * Records audio for emotion detection analysis.
 * 
 * Design: Calming healthcare-focused UI with dark text for readability.
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Square, RotateCcw, ArrowRight, Volume2, AlertCircle, CheckCircle } from 'lucide-react';
import { voiceApi } from '../../services/api';
import { VOICE_RECORDING_PARAGRAPH, VOICE_RECORDING } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';
import Loading from '../common/Loading';

export function VoiceRecorder() {
  const navigate = useNavigate();
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const mimeTypeRef = useRef('audio/webm'); // Store the MIME type for blob creation
  const recordingTimeRef = useRef(0); // Track recording time in ref to avoid stale closure
  
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0); // Store final recording duration
  const [audioBlob, setAudioBlob] = useState(null);
  const [emotionResult, setEmotionResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [permissionDenied, setPermissionDenied] = useState(false);

  const { maxDuration, minDuration } = VOICE_RECORDING;

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // Start recording
  const startRecording = useCallback(async () => {
    try {
      setError('');
      setEmotionResult(null);
      setAudioBlob(null);
      setFinalDuration(0);
      
      console.log('Requesting microphone access...');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('Microphone access granted, audio tracks:', stream.getAudioTracks().length);
      
      // Check supported MIME types
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : '';
      
      console.log('Using MIME type:', mimeType);
      
      if (!mimeType) {
        throw new Error('No supported audio format found');
      }
      
      // Store the MIME type for later use
      mimeTypeRef.current = mimeType;
      
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType,
        audioBitsPerSecond: 128000
      });
      
      chunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        console.log('ondataavailable event, data size:', e.data.size);
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        console.log('onstop event, chunks count:', chunksRef.current.length);
        const blob = new Blob(chunksRef.current, { type: mimeTypeRef.current });
        console.log('Recording complete, blob size:', blob.size, 'type:', mimeTypeRef.current);
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorderRef.current.onerror = (event) => {
        console.error('MediaRecorder error:', event.error);
        setError('Recording error: ' + event.error.message);
      };
      
      // Start recording with timeslice to ensure data is captured
      mediaRecorderRef.current.start(1000); // Capture data every second
      console.log('MediaRecorder started, state:', mediaRecorderRef.current.state);
      setIsRecording(true);
      setRecordingTime(0);
      recordingTimeRef.current = 0;
      
      // Start timer (no auto-stop - user must manually stop)
      timerRef.current = setInterval(() => {
        recordingTimeRef.current += 1;
        setRecordingTime(recordingTimeRef.current);
      }, 1000);
      
    } catch (err) {
      console.error('Error accessing microphone:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionDenied(true);
        setError('Microphone access denied. Please allow microphone access to use this feature.');
      } else {
        setError('Failed to access microphone. Please try again.');
      }
    }
  }, [maxDuration]);

  // Stop recording
  const stopRecording = useCallback(() => {
    console.log('stopRecording called, state:', mediaRecorderRef.current?.state);
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      console.log('Stopping MediaRecorder...');
      const duration = recordingTimeRef.current;
      console.log('Recording duration:', duration);
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setFinalDuration(duration);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, []);

  // Analyze audio
  const analyzeAudio = async () => {
    if (!audioBlob) return;
    
    if (finalDuration < minDuration) {
      setError(`Recording too short. Please record at least ${minDuration} seconds.`);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const result = await voiceApi.analyze(audioBlob);
      setEmotionResult(result);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze audio. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle continue
  const handleContinue = () => {
    // Store emotion result in session storage
    if (emotionResult) {
      sessionStorage.setItem('voice_emotion', emotionResult.emotion);
      sessionStorage.setItem('voice_confidence', emotionResult.confidence.toString());
    }
    
    // Navigate to results page
    navigate('/results');
  };

  // Skip voice recording
  const handleSkip = () => {
    sessionStorage.removeItem('voice_emotion');
    sessionStorage.removeItem('voice_confidence');
    navigate('/results');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-50 rounded-full text-secondary-600 text-sm font-medium mb-4">
            <Volume2 className="w-4 h-4" />
            Voice Analysis
          </div>
          <h1 className="text-3xl font-display font-bold text-stone-dark mb-2">Voice Emotion Detection</h1>
          <p className="text-stone">
            Read the paragraph below aloud. Our AI will analyze your voice for emotional patterns.
          </p>
        </div>

        {/* Reading Paragraph */}
        <Card className="mb-6 shadow-card">
          <h3 className="text-sm font-medium text-stone-light mb-3">Please read this paragraph:</h3>
          <p className="text-lg text-stone-dark leading-relaxed italic bg-cream-50 p-4 rounded-xl">
            "{VOICE_RECORDING_PARAGRAPH}"
          </p>
        </Card>

        {/* Recording Controls */}
        <Card className="mb-6 shadow-card">
          <div className="flex flex-col items-center">
            {/* Recording Button */}
            <div className="relative mb-6">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={loading || permissionDenied}
                className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-soft ${
                  isRecording
                    ? 'bg-error hover:bg-red-600 animate-pulse'
                    : 'bg-primary hover:bg-primary-600'
                } ${permissionDenied ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isRecording ? (
                  <Square className="w-8 h-8 text-white" />
                ) : (
                  <Mic className="w-10 h-10 text-white" />
                )}
              </button>
              
              {/* Recording indicator */}
              {isRecording && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-error rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">●</span>
                </div>
              )}
            </div>

            {/* Timer */}
            <div className="text-center mb-4">
              <span className="text-3xl font-mono font-bold text-stone-dark">
                {formatTime(recordingTime)}
              </span>
            </div>

            {/* Instructions */}
            <p className="text-stone text-sm text-center">
              {isRecording
                ? 'Recording... Click the stop button when done.'
                : audioBlob
                ? 'Recording complete. Click "Analyze" to process your voice.'
                : 'Click the microphone button to start recording.'}
            </p>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-error-light border border-error/30 rounded-xl text-error-dark text-sm mt-4 w-full">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Emotion Result */}
            {emotionResult && (
              <div className="mt-6 p-4 bg-success-50 border border-success/30 rounded-xl w-full">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span className="font-medium text-success-dark">Analysis Complete</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-stone-light">Detected Emotion:</p>
                    <p className="text-xl font-bold text-stone-dark capitalize">{emotionResult.emotion}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-stone-light">Confidence:</p>
                    <p className="text-xl font-bold text-primary-600">
                      {(emotionResult.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {audioBlob && !emotionResult && (
            <Button
              onClick={analyzeAudio}
              loading={loading}
              disabled={loading || finalDuration < minDuration}
            >
              Analyze Voice
            </Button>
          )}
          
          {audioBlob && !emotionResult && (
            <Button variant="outline" onClick={startRecording} icon={RotateCcw}>
              Re-record
            </Button>
          )}
          
          {emotionResult && (
            <Button onClick={handleContinue} icon={ArrowRight} iconPosition="right">
              View Results
            </Button>
          )}
          
          {!isRecording && !audioBlob && (
            <Button variant="ghost" onClick={handleSkip}>
              Skip Voice Recording
            </Button>
          )}
        </div>

        {/* Privacy Note */}
        <p className="text-center text-stone-light text-xs mt-8">
          🔒 Your audio is processed in real-time and is NOT stored on our servers.
          Only the detected emotion label is saved.
        </p>
      </div>
    </div>
  );
}

export default VoiceRecorder;
