import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  HelpCircle, 
  FileText, 
  ExternalLink,
  Building,
  Globe,
  Shield
} from 'lucide-react';

const Footer: React.FC = () => {
  const [showFAQ, setShowFAQ] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const faqs = [
    {
      question: "What is the minimum order quantity (MOQ)?",
      answer: "All products have a minimum order quantity of 50 units to qualify for our B2B bulk pricing and wholesale rates."
    },
    {
      question: "How do bulk discounts work?",
      answer: "We automatically apply a 5% bulk discount to all orders. Additional volume discounts are available for orders over $10,000."
    },
    {
      question: "What payment terms do you offer?",
      answer: "We offer NET 30 payment terms for verified business accounts. New customers can pay via credit card, debit card, or digital payment methods."
    },
    {
      question: "How does the AI recommendation system work?",
      answer: "Our AI analyzes your purchase history, browsing patterns, and market trends to suggest products that align with your business needs and customer preferences."
    },
    {
      question: "Can I track my orders in real-time?",
      answer: "Yes, all orders include real-time tracking. You'll receive updates via email and can monitor progress in your account dashboard."
    }
  ];

  const terms = [
    {
      section: "Business Terms",
      content: "Zero Latency operates as a B2B marketplace exclusively for verified business customers. All transactions are subject to business-to-business commercial terms."
    },
    {
      section: "Minimum Order Requirements",
      content: "All products require a minimum order quantity (MOQ) of 50 units. This policy ensures efficient supply chain management and competitive bulk pricing."
    },
    {
      section: "Payment Terms",
      content: "NET 30 payment terms available for approved business accounts. New customers must pay at time of order. All payments are processed securely through encrypted channels."
    },
    {
      section: "Shipping & Delivery",
      content: "Standard shipping is 5-7 business days. Express shipping available for additional cost. Orders over $500 qualify for free shipping within the continental US."
    },
    {
      section: "Returns & Exchanges",
      content: "Returns accepted within 30 days for unused items in original packaging. Custom or personalized items are non-returnable. Return shipping costs apply unless items are defective."
    },
    {
      section: "Privacy & Data Protection",
      content: "We protect your business information with enterprise-grade security. Data is used only for order processing, recommendations, and account management."
    }
  ];

  return (
    <>
      <footer className="bg-muted/30 border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">ZL</span>
                </div>
                <h3 className="text-lg font-bold">Zero Latency</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Your premium B2B fashion marketplace for bulk orders, personalized recommendations, and real-time inventory management.
              </p>
              <div className="flex space-x-2">
                <Badge variant="secondary">B2B Marketplace</Badge>
                <Badge variant="outline">Enterprise Ready</Badge>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h4 className="font-semibold">Contact Information</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">Email Support</p>
                    <button 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      onClick={() => window.location.href = 'mailto:support@zerolatency.com'}
                    >
                      support@zerolatency.com
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">Business Line</p>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">Headquarters</p>
                    <p className="text-muted-foreground">New York, NY</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-muted-foreground">Mon-Fri: 9AM-6PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="justify-start h-auto p-0 text-sm"
                  onClick={() => setShowFAQ(true)}
                >
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Frequently Asked Questions
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="justify-start h-auto p-0 text-sm"
                  onClick={() => setShowTerms(true)}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Terms and Conditions
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="justify-start h-auto p-0 text-sm"
                  onClick={() => window.open('mailto:support@zerolatency.com')}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Support
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="justify-start h-auto p-0 text-sm"
                  onClick={() => window.open('https://zerolatency.com/api', '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  API Documentation
                </Button>
              </div>
            </div>

            {/* Business Features */}
            <div className="space-y-4">
              <h4 className="font-semibold">Business Features</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Building className="w-4 h-4 text-success" />
                  <span>B2B Wholesale Pricing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-success" />
                  <span>Global Supply Chain</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-success" />
                  <span>Enterprise Security</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-success" />
                  <span>Real-time Inventory</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-border mt-8 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-muted-foreground">
                © 2024 Zero Latency. All rights reserved. B2B Fashion Marketplace.
              </p>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <Badge variant="outline" className="text-xs">
                  <Shield className="w-3 h-3 mr-1" />
                  SOC 2 Compliant
                </Badge>
                <Badge variant="outline" className="text-xs">
                  99.9% Uptime
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* FAQ Dialog */}
      <Dialog open={showFAQ} onOpenChange={setShowFAQ}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <HelpCircle className="w-5 h-5 mr-2" />
              Frequently Asked Questions
            </DialogTitle>
            <DialogDescription>
              Quick answers to common questions about Zero Latency B2B marketplace
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-2">
                <h4 className="font-semibold text-primary">{faq.question}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Terms Dialog */}
      <Dialog open={showTerms} onOpenChange={setShowTerms}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Terms and Conditions
            </DialogTitle>
            <DialogDescription>
              Business terms and conditions for Zero Latency B2B marketplace
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            {terms.map((term, index) => (
              <div key={index} className="space-y-3">
                <h4 className="font-semibold text-primary">{term.section}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{term.content}</p>
              </div>
            ))}
            <div className="border-t pt-4">
              <p className="text-xs text-muted-foreground">
                Last updated: December 2024. For questions about these terms, contact our business support team.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Footer;