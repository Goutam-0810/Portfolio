import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons';

const Hero: React.FC = () => {
  const socialLinks = [
    { href: PERSONAL_INFO.github, icon: <GithubIcon className="w-6 h-6" />, label: 'GitHub' },
    { href: PERSONAL_INFO.linkedin, icon: <LinkedinIcon className="w-6 h-6" />, label: 'LinkedIn' },
    { href: `mailto:${PERSONAL_INFO.email}`, icon: <MailIcon className="w-6 h-6" />, label: 'Email' },
  ];

  const focusAreas = ['DevOps', 'Cloud Engineering', 'Platform Engineering', 'Java'];

  const highlights = [
    { label: 'Cloud', value: 'AWS' },
    { label: 'Containers', value: 'Docker · Kubernetes' },
    { label: 'Automation', value: 'Terraform · CI/CD' },
    { label: 'Visibility', value: 'Monitoring · Observability' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative py-28 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-card via-card/50 to-background animate-background-pan" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(148,163,184,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center px-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold tracking-wide text-primary mb-7">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          DEVOPS · CLOUD · PLATFORM ENGINEERING
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-black tracking-tighter mb-5 text-transparent bg-clip-text bg-gradient-to-r from-text-accent via-primary to-primary/80 animate-text-gradient">
          {PERSONAL_INFO.name}
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-text-primary mb-6">
          DevOps &amp; Cloud Engineer
        </h2>
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-text-secondary mb-7 leading-relaxed">
          I build and automate cloud infrastructure, containerized platforms, and CI/CD workflows.
          I’m focused on AWS, Kubernetes, Infrastructure as Code, and observability — with Java
          backend development as an additional strength.
        </p>
        <p className="text-base text-text-secondary mb-8">{PERSONAL_INFO.location}</p>

        <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
          {focusAreas.map((tag, index) => (
            <span
              key={tag}
              className={`border text-sm md:text-base font-semibold px-4 py-2 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-105 ${
                index === 3
                  ? 'bg-background/60 text-text-secondary border-card-border'
                  : 'bg-primary/10 text-primary border-primary/20 hover:border-primary/50'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto mb-10 text-left">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-xl border border-card-border bg-card/70 px-5 py-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-text-secondary mb-1">{item.label}</p>
              <p className="font-semibold text-text-primary">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-text-secondary hover:text-primary transform hover:scale-125 transition-all duration-300 hover:drop-shadow-primary"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
