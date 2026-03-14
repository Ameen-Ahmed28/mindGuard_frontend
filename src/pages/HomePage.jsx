/**
 * Home Page - Landing page with app overview.
 * 
 * Design: Calming healthcare-focused UI with soft sage greens and lavender.
 * Features Unsplash images for visual appeal.
 * Optimized for users who may be experiencing stress or anxiety.
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Brain,
  Mic,
  TrendingUp,
  Shield,
  Heart,
  ChevronRight,
  CheckCircle,
  LogOut,
  Leaf,
  MessageCircle,
  Clock,
  Lock
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import { DISCLAIMER } from '../utils/constants';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

export function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, clearUser } = useUser();
  
  const handleLogout = () => {
    clearUser();
    localStorage.removeItem('token');
    navigate('/');
  };

  const features = [
    {
      icon: Brain,
      title: 'PHQ-9 Assessment',
      description: 'A validated 9-question screening tool trusted by healthcare professionals worldwide.',
      color: 'bg-primary-50 text-primary-600',
    },
    {
      icon: Mic,
      title: 'Voice Analysis',
      description: 'Optional AI-powered voice analysis adds another dimension to your assessment.',
      color: 'bg-secondary-50 text-secondary-600',
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your mental health journey over time with detailed history and trends.',
      color: 'bg-info-light text-info-dark',
    },
    {
      icon: Heart,
      title: 'Supportive Feedback',
      description: 'Receive personalized, compassionate feedback tailored to your results.',
      color: 'bg-warning-light text-warning-dark',
    },
  ];

  const steps = [
    { 
      step: 1, 
      title: 'Focus Exercise', 
      description: 'Start with a calming attention exercise',
      icon: Leaf,
    },
    { step: 2, 
      title: 'Questionnaire', 
      description: 'Answer 9 simple questions at your pace',
      icon: Brain,
    },
    { step: 3, 
      title: 'Voice Recording', 
      description: 'Optionally read a short paragraph',
      icon: Mic,
    },
    { step: 4, 
      title: 'Your Insights', 
      description: 'Receive personalized feedback',
      icon: Heart,
    },
  ];

  const privacyFeatures = [
    { text: 'Audio recordings are never stored', icon: Mic },
    { text: 'All data is encrypted and secure', icon: Lock },
    { text: 'No third-party data sharing', icon: Shield },
    { text: 'Request deletion anytime', icon: Clock },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Calming gradient with nature imagery */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        {/* Background gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-cream to-secondary-50" />
        
        {/* Decorative blurred circles */}
        <div className="absolute top-10 left-5 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-10 right-5 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '2s' }} />
        
        {/* Content */}
        <div className="relative max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left - Text content */}
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-primary-600 text-sm font-medium mb-6 shadow-soft">
                <Shield className="w-4 h-4" />
                Your privacy is protected
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-stone-dark mb-4 leading-tight">
                MindCheck
                <span className="block text-primary-600">Mental Health Screening</span>
              </h1>
              
              <p className="text-lg text-stone mb-8 max-w-lg">
                A compassionate mental health screening tool that combines proven assessment methods 
                with AI-powered voice analysis for deeper insights.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                {isAuthenticated ? (
                  <>
                    <Link to="/game">
                      <Button size="lg" icon={ChevronRight} iconPosition="right">
                        Start Assessment
                      </Button>
                    </Link>
                    <Link to="/history">
                      <Button variant="outline" size="lg">
                        View History
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/register">
                      <Button size="lg" icon={ChevronRight} iconPosition="right">
                        Get Started Free
                      </Button>
                    </Link>
                    <Link to="/privacy">
                      <Button variant="ghost" size="lg">
                        Learn More
                      </Button>
                    </Link>
                  </>
                )}
              </div>
              
              {isAuthenticated && user && (
                <div className="mt-6 flex items-center justify-center md:justify-start gap-4 p-3 bg-white/60 backdrop-blur-sm rounded-xl">
                  <p className="text-stone">
                    Welcome back, <span className="text-primary-600 font-semibold">{user.name}</span>!
                  </p>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-stone hover:text-primary-600 bg-white hover:bg-primary-50 rounded-lg transition-all shadow-soft"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
            
            {/* Right - Calming image */}
            <div className="hidden md:block relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop&q=80"
                  alt="Peaceful meditation and mindfulness"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-600/20 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-card max-w-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-xs text-stone-light">Trusted by</p>
                    <p className="font-semibold text-stone-dark">Healthcare Pros</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-stone-dark mb-3">
              How It Works
            </h2>
            <p className="text-stone max-w-lg mx-auto">
              A simple, guided process designed with your comfort in mind
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((item, index) => (
              <div key={item.step} className="relative group">
                <div className="card-interactive text-center h-full">
                  <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                    <item.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div className="text-xs font-medium text-primary-600 mb-2">Step {item.step}</div>
                  <h3 className="font-semibold text-stone-dark mb-2">{item.title}</h3>
                  <p className="text-sm text-stone-light">{item.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-primary-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Images */}
      <section className="py-16 px-4 bg-cream-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-stone-dark mb-3">
              Comprehensive Assessment
            </h2>
            <p className="text-stone max-w-lg mx-auto">
              Our multimodal approach combines traditional screening methods with modern AI technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl p-6 border border-cream-300 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex gap-4">
                  <div className={`p-3 rounded-xl ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-stone-dark mb-2">{feature.title}</h3>
                    <p className="text-stone-light text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Break - Calming Image */}
      <section className="relative py-0">
        <div className="h-64 md:h-80 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&h=400&fit=crop&q=80"
            alt="Peaceful nature scene"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/30 to-secondary-600/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <p className="text-xl md:text-2xl font-display font-medium max-w-2xl">
                "Taking care of your mental health is an act of self-love"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-3xl font-display font-bold text-stone-dark mb-3">
              Your Privacy Matters
            </h2>
            <p className="text-stone max-w-lg mx-auto">
              We take your privacy seriously. Here's how we protect your data.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {privacyFeatures.map((item, index) => (
              <div 
                key={index} 
                className="flex items-center gap-3 p-4 bg-cream-50 rounded-xl"
              >
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary-600" />
                </div>
                <span className="text-stone-dark font-medium">{item.text}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/privacy">
              <Button variant="ghost">Read our Privacy Policy</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-16 px-4 bg-cream-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-secondary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-secondary-600" />
            </div>
            <h2 className="text-3xl font-display font-bold text-stone-dark mb-3">
              User Feedback
            </h2>
            <p className="text-stone max-w-lg mx-auto">
              See what others are saying about their experience with MindCheck
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "The voice analysis feature gave me insights I hadn't considered before. Very helpful!",
                author: "Sarah M.",
                rating: 5
              },
              {
                quote: "Finally, a mental health tool that respects my privacy. The calming design made it easy to open up.",
                author: "James K.",
                rating: 5
              },
              {
                quote: "The personalized feedback helped me understand my patterns better. Highly recommend.",
                author: "Priya R.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-warning fill-warning" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-stone mb-4 italic">"{testimonial.quote}"</p>
                <p className="text-stone-light text-sm font-medium">— {testimonial.author}</p>
              </div>
            ))}
          </div>
          
          {isAuthenticated && (
            <div className="text-center mt-8">
              <p className="text-stone mb-4">Have you completed an assessment? Share your thoughts!</p>
              <Link to="/history">
                <Button variant="outline">View Your Assessment History</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Disclaimer - Soft, non-intrusive */}
      <section className="py-6 px-4 bg-warning-light/20 border-y border-warning-light">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-stone text-sm">
            <span className="font-medium">ℹ️</span> {DISCLAIMER}
          </p>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 px-4 bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-card text-center relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary-50 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-8 h-8 text-primary-600" />
                </div>
                
                <h2 className="text-2xl md:text-3xl font-display font-bold text-stone-dark mb-4">
                  Ready to Check In?
                </h2>
                <p className="text-stone mb-8 max-w-md mx-auto">
                  Take the first step towards understanding your mental health better.
                  It only takes a few minutes, and your data stays private.
                </p>
                <Link to="/register">
                  <Button size="lg" icon={ChevronRight} iconPosition="right">
                    Start Your Assessment
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default HomePage;
