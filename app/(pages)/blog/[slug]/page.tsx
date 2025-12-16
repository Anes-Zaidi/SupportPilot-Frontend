"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaCalendar, FaClock, FaUser, FaShare, FaTags, FaTwitter, FaLinkedin, FaFacebook, FaRocket, FaEnvelope, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PageNavigation from '@/components/PageNavigation';
import { COMPANY_NAME } from '@/app/core/constants';
import config from '@/app/core/config';
import AceKyaLogo from '@/components/AceKyaLogo';

// Define blog post type
interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  content: string;
}

// This would normally come from a CMS or database
const blogPosts: Record<string, BlogPost> = {
  "ai-customer-support-success-stories": {
    title: "How Major Companies Are Revolutionizing Customer Support with AI",
    excerpt: "Real results from Verizon, Klarna, Lyft, and other industry leaders. Discover the measurable impact of AI-powered customer support across different industries.",
    category: "Case Studies",
    author: "Anes Nasrallah ZAIDI",
    date: "2025-01-15",
    readTime: "12 min read",
    tags: ["AI", "Case Studies", "Customer Support", "ROI", "Success Stories"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop&crop=center",
    imageAlt: "AI Customer Support Success Stories showing major companies using AI",
    content: `
# How Major Companies Are Revolutionizing Customer Support with AI

*Real results from Verizon, Klarna, Lyft, and other industry leaders*

The customer support landscape is undergoing a dramatic transformation. While many businesses are still debating whether to adopt AI-powered customer service, forward-thinking companies are already reaping massive rewards. Let's explore the real-world impact of AI customer support across different industries.

## Verizon: Predicting Customer Needs Before They Call

**The Challenge**: Verizon was struggling with long wait times and inefficient call routing, leading to frustrated customers and increased churn.

**The Solution**: They implemented generative AI to predict why customers are calling and automatically route them to the right agents.



**The Results**:
- **100,000+ customers retained** who might have otherwise left
- **80% improvement** in call reason matching accuracy
- **Significantly reduced** in-store visit times
- **Better customer satisfaction** through faster, more accurate service

## Klarna: Massive Cost Savings Through Automation

**The Challenge**: As a rapidly growing fintech company, Klarna needed to scale customer support without proportionally increasing costs.

**The Solution**: They automated large parts of their customer service with AI, replacing traditional tools and implementing intelligent chatbots.



**The Results**:
- **Millions in cost savings** through labor replacement
- **Massive query automation** handling routine inquiries
- **Improved efficiency** while maintaining service quality
- **Scalable support** that grows with the business

*Note: Klarna also learned valuable lessons about balancing automation with human touch, highlighting the importance of strategic AI implementation.*

## Lyft: 87% Faster Driver Support

**The Challenge**: Lyft's driver support team was overwhelmed with routine queries, leading to slow resolution times and frustrated drivers.

**The Solution**: They partnered with Anthropic's Claude AI to handle driver support queries automatically.

**The Results**:
- **87% reduction** in resolution times for driver requests
- **Improved driver satisfaction** through faster support
- **Better resource allocation** for complex issues
- **Enhanced operational efficiency**

## OPPO: 83% Chatbot Resolution Rate

**The Challenge**: OPPO, a major electronics manufacturer, faced high volumes of recurring customer inquiries, especially during product launches and peak demand periods.

**The Solution**: They deployed an intelligent chatbot and ticketing system to handle routine inquiries automatically.

**The Results**:
- **83% chatbot resolution rate** - most issues solved without human intervention
- **57% increase** in customer repurchase rates
- **94% positive customer feedback** on support experience
- **24/7 availability** for customer inquiries

## IndiGo Airlines: 300+ Automated Customer Journeys

**The Challenge**: As one of India's largest airlines, IndiGo needed to handle thousands of customer inquiries daily while maintaining high service standards.

**The Solution**: They automated over 300 customer journeys using conversational AI and chatbots, reserving human agents for complex cases.



**The Results**:
- **300+ automated customer journeys** handling routine requests
- **24/7 customer support availability**
- **Reduced agent costs** while maintaining service quality
- **Improved response times** across all touchpoints

## Liberty London: 73% Faster First Replies

**The Challenge**: This iconic retail brand needed to improve ticket resolution times and ensure customer inquiries reached the right team quickly.

**The Solution**: They implemented AI-powered tools to classify and route customer support tickets by intent, sentiment, and urgency.



**The Results**:
- **11% reduction** in overall ticket resolution times
- **73% improvement** in first reply times
- **Higher customer satisfaction** scores
- **Better resource utilization** across support teams

## Telstra: AI-Powered Agent Assistance

**The Challenge**: Australia's largest telecommunications company needed to help their support agents access customer information faster and reduce handling times.

**The Solution**: They created "Ask Telstra" using Azure and OpenAI to assist agents by summarizing customer history and retrieving relevant information quickly.



**The Results**:
- **Faster agent onboarding** for new support staff
- **Reduced handling times** for customer inquiries
- **Quick access** to customer context and history
- **Improved service quality** through better-informed agents

## Key Takeaways: What These Success Stories Teach Us

### 1. **Measurable ROI is Achievable**
Every company in our analysis saw concrete, measurable benefits. From Verizon's 100,000 retained customers to Klarna's millions in cost savings, the numbers speak for themselves.

### 2. **Speed Matters More Than Ever**
AI consistently reduces response times across all industries. Whether it's Lyft's 87% faster resolution or Liberty London's 73% improvement in first replies, speed is a universal benefit.

### 3. **Customer Experience Improves Dramatically**
Better service leads to higher satisfaction, increased retention, and improved loyalty. OPPO's 57% increase in repurchase rates and 94% positive feedback demonstrate this clearly.

### 4. **Cost Efficiency is Significant**
The financial benefits are substantial. Klarna saved millions, while companies like IndiGo reduced agent costs while maintaining service quality.

### 5. **Strategic Implementation is Key**
Success requires thoughtful planning. Companies that achieved the best results balanced automation with human oversight, ensuring complex issues still receive personal attention.



## Industry-Wide Transformation

These success stories span multiple industries:

- **Telecommunications** (Verizon, Telstra): Improved routing and agent assistance
- **Fintech** (Klarna): Massive cost savings through automation
- **Transportation** (Lyft): Dramatically faster support resolution
- **Electronics** (OPPO): High-volume inquiry handling
- **Airlines** (IndiGo): 24/7 automated customer journeys
- **Retail** (Liberty London): Intelligent ticket classification

## The Future of Customer Support

The companies we've examined aren't just using AI as a cost-cutting measure—they're fundamentally reimagining how customer support works. They're creating systems that:

- **Anticipate customer needs** before problems arise
- **Provide instant, accurate responses** to routine inquiries
- **Free human agents** to focus on complex, high-value interactions
- **Scale effortlessly** with business growth
- **Deliver consistent, high-quality service** 24/7



## Ready to Transform Your Customer Support?

The evidence is clear: AI-powered customer support isn't just a trend—it's a competitive necessity. Companies that embrace this technology are seeing remarkable improvements in efficiency, cost savings, and customer satisfaction.

If you're ready to join the companies already seeing these results, consider exploring AI solutions for your customer support needs. The future of customer service is here, and it's delivering measurable value for businesses willing to embrace it.

*The companies mentioned in this article represent just a fraction of the organizations successfully implementing AI in customer support. The technology is becoming more accessible and effective every day, making it an ideal time to explore how AI can transform your customer service operations.*

---

*Interested in learning more about AI-powered customer support solutions? Many businesses are now exploring how to implement similar systems for their own operations, with impressive results across various industries and use cases.*
    `
  },
  "ai-customer-service-2025": {
    title: "The Complete Guide to AI Customer Service in 2025",
    excerpt: "Discover how AI is revolutionizing customer service for ecommerce businesses. Learn strategies, benefits, and implementation tips.",
    category: "AI Customer Service",
    author: "Anes Nasrallah ZAIDI",
    date: "2025-08-15",
    readTime: "8 min read",
    tags: ["AI", "Customer Service", "Automation", "Ecommerce"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop&crop=center",
    imageAlt: "AI Customer Service illustration showing robots helping customers",
    content: `
# The Complete Guide to AI Customer Service in 2025

Customer service is the backbone of any successful ecommerce business. In 2024, artificial intelligence is transforming how businesses interact with their customers, providing faster, more efficient, and more personalized support than ever before.

## Why AI Customer Service Matters

Traditional customer service models are struggling to keep up with modern consumer expectations. Customers expect:

- **Instant responses** - 24/7 availability
- **Consistent quality** - No bad days or mood swings
- **Personalized experiences** - Tailored to their history and preferences
- **Multi-channel support** - WhatsApp, Facebook, Instagram, email, and more



## The Current State of Customer Service

Most small to medium-sized businesses face these challenges:

### 1. Limited Resources
- Can't afford 24/7 human staff
- High cost of hiring and training support agents
- Difficulty scaling during peak periods

### 2. Inconsistent Quality
- Human agents have varying skill levels
- Responses depend on mood, energy, and experience
- Knowledge gaps lead to incorrect information

### 3. Slow Response Times
- Customers wait hours or days for responses
- Lost sales due to delayed communication
- Frustrated customers leave negative reviews

## How AI Solves These Problems

### Instant Response Times
AI chatbots respond in milliseconds, not hours. This immediate response capability means:
- Customers get help when they need it
- Higher satisfaction scores
- Reduced cart abandonment rates

### 24/7 Availability
Your AI assistant never sleeps, takes breaks, or calls in sick. Benefits include:
- Capturing international customers in different time zones
- Handling late-night inquiries
- Processing orders around the clock

### Consistent Quality
AI provides the same high-quality response every time:
- No mood variations
- Always uses the latest information
- Follows your brand voice consistently

### Cost-Effective Scaling
As your business grows, AI scales with you:
- Handle thousands of conversations simultaneously
- No additional hiring costs
- Consistent performance during peak seasons



## Implementation Strategies

### 1. Start with Common Inquiries
Begin by automating responses to your most frequent questions:
- Order status inquiries
- Shipping information
- Product availability
- Return policies

### 2. Integrate with Your Systems
Connect your AI to your existing tools:
- **Inventory management** - Real-time stock updates
- **Order systems** - Automatic order tracking
- **CRM platforms** - Customer history access
- **Payment processors** - Transaction information



### 3. Maintain Human Oversight
AI works best when combined with human expertise:
- Complex issues escalate to human agents
- Regular review of AI responses
- Continuous training and improvement
- Human agents handle VIP customers

## Measuring Success

Track these key metrics to measure AI customer service effectiveness:

### Response Metrics
- **Average response time** - Aim for under 1 second
- **Resolution rate** - Percentage of issues resolved by AI
- **Escalation rate** - How often human intervention is needed

### Customer Satisfaction
- **CSAT scores** - Customer satisfaction ratings
- **Net Promoter Score (NPS)** - Customer loyalty measure
- **Customer effort score** - How easy it was to get help

### Business Impact
- **Sales conversion** - Inquiries that lead to purchases
- **Cart recovery** - Abandoned carts saved through AI intervention
- **Cost per conversation** - Total support costs divided by conversations



## Common Concerns and Solutions

### "Will AI Replace Human Agents?"
AI augments human capabilities rather than replacing them entirely. The best approach combines:
- AI for routine, repetitive tasks
- Humans for complex problem-solving
- Seamless handoffs between AI and human agents



### "What About Personal Touch?"
Modern AI can be highly personalized:
- Uses customer purchase history
- Remembers previous conversations
- Adapts tone to match customer preferences
- Provides relevant product recommendations

### "Is It Too Expensive?"
AI customer service is more cost-effective than traditional methods:
- Lower cost per conversation
- Reduced staffing requirements
- Higher efficiency and productivity
- Better customer retention

## Getting Started with AI Customer Service

### Step 1: Assess Your Current State
- Analyze your most common customer inquiries
- Identify pain points in your current process
- Calculate current customer service costs

### Step 2: Choose the Right Platform
Look for features like:
- Multi-channel integration
- Easy setup and customization
- Analytics and reporting
- Scalable pricing

### Step 3: Train Your AI
- Upload your FAQ content
- Provide product information
- Set up integration with your systems
- Test with common scenarios

### Step 4: Launch and Optimize
- Start with a soft launch
- Monitor performance metrics
- Gather customer feedback
- Continuously improve responses

## The Future of AI Customer Service

Looking ahead, we can expect:

### Advanced Personalization
- AI that understands customer emotions
- Proactive support based on behavior patterns
- Predictive problem resolution

### Voice and Video Integration
- Natural voice conversations
- Video chat with AI avatars
- Multi-modal communication options

### Deeper Business Integration
- AI that can process returns automatically
- Intelligent inventory management
- Predictive customer lifetime value



## Conclusion

AI customer service isn't just a trend—it's the future of business communication. Companies that adopt AI early will have a significant competitive advantage in customer satisfaction, operational efficiency, and business growth.

The question isn't whether you should implement AI customer service, but how quickly you can get started. With the right platform and strategy, you can transform your customer experience and drive significant business results.

Ready to get started? Try ${COMPANY_NAME}'s customer service platform with a free 14-day trial and see the difference AI can make for your business.
  `
  }
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPost({ params }: BlogPostPageProps) {
  const { slug } = params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  const shareUrl = `${config.BASE_URL}/blog/${slug}`;
  const shareTitle = encodeURIComponent(post.title);

  return (
    <>
      <Head>
        <title>{post.title} - {COMPANY_NAME} Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={post.tags.join(', ')} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={shareUrl} />
        {post.image && <meta property="og:image" content={post.image} />}
        <link rel="canonical" href={shareUrl} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-slate-950">
        {/* Header */}
        <PageNavigation 
          title="Blog Post"
          subtitle={post.title}
          backUrl="/blog"
          backText="Back to Blog"
          variant="dark"
        />

        {/* Article */}
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* Article Header */}
          <header className="mb-12">
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-8">
              <div className="flex items-center gap-2">
                <FaUser className="w-4 h-4" />
                <span className="font-medium text-white">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendar className="w-4 h-4" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mb-8">
              <FaTags className="w-4 h-4 text-slate-500" />
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-4 pt-6 border-t border-slate-700">
              <span className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <FaShare className="w-4 h-4" />
                Share:
              </span>
              <div className="flex gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FaTwitter className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <FaFacebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </header>

          {/* Hero Image */}
          {post.image && (
            <div className="mb-12">
              <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-700">
                <img
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to a placeholder if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.src = `https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=${encodeURIComponent(post.title)}`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          )}

          {/* Article Content */}
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({children}) => <h1 className="text-3xl font-bold text-white mt-8 mb-4">{children}</h1>,
                h2: ({children}) => <h2 className="text-2xl font-bold text-white mt-8 mb-4">{children}</h2>,
                h3: ({children}) => <h3 className="text-xl font-bold text-white mt-6 mb-3">{children}</h3>,
                h4: ({children}) => <h4 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h4>,
                p: ({children}) => <p className="mb-4 leading-relaxed text-slate-300">{children}</p>,
                ul: ({children}) => <ul className="list-disc list-inside mb-4 space-y-1 text-slate-300">{children}</ul>,
                ol: ({children}) => <ol className="list-decimal list-inside mb-4 space-y-1 text-slate-300">{children}</ol>,
                li: ({children}) => <li className="ml-4">{children}</li>,
                strong: ({children}) => <strong className="font-semibold text-white">{children}</strong>,
                em: ({children}) => <em className="italic text-slate-200">{children}</em>,
                blockquote: ({children}) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-slate-300 mb-4 bg-slate-800 py-2 rounded-r-lg">{children}</blockquote>,
                code: ({children}) => <code className="bg-slate-800 px-2 py-1 rounded text-sm font-mono text-blue-400">{children}</code>,
                pre: ({children}) => <pre className="bg-slate-800 p-4 rounded-lg overflow-x-auto mb-4 text-slate-300">{children}</pre>,
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-cyan-600 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Customer Service?
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Start your free 14-day trial and see how AI can grow your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                Start Free Trial
              </Link>
              <Link 
                href="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Read More Articles
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}