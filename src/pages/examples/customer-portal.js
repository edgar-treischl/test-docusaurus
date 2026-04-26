import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './examples.module.css';

export default function CustomerPortal() {
  return (
    <Layout
      title="Customer Portal"
      description="Deliver exceptional self-service experiences with Aurora Customer Portal">
      <div className={styles.examplePage}>
        <div className="container">
          <div className={styles.header}>
            <h1>Customer Portal</h1>
            <p className={styles.subtitle}>
              Empower your customers with branded self-service tools and resources
            </p>
          </div>

          <div className={styles.content}>
            <section className={styles.section}>
              <h2>Branded Experience</h2>
              <p>
                Create a customer-facing portal that feels like a natural extension of your brand. 
                Customize colors, typography, logos, and layouts to match your brand identity. 
                Give customers a consistent experience across every touchpoint, from initial 
                onboarding through ongoing support and feature discovery.
              </p>
            </section>

            <section className={styles.section}>
              <h2>Self-Service Knowledge Base</h2>
              <p>
                Reduce support volume with comprehensive self-service documentation. Customer Portal 
                automatically organizes your guides, tutorials, and FAQs into a searchable knowledge 
                base. Customers can find answers quickly with full-text search, suggested articles, 
                and contextual help that appears right when they need it.
              </p>
              <ul>
                <li>Full-text search across all content</li>
                <li>Suggested articles based on user behavior</li>
                <li>Video tutorials and interactive guides</li>
                <li>Multi-language support</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>Usage Dashboards & Analytics</h2>
              <p>
                Give customers visibility into their usage, billing, and account activity. 
                Customer Portal includes customizable dashboards that surface key metrics, 
                usage trends, and actionable insights. Customers can track API calls, monitor 
                service health, and understand their spending—all in real-time.
              </p>
            </section>

            <section className={styles.section}>
              <h2>Integrated Support Ticketing</h2>
              <p>
                When customers need help beyond self-service, they can submit support tickets 
                directly from the portal. Track ticket status, respond to follow-up questions, 
                and view conversation history all in one place. Support teams get context from 
                usage data and customer profiles to resolve issues faster.
              </p>
            </section>

            <div className={styles.cta}>
              <h3>Build a portal your customers will love</h3>
              <p>Explore Customer Portal documentation and setup guides</p>
              <Link
                className="button button--primary button--lg"
                to="/docs/getting-started/overview">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
