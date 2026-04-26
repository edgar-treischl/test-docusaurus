import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>NEXT-GENERATION PLATFORM</p>
            <h1 className={styles.heroTitle}>
              Build Applications That Scale With Your Business
            </h1>
            <p className={styles.heroSubtitle}>
              Aurora Platform combines powerful automation, intuitive workflows, and enterprise-grade 
              security to help teams ship faster and maintain quality at every stage.
            </p>
            <div className={styles.buttons}>
              <Link
                className="button button--secondary button--lg"
                to="/docs/intro">
                Browse Documentation
              </Link>
              <Link
                className="button button--outline button--lg"
                to="/examples/automation-studio">
                Explore Examples
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.placeholderImage}>
              <span>🚀</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Feature({title, description, icon}) {
  return (
    <div className={clsx('col col--4', styles.feature)}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function HomepageFeatures() {
  const features = [
    {
      title: 'Automation Studio',
      icon: '⚡',
      description: 'Build complex workflows with visual tools. Connect services, trigger actions, and orchestrate processes without writing code.',
    },
    {
      title: 'Customer Portal',
      icon: '👥',
      description: 'Deliver branded self-service experiences. Empower customers with documentation, dashboards, and support tools in one place.',
    },
    {
      title: 'Developer Experience',
      icon: '🛠️',
      description: 'Ship faster with integrated tooling. Built-in CI/CD, preview environments, and comprehensive APIs for every use case.',
    },
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {features.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Build, deploy, and scale your applications with Aurora Platform">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
