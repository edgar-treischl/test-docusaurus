import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './examples.module.css';

export default function AutomationStudio() {
  return (
    <Layout
      title="Automation Studio"
      description="Build powerful workflows with Aurora Automation Studio">
      <div className={styles.examplePage}>
        <div className="container">
          <div className={styles.header}>
            <h1>Automation Studio</h1>
            <p className={styles.subtitle}>
              Build complex workflows with visual tools that connect your entire stack
            </p>
          </div>

          <div className={styles.content}>
            <section className={styles.section}>
              <h2>Visual Workflow Builder</h2>
              <p>
                Create sophisticated automation workflows without writing code. Drag and drop 
                components, configure triggers, and connect services using our intuitive visual 
                interface. Whether you're orchestrating data pipelines, coordinating deployments, 
                or automating business processes, Automation Studio gives you the power to build 
                complex logic with simple building blocks.
              </p>
            </section>

            <section className={styles.section}>
              <h2>Pre-built Integrations</h2>
              <p>
                Connect to hundreds of services out of the box. From cloud providers and databases 
                to communication tools and payment processors, Automation Studio includes 
                production-ready connectors that handle authentication, rate limiting, and error 
                recovery automatically.
              </p>
              <ul>
                <li>Cloud platforms (AWS, Azure, GCP)</li>
                <li>Databases (PostgreSQL, MongoDB, Redis)</li>
                <li>Communication (Slack, Email, SMS)</li>
                <li>Development tools (GitHub, Jira, CircleCI)</li>
              </ul>
            </section>

            <section className={styles.section}>
              <h2>Enterprise-Ready Reliability</h2>
              <p>
                Built for mission-critical workloads. Automation Studio includes automatic retries, 
                dead letter queues, execution history, and monitoring dashboards. Set up alerts, 
                track performance metrics, and debug issues with detailed execution logs.
              </p>
            </section>

            <div className={styles.cta}>
              <h3>Ready to automate your workflows?</h3>
              <p>Learn how to get started with Automation Studio</p>
              <Link
                className="button button--primary button--lg"
                to="/docs/getting-started/installation">
                View Documentation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
