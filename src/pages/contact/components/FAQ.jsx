import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  const faqData = [
    {
      question: "What\'s your typical project timeline?",
      answer: `Project timelines vary based on complexity and scope:\n\n• Simple websites: 2-4 weeks\n• Complex web applications: 6-12 weeks\n• Full-stack solutions: 8-16 weeks\n• Maintenance projects: 1-2 weeks\n\nI provide detailed timelines during our initial consultation, including milestones and delivery dates. Rush jobs are possible with adjusted pricing.`
    },
    {
      question: "How do you handle project pricing?",
      answer: `I offer flexible pricing models to suit different needs:\n\n• Fixed-price projects: Best for well-defined scopes\n• Hourly rate: $75-150/hour based on complexity\n• Retainer agreements: For ongoing maintenance\n• Equity partnerships: For promising startups\n\nAll projects include a detailed proposal with transparent pricing and no hidden fees.`
    },
    {
      question: "What technologies do you specialize in?",
      answer: `My core expertise includes:\n\n• Frontend: React, Next.js, TypeScript, Tailwind CSS\n• Backend: Node.js, Python, PostgreSQL, MongoDB\n• Cloud: AWS, Vercel, Supabase\n• Mobile: React Native, Progressive Web Apps\n• Tools: Git, Docker, CI/CD pipelines\n\nI stay current with industry trends and can adapt to your preferred tech stack.`
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: `Yes! I offer comprehensive post-launch support:\n\n• 30-day warranty on all new projects\n• Monthly maintenance retainers available\n• Emergency support for critical issues\n• Performance monitoring and optimization\n• Security updates and backups\n• Feature additions and improvements\n\nMost clients opt for a maintenance plan to keep their projects running smoothly.`
    },
    {
      question: "What\'s your development process like?",
      answer: `I follow an agile, client-focused approach:\n\n1. Discovery & Planning (1-2 weeks)\n2. Design & Prototyping (1-2 weeks)\n3. Development in sprints (2-week cycles)\n4. Testing & Quality Assurance\n5. Deployment & Launch\n6. Post-launch support\n\nYou'll receive regular updates, demos, and have input throughout the process.`
    },
    {
      question: "Can you work with my existing team?",
      answer: `Absolutely! I collaborate effectively with:\n\n• In-house development teams\n• Design agencies and freelancers\n• Project managers and stakeholders\n• Marketing and content teams\n\nI'm comfortable with various project management tools (Slack, Jira, Trello) and can adapt to your existing workflows and communication preferences.`
    }
  ];

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems?.has(index)) {
      newOpenItems?.delete(index);
    } else {
      newOpenItems?.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="glass-card">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground">
          Common questions about working together, processes, and what to expect.
        </p>
      </div>
      <div className="space-y-4">
        {faqData?.map((item, index) => (
          <div
            key={index}
            className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors focus:outline-none focus:bg-muted/50"
            >
              <h3 className="font-medium text-foreground pr-4">
                {item?.question}
              </h3>
              <Icon
                name={openItems?.has(index) ? 'ChevronUp' : 'ChevronDown'}
                size={20}
                className={`text-muted-foreground transition-transform duration-200 ${
                  openItems?.has(index) ? 'rotate-180' : ''
                }`}
              />
            </button>
            
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openItems?.has(index) 
                  ? 'max-h-96 opacity-100' :'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-4 border-t border-border bg-muted/20">
                <div className="pt-4">
                  {item?.answer?.split('\n')?.map((line, lineIndex) => (
                    <React.Fragment key={lineIndex}>
                      {line && (
                        <p className="text-muted-foreground leading-relaxed">
                          {line}
                        </p>
                      )}
                      {line === '' && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="MessageCircle" size={24} className="text-primary" />
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">
              Still have questions?
            </h4>
            <p className="text-muted-foreground mb-4">
              Don't see your question here? I'm happy to discuss your specific needs and answer any concerns you might have.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => window.location.href = 'mailto:Ankitjangid81070@gmail.com'}
                className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Icon name="Mail" size={16} />
                <span className="font-medium">Send me an email</span>
              </button>
              <button
                onClick={() => window.location.href = 'tel:+15551234567'}
                className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors"
              >
                <Icon name="Phone" size={16} />
                <span className="font-medium">Schedule a call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;