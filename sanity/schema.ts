import { defineField, defineType } from '@sanity/cli'

// Financial Feedback Schema for JPMorgan Chase Platform
export const feedbackEntry = defineType({
  name: 'feedbackEntry',
  title: 'Customer Feedback Entry',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Feedback Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'content',
      title: 'Feedback Content',
      type: 'text',
      validation: Rule => Rule.required().min(10)
    }),
    defineField({
      name: 'source',
      title: 'Feedback Source',
      type: 'string',
      options: {
        list: [
          { title: 'Chase Mobile App', value: 'mobile_app' },
          { title: 'Chase Online Banking', value: 'online_banking' },
          { title: 'Branch Visit', value: 'branch' },
          { title: 'ATM Experience', value: 'atm' },
          { title: 'Customer Service Call', value: 'call_center' },
          { title: 'Email Support', value: 'email' },
          { title: 'Social Media', value: 'social_media' },
          { title: 'App Store Review', value: 'app_store' }
        ]
      }
    }),
    defineField({
      name: 'sentiment',
      title: 'AI Sentiment Analysis',
      type: 'string',
      options: {
        list: [
          { title: 'Positive', value: 'positive' },
          { title: 'Neutral', value: 'neutral' },
          { title: 'Negative', value: 'negative' }
        ]
      }
    }),
    defineField({
      name: 'priority',
      title: 'Business Priority',
      type: 'string',
      options: {
        list: [
          { title: 'Critical - Immediate Action', value: 'critical' },
          { title: 'High - This Quarter', value: 'high' },
          { title: 'Medium - Next Quarter', value: 'medium' },
          { title: 'Low - Future Consideration', value: 'low' }
        ]
      }
    }),
    defineField({
      name: 'categories',
      title: 'Feedback Categories',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Digital Experience', value: 'digital_experience' },
          { title: 'Security Concerns', value: 'security' },
          { title: 'Fee Structure', value: 'fees' },
          { title: 'Customer Service', value: 'customer_service' },
          { title: 'Product Features', value: 'product_features' },
          { title: 'Accessibility', value: 'accessibility' },
          { title: 'Performance Issues', value: 'performance' },
          { title: 'Regulatory Compliance', value: 'compliance' }
        ]
      }
    }),
    defineField({
      name: 'complianceFlags',
      title: 'Regulatory Compliance Flags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Fair Lending Concern', value: 'fair_lending' },
          { title: 'Privacy/GLBA Issue', value: 'privacy_glba' },
          { title: 'ADA Accessibility', value: 'ada_accessibility' },
          { title: 'Fee Disclosure', value: 'fee_disclosure' },
          { title: 'Data Security', value: 'data_security' },
          { title: 'CFPB Reportable', value: 'cfpb_reportable' }
        ]
      }
    }),
    defineField({
      name: 'strategicInsights',
      title: 'AI Strategic Insights',
      type: 'object',
      fields: [
        defineField({
          name: 'digitalTransformation',
          title: 'Digital Transformation Impact',
          type: 'number',
          validation: Rule => Rule.min(0).max(100)
        }),
        defineField({
          name: 'customerExperience',
          title: 'Customer Experience Score',
          type: 'number',
          validation: Rule => Rule.min(0).max(100)
        }),
        defineField({
          name: 'operationalEfficiency',
          title: 'Operational Efficiency Impact',
          type: 'number',
          validation: Rule => Rule.min(0).max(100)
        }),
        defineField({
          name: 'riskManagement',
          title: 'Risk Management Score',
          type: 'number',
          validation: Rule => Rule.min(0).max(100)
        })
      ]
    }),
    defineField({
      name: 'processedAt',
      title: 'AI Processing Timestamp',
      type: 'datetime',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'customerSegment',
      title: 'Customer Segment',
      type: 'string',
      options: {
        list: [
          { title: 'Consumer Banking', value: 'consumer' },
          { title: 'Small Business', value: 'small_business' },
          { title: 'Commercial Banking', value: 'commercial' },
          { title: 'Private Banking', value: 'private' },
          { title: 'Investment Services', value: 'investment' }
        ]
      }
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'source',
      sentiment: 'sentiment',
      priority: 'priority'
    },
    prepare(selection) {
      const { title, subtitle, sentiment, priority } = selection
      return {
        title: title,
        subtitle: `${subtitle} • ${sentiment} • Priority: ${priority}`,
        media: sentiment === 'positive' ? '✅' : sentiment === 'negative' ? '❌' : '⚪'
      }
    }
  }
})

export const strategicReport = defineType({
  name: 'strategicReport',
  title: 'Strategic Analysis Report',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Report Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'reportType',
      title: 'Report Type',
      type: 'string',
      options: {
        list: [
          { title: 'Daily Summary', value: 'daily' },
          { title: 'Weekly Analysis', value: 'weekly' },
          { title: 'Monthly Insights', value: 'monthly' },
          { title: 'Quarterly Strategic Review', value: 'quarterly' },
          { title: 'Executive Summary', value: 'executive' }
        ]
      }
    }),
    defineField({
      name: 'timeRange',
      title: 'Analysis Time Range',
      type: 'object',
      fields: [
        defineField({
          name: 'startDate',
          title: 'Start Date',
          type: 'datetime'
        }),
        defineField({
          name: 'endDate',
          title: 'End Date',
          type: 'datetime'
        })
      ]
    }),
    defineField({
      name: 'keyMetrics',
      title: 'Key Performance Metrics',
      type: 'object',
      fields: [
        defineField({
          name: 'totalFeedback',
          title: 'Total Feedback Processed',
          type: 'number'
        }),
        defineField({
          name: 'sentimentBreakdown',
          title: 'Sentiment Distribution',
          type: 'object',
          fields: [
            defineField({ name: 'positive', title: 'Positive %', type: 'number' }),
            defineField({ name: 'neutral', title: 'Neutral %', type: 'number' }),
            defineField({ name: 'negative', title: 'Negative %', type: 'number' })
          ]
        }),
        defineField({
          name: 'priorityDistribution',
          title: 'Priority Distribution',
          type: 'object',
          fields: [
            defineField({ name: 'critical', title: 'Critical Issues', type: 'number' }),
            defineField({ name: 'high', title: 'High Priority', type: 'number' }),
            defineField({ name: 'medium', title: 'Medium Priority', type: 'number' }),
            defineField({ name: 'low', title: 'Low Priority', type: 'number' })
          ]
        })
      ]
    }),
    defineField({
      name: 'strategicRecommendations',
      title: 'AI Strategic Recommendations',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'category',
              title: 'Category',
              type: 'string',
              options: {
                list: [
                  'Digital Transformation',
                  'Customer Experience',
                  'Operational Efficiency',
                  'Risk Management',
                  'Regulatory Compliance',
                  'Product Development'
                ]
              }
            }),
            defineField({
              name: 'recommendation',
              title: 'Recommendation',
              type: 'text'
            }),
            defineField({
              name: 'impactScore',
              title: 'Business Impact Score',
              type: 'number',
              validation: Rule => Rule.min(1).max(10)
            }),
            defineField({
              name: 'implementationTimeframe',
              title: 'Implementation Timeframe',
              type: 'string',
              options: {
                list: ['Immediate', '1-3 months', '3-6 months', '6-12 months', '12+ months']
              }
            })
          ]
        }
      ]
    }),
    defineField({
      name: 'complianceAlerts',
      title: 'Compliance Alerts',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'alertType',
              title: 'Alert Type',
              type: 'string'
            }),
            defineField({
              name: 'description',
              title: 'Alert Description',
              type: 'text'
            }),
            defineField({
              name: 'severity',
              title: 'Severity Level',
              type: 'string',
              options: {
                list: ['Low', 'Medium', 'High', 'Critical']
              }
            })
          ]
        }
      ]
    }),
    defineField({
      name: 'generatedAt',
      title: 'Report Generated At',
      type: 'datetime',
      validation: Rule => Rule.required()
    })
  ]
})

export const schemaTypes = [feedbackEntry, strategicReport]