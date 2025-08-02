"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { Check, Star, Zap } from 'lucide-react';

const SubscriptionPage = () => {
    const handleSubscribe = (plan: string) => {
        // This will be connected to your payment system
        console.log(`Subscribing to ${plan} plan`);
        // For now, you can redirect to a payment processor or show a modal
        alert(`You selected the ${plan} plan. Payment integration coming soon!`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-muted via-white to-accent/5">
            <Header />

            <main className="container-custom py-16">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Choose Your <span className="text-gradient">AI Assistant</span> Plan
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Unlock the full potential of our AI-powered chatbot with advanced features,
                        priority support, and unlimited document analysis capabilities.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

                    {/* Basic Plan */}
                    <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300">
                        <div className="mb-8">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-petrol-50 rounded-lg mr-3">
                                    <Zap className="w-6 h-6 text-petrol-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Basic Plan</h3>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">$9</span>
                                <span className="text-gray-600 ml-2">/month</span>
                            </div>
                            <p className="text-gray-600 mb-6">
                                Perfect for individuals and small teams getting started with AI assistance.
                            </p>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-semibold text-gray-900 mb-4">What's included:</h4>
                            <ul className="space-y-3">
                                {[
                                    "Up to 1,000 AI conversations per month",
                                    "Basic document analysis (up to 5 files)",
                                    "Standard response time",
                                    "Email support",
                                    "Basic file formats support (PDF, TXT, DOC)",
                                    "Chat history storage (30 days)",
                                    "Mobile-friendly interface"
                                ].map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <Check className="w-5 h-5 text-petrol-600 mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            onClick={() => handleSubscribe('Basic')}
                            variant="outline"
                            size="lg"
                            className="w-full"
                        >
                            Get Started with Basic
                        </Button>
                    </div>

                    {/* Pro Plan - Popular */}
                    <div className="relative bg-white rounded-2xl shadow-xl border-2 border-accent p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                        {/* Popular Badge */}
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                            <div className="bg-gradient-to-r from-accent to-petrol-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center shadow-lg">
                                <Star className="w-4 h-4 mr-2 fill-current" />
                                Most Popular
                            </div>
                        </div>

                        <div className="mb-8 pt-4">
                            <div className="flex items-center mb-4">
                                <div className="p-2 bg-gradient-to-r from-accent to-petrol-600 rounded-lg mr-3">
                                    <Star className="w-6 h-6 text-white fill-current" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Pro Plan</h3>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">$29</span>
                                <span className="text-gray-600 ml-2">/month</span>
                                <div className="text-sm text-accent font-medium mt-1">Save 20% annually</div>
                            </div>
                            <p className="text-gray-600 mb-6">
                                Ideal for power users, professionals, and growing teams who need advanced AI capabilities.
                            </p>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-semibold text-gray-900 mb-4">Everything in Basic, plus:</h4>
                            <ul className="space-y-3">
                                {[
                                    "Unlimited AI conversations",
                                    "Advanced document analysis (unlimited files)",
                                    "Priority response time (2x faster)",
                                    "Priority email & chat support",
                                    "Extended file format support (Excel, PPT, Images)",
                                    "Unlimited chat history storage",
                                    "Advanced AI models access",
                                    "Bulk document processing",
                                    "Custom AI training on your documents",
                                    "API access for integrations",
                                    "Team collaboration features",
                                    "Advanced analytics dashboard"
                                ].map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <Check className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            onClick={() => handleSubscribe('Pro')}
                            variant="default"
                            size="lg"
                            className="w-full bg-gradient-to-r from-accent to-petrol-600 hover:from-accent/90 hover:to-petrol-700"
                        >
                            Upgrade to Pro
                        </Button>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-20 max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Frequently Asked Questions
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h3>
                                <p className="text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
                                <p className="text-gray-600">We accept all major credit cards, PayPal, and bank transfers for annual plans.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h3>
                                <p className="text-gray-600">Yes! New users get a 7-day free trial of the Pro plan to explore all features.</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">What happens to my data if I cancel?</h3>
                                <p className="text-gray-600">Your data is safely stored for 30 days after cancellation, giving you time to export or reactivate.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Do you offer team discounts?</h3>
                                <p className="text-gray-600">Yes, we offer special pricing for teams of 5 or more users. Contact us for custom quotes.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-2">Is my data secure?</h3>
                                <p className="text-gray-600">Absolutely. We use enterprise-grade encryption and comply with GDPR and SOC 2 standards.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-20 text-center bg-gradient-to-r from-petrol-600 to-accent rounded-2xl p-12 text-white">
                    <h2 className="text-3xl font-bold mb-4">Ready to supercharge your productivity?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of users who have transformed their workflow with our AI assistant.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => handleSubscribe('Pro')}
                            variant="secondary"
                            size="lg"
                            className="bg-white text-petrol-600 hover:bg-gray-100"
                        >
                            Start Free Trial
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="border-white text-white hover:bg-white hover:text-petrol-600"
                        >
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SubscriptionPage;